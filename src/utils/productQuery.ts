import { Product, ProductOccasion } from '../types';

export interface VoiceQueryParams {
  occasion?: string;
  material?: string;
  size?: string;
  color?: string;
  category?: string;
  maxPrice?: number;
  inStockOnly?: boolean;
}

export interface MatchedProductResult {
  product: Product;
  score: number;
  matchedOccasion: boolean;
  matchedMaterial: boolean;
  matchedSize: boolean;
  matchedColor: boolean;
  matchedCategory: boolean;
  recommendedColor: string;
  recommendedSize: string;
  isInStock: boolean;
  availableStock: number;
}

/**
 * Searches the catalog based on occasion, material, size, and color parameters.
 * Scored specifically for virtual agent & voice assistant commerce queries.
 */
export function queryCatalog(
  products: Product[],
  params: VoiceQueryParams
): MatchedProductResult[] {
  const {
    occasion,
    material,
    size,
    color,
    category,
    maxPrice,
    inStockOnly = false
  } = params;

  const occasionLower = occasion?.toLowerCase().trim();
  const materialLower = material?.toLowerCase().trim();
  const sizeUpper = size?.toUpperCase().trim();
  const colorLower = color?.toLowerCase().trim();
  const categoryLower = category?.toLowerCase().trim();

  const results: MatchedProductResult[] = [];

  for (const product of products) {
    let score = 0;
    let matchedOccasion = false;
    let matchedMaterial = false;
    let matchedSize = false;
    let matchedColor = false;
    let matchedCategory = false;

    // 1. Occasion matching
    if (occasionLower) {
      if (
        product.occasion.toLowerCase().includes(occasionLower) ||
        occasionLower.includes(product.occasion.toLowerCase()) ||
        product.tags.some(t => t.toLowerCase().includes(occasionLower))
      ) {
        matchedOccasion = true;
        score += 35;
      }
    } else {
      matchedOccasion = true;
    }

    // 2. Material matching
    if (materialLower) {
      if (
        product.material.toLowerCase().includes(materialLower) ||
        product.tags.some(t => t.toLowerCase().includes(materialLower))
      ) {
        matchedMaterial = true;
        score += 30;
      }
    } else {
      matchedMaterial = true;
    }

    // 3. Category matching
    if (categoryLower) {
      if (
        product.category.toLowerCase().includes(categoryLower) ||
        product.subCategory.toLowerCase().includes(categoryLower) ||
        product.tags.some(t => t.toLowerCase().includes(categoryLower))
      ) {
        matchedCategory = true;
        score += 15;
      }
    } else {
      matchedCategory = true;
    }

    // 4. Color matching & candidate resolution
    let resolvedColor = product.colors[0]?.name || '';
    if (colorLower) {
      const foundColor = product.colors.find(c =>
        c.name.toLowerCase().includes(colorLower) || colorLower.includes(c.name.toLowerCase())
      );
      if (foundColor) {
        matchedColor = true;
        resolvedColor = foundColor.name;
        score += 15;
      }
    } else {
      matchedColor = true;
    }

    // 5. Size matching & candidate resolution
    let resolvedSize = product.sizes[0] || 'One Size';
    if (sizeUpper) {
      const foundSize = product.sizes.find(s =>
        s.toUpperCase() === sizeUpper || s.toUpperCase().includes(sizeUpper)
      );
      if (foundSize) {
        matchedSize = true;
        resolvedSize = foundSize;
        score += 15;
      }
    } else {
      matchedSize = true;
    }

    // 6. Inventory check for the target color & size
    const inventoryKey = `${resolvedColor}_${resolvedSize}`;
    const stockCount = product.inventory[inventoryKey] ?? 0;
    const isInStock = stockCount > 0;

    if (isInStock) {
      score += 10;
    }

    // Price ceiling filter
    if (maxPrice && product.price > maxPrice) {
      continue;
    }

    // In-stock only filter
    if (inStockOnly && !isInStock) {
      continue;
    }

    // Ratings bonus
    score += Math.round(product.rating * 2);

    // Only include if at least some key criteria matched or query is broad
    if (
      (!occasionLower || matchedOccasion) &&
      (!materialLower || matchedMaterial)
    ) {
      results.push({
        product,
        score,
        matchedOccasion,
        matchedMaterial,
        matchedSize,
        matchedColor,
        matchedCategory,
        recommendedColor: resolvedColor,
        recommendedSize: resolvedSize,
        isInStock,
        availableStock: stockCount
      });
    }
  }

  // Sort by highest matching score
  return results.sort((a, b) => b.score - a.score);
}

