import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Mic, MicOff, Loader2 } from 'lucide-react';

// Types for OpenAI style function calling
interface OpenRouterToolCall {
    id: string;
    type: 'function';
    function: {
        name: string;
        arguments: string;
    };
}

interface OpenRouterMessage {
    role: 'system' | 'user' | 'assistant' | 'tool';
    content: string | null;
    tool_calls?: OpenRouterToolCall[];
    tool_call_id?: string;
    name?: string;
}

export const VoiceAssistantModal: React.FC = () => {
    const { isVoiceAssistantOpen, setIsVoiceAssistantOpen, applyFiltersFromAI, filteredProducts, products, addToCart, activeView, setActiveView, selectedProduct, setSelectedProduct, setIsCartOpen, setSelectedVariantData } = useStore();

    const [statusText, setStatusText] = useState("Initializing...");
    const [isConnected, setIsConnected] = useState(false);
    const [isMicOn, setIsMicOn] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const recognitionRef = useRef<any>(null);
    const synthRef = useRef<SpeechSynthesis | null>(null);
    const apiKeyRef = useRef<string | null>(null);
    const messageHistory = useRef<OpenRouterMessage[]>([]);
    const restartPendingRef = useRef(false);

    const [volumeLevel, setVolumeLevel] = useState(0);

    const disconnectLiveSession = useCallback(() => {
        setIsConnected(false);
        setIsMicOn(false);
        if (recognitionRef.current) {
            try { recognitionRef.current.stop(); } catch (e) { }
        }
        if (synthRef.current) {
            synthRef.current.cancel();
        }
        setStatusText("Session Ended.");
    }, []);

    const startMic = useCallback(() => {
        if (!recognitionRef.current) return;
        try {
            recognitionRef.current.start();
        } catch (e) {
            console.warn("Mic restart failed, forcing abort...", e);
            restartPendingRef.current = true;
            try { recognitionRef.current.abort(); } catch (err) { }
            setTimeout(() => {
                if (recognitionRef.current) {
                    try { recognitionRef.current.start(); } catch (err) { }
                }
            }, 400);
        }
    }, []);

    useEffect(() => {
        if (!isVoiceAssistantOpen) {
            disconnectLiveSession();
        } else {
            connectLiveSession();
        }
        return () => disconnectLiveSession();
    }, [isVoiceAssistantOpen, disconnectLiveSession]);

    const connectLiveSession = async () => {
        try {
            // Fetch API Key
            const res = await fetch('/api/config');
            const data = await res.json();
            const openRouterKey = data.openRouterApiKey;

            if (!openRouterKey) {
                setStatusText("Configuration Error: OpenRouter API Key missing in .env");
                return;
            }

            apiKeyRef.current = openRouterKey;

            // Setup Speech Synthesis
            synthRef.current = window.speechSynthesis;

            // Setup Speech Recognition
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (!SpeechRecognition) {
                setStatusText("Error: Your browser does not support Speech Recognition.");
                return;
            }

            const recognition = new SpeechRecognition();
            recognition.continuous = true; // Stay open continuously to prevent browser timeouts
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                setIsMicOn(true);
                setVolumeLevel(255); // Fake volume visualizer ping
                setStatusText("Listening... Speak now!");
            };

            recognition.onresult = async (event: any) => {
                // Pause mic while processing/speaking
                try { recognition.stop(); } catch (e) { }

                // Get latest result since continuous = true returns history
                const resultIndex = event.resultIndex;
                const transcript = event.results[resultIndex][0].transcript;

                setIsMicOn(false);
                setVolumeLevel(0);
                await processUserMessage(transcript);
            };

            recognition.onerror = (event: any) => {
                if (event.error === 'no-speech') {
                    // Ignore no-speech errors when continuous is true
                } else {
                    console.error("Speech recognition error:", event.error);
                    setStatusText("Microphone error.");
                    setIsMicOn(false);
                }
            };

            recognition.onend = () => {
                if (!restartPendingRef.current) {
                    setIsMicOn(false);
                    setVolumeLevel(0);
                }
                restartPendingRef.current = false;
            };

            recognitionRef.current = recognition;

            const startMic = () => {
                if (!recognitionRef.current) return;
                try {
                    recognitionRef.current.start();
                } catch (e) {
                    console.warn("Mic already started or error, aborting and restarting...", e);
                    restartPendingRef.current = true;
                    try { recognitionRef.current.abort(); } catch (err) { }
                    setTimeout(() => {
                        if (recognitionRef.current) {
                            try { recognitionRef.current.start(); } catch (err) { }
                        }
                    }, 400);
                }
            };

            // Init System Prompt
            messageHistory.current = [
                {
                    role: 'system',
                    content: `You are the Aura Women's Fashion & Lifestyles Voice Assistant.
Your goal is to help users find products and complete their purchases via voice.

Follow this EXACT conversational flow:
1. When the session starts, immediately say: "Thank you for connecting! How can I help you with your order? What are you looking for?"
2. Ask for the occasion and category step-by-step, giving them options like Traditional, Party, or Casuals.
3. Then ask: "Is there any specific color you are looking for?"
4. Once they answer, you must call the 'apply_filters' function with their preferences.
5. If the filter count > 0, say: "I've applied those filters and found some stunning pieces for you! Would you like to view details of any item, or add one to your cart?"
6. If they ask to view or see a specific item, use 'view_product'.
7. IMPORTANT: If they ask to add a specific item to the cart, you MUST first ask them what size and color they want. Do NOT list out all the available sizes or colors out loud unless the user explicitly asks you to. Just ask "What size and color would you prefer?". Only call 'add_to_cart' AFTER they confirm both.
8. AFTER successfully adding to the cart, ALWAYS ask: "I've added that to your cart. Would you like to checkout now, or do you want to see more suggestions?"
9. If they say they want to checkout, buy, or complete the order, call 'proceed_to_checkout'.

Keep your responses short, conversational, and use a mix of English and slight Hindi (Hinglish) where appropriate. Be polite and fashionable.`
                }
            ];

            if (activeView === 'product-detail' && selectedProduct) {
                messageHistory.current.push({
                    role: 'system',
                    content: `CONTEXT: The user is currently viewing the product "${selectedProduct.name}". Available Colors: ${selectedProduct.colors.map((c: any) => c.name).join(', ')}. Available Sizes: ${selectedProduct.sizes.join(', ')}.`
                });
            }

            setIsConnected(true);

            // Start the conversation
            await processUserMessage("Hello");

        } catch (err) {
            console.error("Init error:", err);
            setStatusText("Error initializing assistant.");
        }
    };

    const speakText = (text: string) => {
        return new Promise<void>((resolve) => {
            if (!synthRef.current) return resolve();
            setStatusText("AI is speaking...");

            const cleanText = text.replace(/[*#]/g, '').trim();
            if (!cleanText) {
                setStatusText("Starting microphone...");
                startMic();
                return resolve();
            }

            const utterance = new SpeechSynthesisUtterance(cleanText);

            // Prevent Chrome garbage collection bug
            (window as any)._utterances = (window as any)._utterances || [];
            (window as any)._utterances.push(utterance);

            const voices = synthRef.current.getVoices();
            const voice = voices.find(v => v.name.includes('Neerja') || v.name.includes('Swara') || (v.lang.includes('IN') && v.name.includes('Female')))
                || voices.find(v => v.name.includes('Female') || v.name.includes('Samantha'))
                || voices[0];
            if (voice) utterance.voice = voice;

            let resolved = false;
            let checkInterval: any;

            const finish = () => {
                if (resolved) return;
                resolved = true;
                if (checkInterval) clearInterval(checkInterval);

                setStatusText("Starting microphone..."); // Reset UI to a transitional state

                startMic();
                resolve();
            };

            utterance.onend = finish;
            utterance.onerror = finish;

            // Chrome bug workaround: check if speaking stopped
            let started = false;
            utterance.onstart = () => { started = true; };

            checkInterval = setInterval(() => {
                if (started && !synthRef.current?.speaking) {
                    finish();
                }
            }, 500);

            // Fallback timeout just in case the browser Speech API hangs completely
            setTimeout(finish, 10000);

            synthRef.current.speak(utterance);
        });
    };

    const processUserMessage = async (transcript: string) => {
        setIsProcessing(true);
        setStatusText("Processing...");

        messageHistory.current.push({ role: 'user', content: transcript });

        await fetchOpenRouterResponse();

        setIsProcessing(false);
    };

    const fetchOpenRouterResponse = async () => {
        if (!apiKeyRef.current) return;

        const tools = [
            {
                type: 'function',
                function: {
                    name: "apply_filters",
                    description: "Applies filters to the store catalog to show the user matching products based on occasion, category, and color.",
                    parameters: {
                        type: "object",
                        properties: {
                            occasion: { type: "string", description: "e.g., Traditional & Ethnic, Party, Casuals, Formals" },
                            category: { type: "string", description: "e.g., apparel, footwear" },
                            color: { type: "string", description: "e.g., red, gold, blue, green" }
                        }
                    }
                }
            },
            {
                type: 'function',
                function: {
                    name: "add_to_cart",
                    description: "Adds a specific item to the user's cart. MUST ask for size before calling.",
                    parameters: {
                        type: "object",
                        properties: {
                            itemName: { type: "string", description: "The exact name of the product to add." },
                            color: { type: "string", description: "The color requested by the user." },
                            size: { type: "string", description: "The size requested by the user." }
                        },
                        required: ["itemName", "size"]
                    }
                }
            },
            {
                type: 'function',
                function: {
                    name: "proceed_to_checkout",
                    description: "Navigates the user to the checkout screen when they say they want to buy or complete the order.",
                    parameters: { type: "object", properties: {} }
                }
            },
            {
                type: 'function',
                function: {
                    name: "view_product",
                    description: "Opens the product details page for a specific item.",
                    parameters: {
                        type: "object",
                        properties: {
                            itemName: { type: "string", description: "The name of the product to view." },
                            color: { type: "string", description: "The specific color of the item the user wants to view, if mentioned." }
                        },
                        required: ["itemName"]
                    }
                }
            }
        ];

        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKeyRef.current}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openai/gpt-4o-mini",
                    messages: messageHistory.current,
                    tools: tools,
                    tool_choice: "auto"
                })
            });

            if (!response.ok) {
                throw new Error("OpenRouter API error");
            }

            const data = await response.json();
            const message = data.choices[0].message;

            messageHistory.current.push(message);

            if (message.tool_calls) {
                setStatusText("Executing tools...");
                for (const toolCall of message.tool_calls) {
                    const args = JSON.parse(toolCall.function.arguments);
                    let result = "";

                    // Helper for fuzzy searching products
                    const findProduct = (query: string) => {
                        let p = products.find(p => p.name.toLowerCase().includes(query.toLowerCase()));
                        if (!p) {
                            const searchTerms = query.toLowerCase().split(' ').filter(w => w.length > 2);
                            let bestMatch = null;
                            let maxScore = 0;
                            products.forEach(prod => {
                                let score = 0;
                                const searchString = `${prod.name} ${prod.category} ${prod.subCategory} ${prod.colors.map(c => c.name).join(' ')}`.toLowerCase();
                                searchTerms.forEach(term => {
                                    if (searchString.includes(term)) score++;
                                });
                                if (score > maxScore) {
                                    maxScore = score;
                                    bestMatch = prod;
                                }
                            });
                            if (bestMatch && maxScore > 0) p = bestMatch;
                        }
                        return p;
                    };

                    if (toolCall.function.name === 'apply_filters') {
                        const matchCount = applyFiltersFromAI(args.occasion, args.category, args.color);
                        result = `Applied filters. Found ${matchCount} products.`;
                    } else if (toolCall.function.name === 'add_to_cart') {
                        const product = findProduct(args.itemName);
                        if (product) {
                            let color = args.color || product.colors[0].name;
                            let size = args.size || product.sizes[0];

                            // Normalize size (e.g. if AI passes "36" but product expects "EU 36")
                            if (!product.sizes.includes(size)) {
                                const matchedSize = product.sizes.find(s => s.toLowerCase().includes(size.toLowerCase()) || size.toLowerCase().includes(s.toLowerCase()));
                                if (matchedSize) size = matchedSize;
                            }

                            // Normalize color
                            if (!product.colors.find(c => c.name === color)) {
                                const matchedColor = product.colors.find(c => c.name.toLowerCase().includes(color.toLowerCase()));
                                if (matchedColor) color = matchedColor.name;
                            }

                            const success = addToCart(product, color, size, 1);
                            if (success) {
                                setIsCartOpen(false); // Close the cart side modal
                                result = `Successfully added ${product.name} (Size: ${size}, Color: ${color}) to the user's cart.`;
                            } else {
                                result = `Failed. Not enough stock for ${product.name} (Size: ${size}, Color: ${color}), or invalid configuration.`;
                            }
                        } else {
                            result = `Failed. Could not find a product matching "${args.itemName}".`;
                        }
                    } else if (toolCall.function.name === 'proceed_to_checkout') {
                        setActiveView('checkout');
                        setIsVoiceAssistantOpen(false);
                        setIsCartOpen(false); // Close the cart side modal
                        result = "Successfully navigated the user to the checkout screen.";
                    } else if (toolCall.function.name === 'view_product') {
                        const product = findProduct(args.itemName);
                        if (product) {
                            if (args.color) {
                                const foundColor = product.colors.find(c => c.name.toLowerCase().includes(args.color.toLowerCase()) || args.color.toLowerCase().includes(c.name.toLowerCase()));
                                setSelectedVariantData(foundColor ? { color: foundColor.name } : null);
                            } else {
                                setSelectedVariantData(null);
                            }
                            setSelectedProduct(product);
                            setActiveView('product-detail');
                            result = `Successfully opened details page for ${product.name}. Available colors: ${product.colors.map(c => c.name).join(', ')}. Available sizes: ${product.sizes.join(', ')}. Remember: DO NOT read out all these sizes or colors to the user unless they ask. Just ask them which color and size they would like to add.`;
                        } else {
                            result = `Failed. Could not find a product matching "${args.itemName}".`;
                        }
                    }

                    messageHistory.current.push({
                        role: 'tool',
                        tool_call_id: toolCall.id,
                        name: toolCall.function.name,
                        content: result
                    });
                }

                // Fetch again with tool results
                await fetchOpenRouterResponse();
                return;
            }

            if (message.content) {
                await speakText(message.content);
            } else {
                // If it just silently finished, restart listening
                if (isConnected) {
                    startMic();
                }
            }

        } catch (error) {
            console.error("OpenRouter error:", error);
            setStatusText("API Error.");
        }
    };

    const toggleMic = () => {
        if (isMicOn) {
            if (recognitionRef.current) {
                try { recognitionRef.current.stop(); } catch (e) { }
            }
            setIsMicOn(false);
            setStatusText("Microphone paused.");
        } else {
            if (synthRef.current) {
                synthRef.current.cancel(); // Stop AI from speaking if we interrupt
            }
            startMic();
            setIsMicOn(true);
            setStatusText("Listening... Speak now!");
        }
    };

    if (!isVoiceAssistantOpen) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end pointer-events-none gap-3">
            
            {/* Status Bubble */}
            {statusText && statusText !== "Session Ended." && (
                <div className="bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl border border-neutral-100 pointer-events-auto max-w-[250px] animate-fade-in-up">
                    <p className="text-[13px] text-neutral-800 font-serif leading-relaxed text-center">{statusText}</p>
                </div>
            )}

            {/* Avatar & Controls */}
            <div className="relative group pointer-events-auto">
                {/* Glowing ring based on mic level or processing */}
                <div 
                    className={`absolute inset-0 rounded-full border-[3px] border-[#D4AF37] transition-all duration-300 ${isMicOn ? 'opacity-60 animate-ping' : isProcessing ? 'opacity-100 animate-spin border-t-transparent' : 'opacity-0'}`}
                    style={{
                        transform: isMicOn ? `scale(${1 + (volumeLevel / 256) * 0.4})` : 'scale(1.15)',
                        zIndex: -1
                    }}
                />

                {/* Main Avatar */}
                <button
                    onClick={toggleMic}
                    className="w-24 h-24 rounded-full overflow-hidden border-[4px] border-white shadow-2xl relative transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                >
                    <img src="/ai_assistant.jpg" alt="AI Assistant" className="w-full h-full object-cover object-[center_top]" />
                    
                    {/* Mic icon overlay */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                        {isMicOn ? <Mic className="text-white drop-shadow-md" size={28} /> : <MicOff className="text-white drop-shadow-md" size={28} />}
                    </div>
                </button>

                {/* Close Button */}
                <button
                    onClick={() => setIsVoiceAssistantOpen(false)}
                    className="absolute -top-1 -right-1 bg-neutral-900 text-white p-2 rounded-full shadow-lg hover:bg-neutral-800 transition-colors z-10"
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    );
};
