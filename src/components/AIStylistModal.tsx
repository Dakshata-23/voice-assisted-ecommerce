import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  ShoppingBag, 
  User as UserIcon, 
  RotateCcw,
  ArrowRight,
  Lightbulb,
  Mic,
  MicOff,
  Volume2,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { queryCatalog, parseVoiceQuery, MatchedProductResult } from '../utils/productQuery';

interface Message {
  id: string;
  sender: 'user' | 'stylist';
  text: string;
  recommendedProductIds?: string[];
  matchedContext?: {
    occasion?: string;
    material?: string;
    size?: string;
    color?: string;
  };
  timestamp: string;
}

const QUICK_PROMPTS = [
  'Show me traditional silk Anarkali sets in size M',
  'Find casual linen trousers in oatmeal color',
  'Recommend formal wool blazers in navy blue',
  'I need party heels size EU 38 in gold',
  'Suggest royal velvet evening pieces'
];

export const AIStylistModal: React.FC = () => {
  const {
    isStylistModalOpen,
    setIsStylistModalOpen,
    user,
    products,
    setSelectedProduct,
    setActiveView,
    addToCart
  } = useStore();

  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    const materials = user?.preferences?.favoriteMaterials?.join(' & ') || 'Mulberry Silk & Fine Wool';
    const occasions = user?.preferences?.favoriteOccasions?.join(', ') || 'Traditional & Ethnic, Formals & Party';
    return [
      {
        id: 'msg_welcome',
        sender: 'stylist',
        text: user 
          ? `Bonjour ${user.name.split(' ')[0]}, I am your dedicated AURA Atelier Virtual Agent & Stylist. I can instantly find, size, and prepare items for purchase across Traditional/Ethnic wear, Formals, Party, and Casuals in pure Silk, Linen, Wool, Cashmere, or Leather.`
          : `Bonjour, I am your AURA Atelier AI Virtual Assistant. Speak or type your desired occasion (e.g. Traditional, Formal, Party), preferred material (Silk, Linen, Wool, Cashmere, Leather), size (XS-XL / EU 36-41), and color to receive immediate tailored purchase recommendations.`,
        recommendedProductIds: ['prod-app-02', 'prod-app-01', 'prod-foot-01', 'prod-foot-02'],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isStylistModalOpen) return null;

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputText;
    if (!textToSend.trim() || isTyping) return;

    const userMessage: Message = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!queryText) setInputText('');
    setIsTyping(true);

    // Extract voice / natural language parameters locally using our query engine
    const parsedParams = parseVoiceQuery(textToSend);
    const dynamicMatches = queryCatalog(products, {
      ...parsedParams,
      inStockOnly: false
    });

    const topProductIds = dynamicMatches.slice(0, 4).map(m => m.product.id);

    try {
      const response = await fetch('/api/stylist/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          userProfile: user,
          parsedParams,
          history: messages.slice(-4)
        })
      });

      let replyText = '';
      if (response.ok) {
        const data = await response.json();
        replyText = data.reply;
      }

      if (!replyText) {
        if (dynamicMatches.length > 0) {
          const topMatch = dynamicMatches[0];
          replyText = `Based on your request for ${parsedParams.occasion || topMatch.product.occasion} pieces in ${parsedParams.material || topMatch.product.material.split(';')[0]}, I curated ${dynamicMatches.length} atelier creations ready in your palette and size.`;
        } else {
          replyText = "Here are our finest handcrafted creations tailored for your silhouette.";
        }
      }

      const stylistReply: Message = {
        id: `sty_${Date.now()}`,
        sender: 'stylist',
        text: replyText,
        recommendedProductIds: topProductIds.length > 0 ? topProductIds : ['prod-app-02', 'prod-app-01', 'prod-foot-01'],
        matchedContext: {
          occasion: parsedParams.occasion,
          material: parsedParams.material,
          size: parsedParams.size,
          color: parsedParams.color
        },
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, stylistReply]);
    } catch {
      const fallbackReply: Message = {
        id: `sty_${Date.now()}`,
        sender: 'stylist',
        text: `Here are our finest selections matching your preference for ${parsedParams.occasion || 'curated occasions'} and ${parsedParams.material || 'pure natural luxury fibers'}.`,
        recommendedProductIds: topProductIds.length > 0 ? topProductIds : ['prod-app-02', 'prod-app-01', 'prod-foot-01'],
        matchedContext: parsedParams,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackReply]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleVoiceListen = () => {
    // Browser SpeechRecognition API support if available
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      if (isListening) {
        setIsListening(false);
      } else {
        try {
          const recognition = new SpeechRecognition();
          recognition.lang = 'en-US';
          recognition.continuous = false;
          recognition.interimResults = false;

          recognition.onstart = () => setIsListening(true);
          recognition.onend = () => setIsListening(false);
          recognition.onerror = () => setIsListening(false);
          recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            if (transcript) {
              handleSendMessage(transcript);
            }
          };
          recognition.start();
        } catch {
          setIsListening(false);
        }
      }
    } else {
      // If Web Speech API not supported in iframe, simulate voice prompt
      handleSendMessage('Find me a traditional pure silk Anarkali set in size M');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative bg-white rounded-3xl max-w-2xl w-full h-[85vh] max-h-[750px] shadow-2xl flex flex-col justify-between border border-[#E8E2D6] overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E8E2D6] flex items-center justify-between bg-[#FAF9F6]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#EFE9DD] border border-[#DDD0BC] flex items-center justify-center text-[#B87333]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-serif font-semibold text-neutral-900 flex items-center gap-2">
                <span>AURA AI Personal Stylist</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                  Live
                </span>
              </h3>
              <p className="text-[11px] text-neutral-500">
                Trained on haute couture proportions, fabric pairings & event dressing
              </p>
            </div>
          </div>

          <button
            id="btn-close-stylist-modal"
            onClick={() => setIsStylistModalOpen(false)}
            className="p-2 rounded-full hover:bg-neutral-200 text-neutral-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FAF7F0]/40">
          {messages.map(msg => {
            const isUser = msg.sender === 'user';
            const matchedProducts = (msg.recommendedProductIds || [])
              .map(id => products.find(p => p.id === id))
              .filter(Boolean) as typeof products;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#1C1B1F] text-white flex items-center justify-center shrink-0 text-xs font-serif font-bold">
                    A
                  </div>
                )}

                <div className={`space-y-3 max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
                  {/* Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                      isUser
                        ? 'bg-[#1C1B1F] text-white rounded-tr-none'
                        : 'bg-white border border-[#E8E2D6] text-neutral-800 rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line font-light">{msg.text}</p>
                    <span className={`block text-[10px] mt-1.5 ${isUser ? 'text-neutral-400 text-right' : 'text-neutral-400'}`}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Attached Product Recommendations Cards */}
                  {!isUser && matchedProducts.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {msg.matchedContext && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          {msg.matchedContext.occasion && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#1C1B1F] text-white font-medium">
                              Occasion: {msg.matchedContext.occasion}
                            </span>
                          )}
                          {msg.matchedContext.material && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#E8D5B5] text-[#4A3B2C] font-medium">
                              Material: {msg.matchedContext.material}
                            </span>
                          )}
                          {msg.matchedContext.size && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-200 text-neutral-800 font-medium">
                              Size: {msg.matchedContext.size}
                            </span>
                          )}
                          {msg.matchedContext.color && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700 border border-neutral-300 font-medium capitalize">
                              Color: {msg.matchedContext.color}
                            </span>
                          )}
                        </div>
                      )}
                      <p className="text-[10px] uppercase font-bold tracking-wider text-[#B87333]">
                        Virtual Agent Curated Atelier Pairings:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {matchedProducts.map(prod => (
                          <div
                            key={prod.id}
                            className="bg-white p-2.5 rounded-xl border border-[#E0D7C6] flex items-center gap-3 shadow-2xs hover:border-black transition-colors"
                          >
                            <img
                              src={prod.images[0]}
                              alt={prod.name}
                              className="w-12 h-14 object-cover rounded-lg bg-neutral-100 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="text-xs font-serif font-medium text-neutral-900 truncate">
                                {prod.name}
                              </h5>
                              <p className="text-[11px] text-neutral-500 font-semibold">${prod.price} <span className="text-[10px] text-neutral-400 font-normal">• {prod.occasion}</span></p>
                              <div className="flex items-center gap-2 mt-1">
                                <button
                                  onClick={() => {
                                    setSelectedProduct(prod);
                                    setIsStylistModalOpen(false);
                                    setActiveView('product-detail');
                                  }}
                                  className="text-[10px] text-neutral-800 font-medium hover:underline"
                                >
                                  View Piece
                                </button>
                                <span>•</span>
                                <button
                                  onClick={() => {
                                    addToCart(prod, prod.colors[0]?.name || '', prod.sizes[0] || '', 1);
                                  }}
                                  className="text-[10px] text-[#B87333] font-semibold hover:underline"
                                >
                                  Quick Bag
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#FAF7F0] border border-[#E0D7C6] flex items-center justify-center shrink-0 text-xs font-semibold text-neutral-700">
                    {user?.name ? user.name[0] : 'You'}
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 items-center text-xs text-neutral-500">
              <div className="w-8 h-8 rounded-full bg-[#1C1B1F] text-white flex items-center justify-center shrink-0 text-xs font-serif">
                A
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#E8E2D6] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-[#FAF9F6] border-t border-[#E8E2D6] overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
          {QUICK_PROMPTS.map(prompt => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="text-[11px] px-3 py-1.5 rounded-full bg-white hover:bg-[#F2EDE4] text-neutral-700 hover:text-black border border-[#E0D7C6] transition-colors shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar with Voice Mic Button */}
        <div className="p-4 bg-white border-t border-[#E8E2D6]">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              id="btn-voice-assistant-mic"
              type="button"
              onClick={toggleVoiceListen}
              title="Voice Assistant: Speak occasion, material, size, color"
              className={`p-3 rounded-xl transition-all flex items-center justify-center ${
                isListening 
                  ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-200' 
                  : 'bg-[#FAF7F0] hover:bg-[#F0EAE1] text-neutral-700 border border-[#E0D7C6]'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-neutral-800" />}
            </button>
            <input
              id="input-stylist-chat"
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder="Ask about dress codes, fabric combinations, or outfit styling..."
              className="flex-1 px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#E0D7C6] bg-[#FAF9F6] focus:outline-none focus:ring-1 focus:ring-black"
            />
            <button
              id="btn-send-stylist-message"
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="p-3 bg-[#1C1B1F] hover:bg-black text-white rounded-xl transition-colors disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
