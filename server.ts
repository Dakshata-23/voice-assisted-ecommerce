import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy Gemini client helper
  function getGeminiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Helper for model calling with multi-model fallback & transient error retry (handles 503 high demand spikes)
  async function generateContentWithRetry(
    ai: GoogleGenAI,
    prompt: string,
    options: {
      systemInstruction?: string;
      responseMimeType?: string;
      responseSchema?: any;
    }
  ): Promise<string | null> {
    const candidateModels = ['gemini-3.7-flash', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];

    for (const model of candidateModels) {
      let attempts = 0;
      const maxAttempts = 2;

      while (attempts < maxAttempts) {
        try {
          const config: any = {};
          if (options.systemInstruction) config.systemInstruction = options.systemInstruction;
          if (options.responseMimeType) config.responseMimeType = options.responseMimeType;
          if (options.responseSchema) config.responseSchema = options.responseSchema;

          const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: Object.keys(config).length > 0 ? config : undefined,
          });

          if (response?.text) {
            return response.text;
          }
          break;
        } catch (error: any) {
          attempts++;
          const errorMessage = error?.message || String(error);
          const isTransient =
            errorMessage.includes('503') ||
            errorMessage.includes('UNAVAILABLE') ||
            errorMessage.includes('high demand') ||
            errorMessage.includes('429') ||
            errorMessage.includes('RESOURCE_EXHAUSTED');

          if (isTransient && attempts < maxAttempts) {
            // Short backoff before retrying same model
            await new Promise((resolve) => setTimeout(resolve, 500 * attempts));
            continue;
          }
          // If transient or failed on this model, continue to next fallback candidate model
          break;
        }
      }
    }
    return null;
  }

  // Dynamic fallback generator if Gemini is temporarily under high demand
  function generateDynamicFallback(
    userPreferences: any,
    browsingHistory: any[],
    catalogSummary: any[],
    currentProduct: any
  ) {
    const favOccasion = userPreferences?.favoriteOccasions?.[0] || currentProduct?.occasion || 'Daily Elegance';
    const favMaterial = userPreferences?.favoriteMaterials?.[0] || 'Mulberry Silk';

    // Find best product matches from catalog summary
    let matchingIds: string[] = [];
    if (catalogSummary && catalogSummary.length > 0) {
      // 1. Matches by occasion or material
      const relevant = catalogSummary.filter(
        (p: any) =>
          p.occasion === favOccasion ||
          (p.material && p.material.toLowerCase().includes(favMaterial.toLowerCase()))
      );

      // Pick top apparel and footwear
      const apps = (relevant.filter((p: any) => p.category === 'women-apparel' || p.category === 'apparel').length > 0
        ? relevant.filter((p: any) => p.category === 'women-apparel' || p.category === 'apparel')
        : catalogSummary.filter((p: any) => p.category === 'women-apparel' || p.category === 'apparel')).slice(0, 2);
      const foots = (relevant.filter((p: any) => p.category === 'footwear').length > 0
        ? relevant.filter((p: any) => p.category === 'footwear')
        : catalogSummary.filter((p: any) => p.category === 'footwear')).slice(0, 2);

      matchingIds = [...apps.map((p: any) => p.id), ...foots.map((p: any) => p.id)].filter(Boolean) as string[];
    }

    if (matchingIds.length === 0) {
      matchingIds = ['prod-app-01', 'prod-foot-01', 'prod-app-02', 'prod-foot-02'];
    }

    return {
      headline: `Artisanal Capsule for ${favOccasion}`,
      curatorNote: `Harmonizing exquisite ${favMaterial} textures with tailored silhouettes and hand-finished Italian leather footwear to elevate your signature wardrobe.`,
      recommendedProductIds: matchingIds,
      styleTips: [
        `Pair flowing ${favMaterial} garments with structured footwear for deliberate textural contrast.`,
        'Layer tonal neutral outerwear to create an elongated, statuesque line from day to evening.',
        'Choose timeless Italian mules or heels to ground each ensemble with understated elegance.'
      ],
      suggestedOccasion: favOccasion,
      colorPaletteReasoning: 'Champagne gold, oat taupe, and deep molten accents provide an enduring, quiet luxury palette.'
    };
  }

  // Health API
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'AURA E-Commerce API', timestamp: new Date().toISOString() });
  });

  // OAuth Google Auth callback simulated/standard receiver
  app.get(['/auth/callback', '/auth/callback/'], (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head><title>Google Sign-In Successful</title></head>
        <body style="font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #faf9f6; color: #1a1a1a;">
          <div style="text-align: center; padding: 24px; border: 1px solid #e0dcd3; border-radius: 12px; background: #ffffff; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
            <h2 style="margin-bottom: 8px;">Signed In Successfully</h2>
            <p style="color: #666; margin-bottom: 16px;">Synchronizing your luxury style profile...</p>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'GOOGLE_AUTH_SUCCESS' }, '*');
                setTimeout(() => window.close(), 600);
              } else {
                window.location.href = '/';
              }
            </script>
          </div>
        </body>
      </html>
    `);
  });

  // AI Stylist: Personalized recommendations API endpoint
  app.post('/api/stylist/recommendations', async (req, res) => {
    const { userPreferences, browsingHistory, catalogSummary, currentProduct } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json(generateDynamicFallback(userPreferences, browsingHistory, catalogSummary, currentProduct));
    }

    try {
      const prompt = `