/**
 * Natural language intent parser for voice queries.
 * Extracts occasion, material, size, color, and category.
 */
export function parseVoiceQuery(transcript: string): VoiceQueryParams {
  const text = transcript.toLowerCase();
  const params: VoiceQueryParams = {};

  // Occasion mappings
  if (text.match(/traditional|ethnic|indian|wedding|festive|anarkali|kurta|saree|mojari|kundan/)) {
    params.occasion = 'Traditional & Ethnic';
  } else if (text.match(/party|gala|cocktail|evening|night out|celebration/)) {
    params.occasion = 'Party';
  } else if (text.match(/formal|office|boardroom|work|power suit|blazer|suit|business/)) {
    params.occasion = 'Formals';
  } else if (text.match(/casual|everyday|weekend|brunch|relaxed|daily/)) {
    params.occasion = 'Casual';
  } else if (text.match(/resort|vacation|beach|holiday|summer|travel/)) {
    params.occasion = 'Resort & Vacation';
  }

  // Material mappings
  if (text.match(/silk|charmeuse|georgette|brocade|katan|mulberry/)) {
    params.material = 'Silk';
  } else if (text.match(/cotton|poplin|gabardine|chanderi/)) {
    params.material = 'Cotton';
  } else if (text.match(/linen|flax/)) {
    params.material = 'Linen';
  } else if (text.match(/wool|merino/)) {
    params.material = 'Wool';
  } else if (text.match(/cashmere/)) {
    params.material = 'Cashmere';
  } else if (text.match(/leather|suede|calfskin|nappa|vachetta/)) {
    params.material = 'Leather';
  } else if (text.match(/velvet/)) {
    params.material = 'Velvet';
  } else if (text.match(/gold|vermeil|kundan|jewelry|silver|brass/)) {
    params.material = 'Gold';
  }

  // Size detection
  const sizeMatch = text.match(/\b(xs|extra small|s|small|m|medium|l|large|xl|extra large|eu\s*3[6-9]|eu\s*4[0-1]|3[6-9]|4[0-1])\b/);
  if (sizeMatch) {
    const raw = sizeMatch[1].toUpperCase().replace(/\s+/g, ' ');
    if (raw === 'EXTRA SMALL') params.size = 'XS';
    else if (raw === 'SMALL') params.size = 'S';
    else if (raw === 'MEDIUM') params.size = 'M';
    else if (raw === 'LARGE') params.size = 'L';
    else if (raw === 'EXTRA LARGE') params.size = 'XL';
    else if (raw.match(/^(3[6-9]|4[0-1])$/)) params.size = `EU ${raw}`;
    else params.size = raw;
  }

  // Color detection
  const colorKeywords = [
    'gold', 'champagne', 'black', 'noir', 'emerald', 'green', 'crimson',
    'red', 'maroon', 'rose', 'pink', 'white', 'ivory', 'cream', 'blue',
    'navy', 'taupe', 'grey', 'brown', 'caramel', 'tan', 'ochre', 'terracotta'
  ];
  for (const c of colorKeywords) {
    if (new RegExp(`\\b${c}\\b`).test(text)) {
      params.color = c;
      break;
    }
  }

  // Category detection
  if (text.match(/dress|gown|kurta|anarkali|shirt|blazer|trousers|pants|skirt|apparel|top/)) {
    params.category = 'women-apparel';
  } else if (text.match(/shoes|heels|mules|loafers|boots|sandals|flats|sneakers|mojari|juttis|footwear/)) {
    params.category = 'footwear';
  } else if (text.match(/bag|tote|potli|jewelry|choker|earrings|jhumka|necklace|chain|ring|bangle|belt|sunglasses|scarf|stole|accessories/)) {
    params.category = 'accessories';
  }

  return params;
}
