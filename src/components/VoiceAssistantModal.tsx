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
    const { isVoiceAssistantOpen, setIsVoiceAssistantOpen, applyFiltersFromAI, filteredProducts, products, addToCart, setActiveView, setSelectedProduct, setIsCartOpen } = useStore();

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
                if (!recognitionRef.current || !isConnected) return;
                try {
                    recognitionRef.current.start();
                } catch (e) {
                    console.warn("Mic already started or error, aborting and restarting...", e);
                    restartPendingRef.current = true;
                    try { recognitionRef.current.abort(); } catch (err) { }
                    setTimeout(() => {
                        if (isConnected && recognitionRef.current) {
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
7. IMPORTANT: If they ask to add a specific item to the cart, you MUST first ask them what size they want. If it is apparel, ask for (XS, S, M, L, XL, or Free Size). If it is footwear, ask for (EU 36, 37, 38, 39, 40, or 41). Only call 'add_to_cart' AFTER they confirm the size.
8. AFTER successfully adding to the cart, ALWAYS ask: "I've added that to your cart. Would you like to checkout now, or do you want to see more suggestions?"
9. If they say they want to checkout, buy, or complete the order, call 'proceed_to_checkout'.

Keep your responses short, conversational, and use a mix of English and slight Hindi (Hinglish) where appropriate. Be polite and fashionable.`
                }
            ];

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

                if (isConnected) {
                    startMic();
                }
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
                            itemName: { type: "string", description: "The name of the product to view." }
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
                            setSelectedProduct(product);
                            setActiveView('product-detail');
                            result = `Successfully opened details page for ${product.name}.`;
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
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-end sm:justify-center p-4 pointer-events-none">
            <div className="bg-[#1A1A1A] w-full sm:w-[400px] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden pointer-events-auto transform transition-transform duration-300 translate-y-0 relative border border-white/10">
                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b border-white/5">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></div>
                        <h3 className="text-white font-serif tracking-wide text-sm">AURA Voice Assistant</h3>
                    </div>
                    <button
                        onClick={() => setIsVoiceAssistantOpen(false)}
                        className="text-neutral-400 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Visualizer & Status */}
                <div className="p-10 flex flex-col items-center justify-center bg-white">
                    <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                        {/* Visualizer Ring */}
                        <div
                            className={`absolute inset-0 rounded-full border border-[#D4AF37] ${isMicOn ? 'opacity-20 animate-ping' : 'opacity-0'}`}
                            style={{
                                transform: `scale(${1 + (volumeLevel / 256) * 0.5})`,
                                transition: 'transform 0.1s ease-out'
                            }}
                        />

                        {/* Main Mic Button */}
                        <button
                            onClick={toggleMic}
                            className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300 shadow-sm hover:scale-105 active:scale-95
                            ${isProcessing ? 'bg-neutral-800' : isMicOn ? 'bg-[#1A1A1A]' : 'bg-neutral-200'}`}
                        >
                            {isProcessing ? (
                                <Loader2 className="text-white animate-spin" size={24} />
                            ) : isMicOn ? (
                                <Mic className="text-white" size={24} />
                            ) : (
                                <MicOff className="text-neutral-500" size={24} />
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-neutral-400 text-xs font-medium uppercase tracking-widest mb-1">Status</p>
                        <p className="text-neutral-900 font-serif text-lg">{statusText}</p>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="bg-neutral-50 px-6 py-3 border-t border-neutral-100 flex justify-between items-center text-xs text-neutral-500">
                    <span>Powered by OpenRouter</span>
                    <span>Currently showing <strong className="text-neutral-900">{filteredProducts.length}</strong> items</span>
                </div>
            </div>
        </div>
    );
};