You are the Chief AI Personal Stylist for AURA, a prestigious luxury e-commerce boutique designed for women.
Analyze the user's profile and browsing context below, and provide high-end, tailored styling advice and product recommendations.

User Preferences: ${JSON.stringify(userPreferences || {})}
Browsing History / Viewed Items: ${JSON.stringify(browsingHistory || [])}
Current Product (if viewing one): ${JSON.stringify(currentProduct || null)}
Available Products in Catalog: ${JSON.stringify(catalogSummary || [])}

Provide recommendations strictly in JSON matching the specified schema:
- headline: A chic, inviting title for the curated capsule.
- curatorNote: A warm, sophisticated 2-sentence styling note explaining WHY these items match their taste and current trends.
- recommendedProductIds: Array of 3 to 4 product IDs from the catalog that harmonize as a complete outfit or complementary capsule.
- styleTips: Array of 3 actionable styling tips (e.g. fit pairing, layering, jewelry matching).
- suggestedOccasion: The best occasion for this styled outfit.
- colorPaletteReasoning: Brief description of why this color harmony works.
`;

      const responseText = await generateContentWithRetry(ai, prompt, {
        systemInstruction: 'You are an elite, modern luxury fashion curator and personal stylist for women. Always return crisp, elegant, inspiring JSON recommendations.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            curatorNote: { type: Type.STRING },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            styleTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            suggestedOccasion: { type: Type.STRING },
            colorPaletteReasoning: { type: Type.STRING }
          },
          required: ['headline', 'curatorNote', 'recommendedProductIds', 'styleTips', 'suggestedOccasion', 'colorPaletteReasoning']
        }
      });

      if (responseText) {
        try {
          const parsed = JSON.parse(responseText);
          if (parsed.headline && parsed.recommendedProductIds) {
            return res.json(parsed);
          }
        } catch {
          // JSON parsing failed, fallback below
        }
      }

      // If AI response was unavailable or malformed, return the personalized dynamic fallback seamlessly
      return res.json(generateDynamicFallback(userPreferences, browsingHistory, catalogSummary, currentProduct));
    } catch {
      return res.json(generateDynamicFallback(userPreferences, browsingHistory, catalogSummary, currentProduct));
    }
  });

  // AI Stylist Chat / Ask Stylist endpoint
  app.post('/api/stylist/chat', async (req, res) => {
    const { message, history, userProfile } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        reply: `Thank you for consulting AURA Atelier. For a versatile capsule, we suggest pairing fine natural fabrics like pure Mulberry Silk and Virgin Wool with sculptural 18K Molten Gold jewelry. This transitions seamlessly from day into evening affairs.`
      });
    }

    try {
      const prompt = `
You are the senior personal styling consultant at AURA, a modern luxury women's boutique.
User Message: "${message}"
User Profile & Preferences: ${JSON.stringify(userProfile || {})}
Recent Conversation History: ${JSON.stringify(history || [])}

Answer in a warm, knowledgeable, concise, and luxurious tone (under 120 words). Provide clear advice on fit, fabrics (mulberry silk, virgin wool, fine linen, Mongolian cashmere, vegetable-tanned leather), color coordination, and occasion dressing.
`;

      const replyText = await generateContentWithRetry(ai, prompt, {
        systemInstruction: "You are AURA Atelier Stylist. You specialize in women's luxury apparel, footwear, and accessories with impeccable taste."
      });

      if (replyText) {
        return res.json({ reply: replyText.trim() });
      }

      return res.json({
        reply: 'Our master stylists recommend pairing pure natural fibers like organic silk and fine wool with minimal, warm-gold hardware for an effortlessly elevated aesthetic.'
      });
    } catch {
      return res.json({
        reply: 'Our master stylists recommend pairing natural fibers like organic silk and virgin wool with minimal, warm-gold hardware for an effortlessly elevated aesthetic.'
      });
    }
  });

  // Expose API Key to Frontend
  app.get('/api/config', (req, res) => {
    res.json({ 
      apiKey: process.env.GEMINI_API_KEY || '',
      openRouterApiKey: process.env.OPENROUTER_API_KEY || ''
    });
  });

  // Mock payment verification / checkout simulation
  app.post('/api/checkout/process', (req, res) => {
    const { paymentMethod, amount, items } = req.body;
    // Simulate payment gateway authorization delay & verification
    setTimeout(() => {
      res.json({
        success: true,
        transactionId: 'TXN_' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        status: 'authorized',
        timestamp: new Date().toISOString(),
        amount
      });
    }, 800);
  });

  // Vite development middleware or static production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AURA Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
