import React, { useState, useRef, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import {
  Sparkles,
  X,
  Send,
  Crown,
  Loader2
} from "lucide-react";

export const AiStylistChat: React.FC = () => {
  const { isAiStylistOpen, setIsAiStylistOpen, products, setSelectedProductForDetail, formatPrice } = useStore();

  const [messages, setMessages] = useState<Array<{ sender: "ai" | "user"; text: string; recommendedProducts?: any[]; actionSuggestion?: any }>>([
    {
      sender: "ai",
      text: "Greetings! I am ANUSHÉ AI, your personal luxury fashion stylist & shopping assistant. How may I assist with your outfit, fine jewelry pairings, or order tracking today?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!isAiStylistOpen) {
    return (
      <button
        onClick={() => setIsAiStylistOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-5 py-3.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] shadow-xl hover:bg-[#6F513D] transition-all cursor-pointer flex items-center gap-2.5 font-button-luxury font-medium text-xs uppercase tracking-wider border border-[#DCCBB8]"
      >
        <Sparkles className="w-5 h-5 text-[#C97C5D] animate-pulse" />
        <span>ANUSHÉ AI</span>
      </button>
    );
  }

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || input;
    if (!prompt.trim() || loading) return;

    setMessages(prev => [...prev, { sender: "user", text: prompt }]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();

      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: data.text || "For an enchanting appearance, pair rich silk textures with brilliant emeralds and soft mocha gold tones.",
          recommendedProducts: data.recommendedProducts || [],
          actionSuggestion: data.actionSuggestion
        }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: "I recommend balancing your ensemble with 18K solid gold drop earrings and a minimalist Mulberry silk gown for timeless ANUSHÉ luxury.",
          recommendedProducts: [products[0]]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md h-[580px] bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#222222]">
      
      {/* Header */}
      <div className="p-4 bg-[#8C6A52] text-[#FFFFFF] border-b border-[#EAE6E0] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#F8F6F2] text-[#8C6A52] flex items-center justify-center font-bold shadow-xs">
            <Crown className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-serif font-bold text-[#FFFFFF]">ANUSHÉ AI Stylist</h3>
            <span className="text-[10px] text-[#DCCBB8] font-mono">Autonomous Shopping & Style Agent</span>
          </div>
        </div>

        <button
          onClick={() => setIsAiStylistOpen(false)}
          className="p-1.5 rounded-full text-[#DCCBB8] hover:text-[#FFFFFF] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Prompt Chips */}
      <div className="p-2.5 bg-[#F8F6F2] border-b border-[#EAE6E0] flex gap-2 overflow-x-auto scrollbar-none text-[10px]">
        {[
          "Recommend Outfits",
          "Recommend Jewelry",
          "Compare Products",
          "Track Orders",
          "Find Products",
          "Fashion Advice",
          "Checkout Assistance"
        ].map((q, i) => (
          <button
            key={i}
            onClick={() => handleSend(q)}
            className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#EAE6E0] text-[#222222] hover:text-[#8C6A52] hover:border-[#8C6A52] whitespace-nowrap cursor-pointer shadow-xs font-medium"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {messages.map((m, idx) => {
          const isAi = m.sender === "ai";

          return (
            <div key={idx} className={`flex flex-col ${isAi ? "items-start" : "items-end"} space-y-2`}>
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl ${
                  isAi
                    ? "bg-[#F8F6F2] border border-[#EAE6E0] text-[#222222]"
                    : "bg-[#8C6A52] text-[#FFFFFF] font-medium"
                }`}
              >
                <p className="leading-relaxed">{m.text}</p>
              </div>

              {/* Recommended Product Cards */}
              {isAi && m.recommendedProducts && m.recommendedProducts.length > 0 && (
                <div className="w-full max-w-[90%] space-y-2 mt-1">
                  {m.recommendedProducts.map((recProd: any) => (
                    <div
                      key={recProd.id}
                      onClick={() => {
                        setIsAiStylistOpen(false);
                        setSelectedProductForDetail(recProd);
                      }}
                      className="p-2.5 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] flex items-center gap-3 cursor-pointer hover:border-[#8C6A52] shadow-xs transition-all"
                    >
                      <img src={recProd.images[0]} alt={recProd.name} className="w-12 h-12 object-cover rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <span className="text-[9px] uppercase tracking-wider text-[#C97C5D] font-bold block">
                          AI Recommended
                        </span>
                        <h4 className="text-xs font-serif text-[#222222] truncate font-medium">{recProd.name}</h4>
                        <span className="text-xs font-bold text-[#8C6A52]">{formatPrice(recProd.price)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-[#8C6A52] text-xs">
            <Loader2 className="w-4 h-4 animate-spin text-[#C97C5D]" />
            <span>Consulting ANUSHÉ AI Stylist...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-[#FFFFFF] border-t border-[#EAE6E0] flex items-center gap-2"
      >
        <input
          type="text"
          placeholder="Ask ANUSHÉ AI for fashion, jewelry, order info..."
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 bg-[#F8F6F2] border border-[#EAE6E0] rounded-full px-4 py-2.5 text-xs text-[#222222] placeholder-[#666666] focus:outline-none focus:border-[#8C6A52]"
        />
        <button
          type="submit"
          className="p-2.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] hover:bg-[#6F513D] cursor-pointer shadow-xs transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
