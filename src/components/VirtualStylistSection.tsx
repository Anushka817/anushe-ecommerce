import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { Sparkles, Crown, ArrowRight, Loader2 } from "lucide-react";

export const VirtualStylistSection: React.FC = () => {
  const { setIsAiStylistOpen } = useStore();
  
  const [selectedOccasion, setSelectedOccasion] = useState("Gala Evening");
  const [isGenerating, setIsGenerating] = useState(false);
  const [stylingAdvice, setStylingAdvice] = useState<string>(
    "For an enchanting Gala Evening, we recommend pairing our Mulberry Silk Velvet Evening Gown with the Emerald & Diamond Gold Royale Necklace and Soft Mocha Leather Pumps."
  );

  const occasions = [
    "Gala Evening",
    "Wedding Reception",
    "Royal Festival",
    "Executive Office",
    "Cocktail Party",
    "College Formal"
  ];

  const handleOccasionSelect = async (occ: string) => {
    setSelectedOccasion(occ);
    setIsGenerating(true);

    try {
      const res = await fetch("/api/ai/outfit-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ occasion: occ, gender: "Women", budget: 5000 })
      });
      const data = await res.json();
      if (data.advice) {
        setStylingAdvice(data.advice);
      }
    } catch {
      // Fallback text
      setStylingAdvice(`For a sophisticated ${occ}, combine hand-cut emeralds or solitaires with structured silk velvet or bespoke tailoring for an effortless ANUSHÉ presence.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-20 bg-[#F8F6F2] text-[#222222] relative border-b border-[#EAE6E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Header */}
        <div className="bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl p-8 lg:p-12 shadow-xs relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCCBB8]/40 border border-[#8C6A52]/30 text-[#8C6A52] text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-[#C97C5D]" />
                <span>AI Virtual Outfit & Jewelry Stylist</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]">
                Occasion-Based Styling Advice
              </h2>

              <p className="text-sm text-[#666666] font-normal leading-relaxed">
                Select your upcoming occasion. ANUSHÉ AI Stylist curates harmonious color palettes, fine jewelry pairings, and gown suggestions tailored for your event.
              </p>

              {/* Occasion Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {occasions.map(occ => (
                  <button
                    key={occ}
                    onClick={() => handleOccasionSelect(occ)}
                    className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all cursor-pointer font-button-luxury ${
                      selectedOccasion === occ
                        ? "bg-[#8C6A52] text-[#FFFFFF] font-bold shadow-xs"
                        : "bg-[#F8F6F2] border border-[#EAE6E0] text-[#222222] hover:border-[#8C6A52]"
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Generated Advice Box */}
            <div className="w-full lg:w-1/2 bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl p-6 space-y-4 relative shadow-xs">
              <div className="flex items-center justify-between border-b border-[#EAE6E0] pb-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#8C6A52] tracking-wider">
                  <Crown className="w-4 h-4 text-[#8C6A52]" />
                  <span>ANUSHÉ AI Style Recommendation</span>
                </div>
                <span className="text-[10px] text-[#666666] font-mono">
                  {selectedOccasion}
                </span>
              </div>

              {isGenerating ? (
                <div className="py-8 flex flex-col items-center justify-center text-[#8C6A52] gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-[#C97C5D]" />
                  <span className="text-xs font-medium">Consulting ANUSHÉ AI Stylist...</span>
                </div>
              ) : (
                <p className="text-xs text-[#222222] leading-relaxed italic font-serif">
                  "{stylingAdvice}"
                </p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setIsAiStylistOpen(true)}
                  className="text-xs text-[#8C6A52] hover:text-[#6F513D] font-bold flex items-center gap-1 cursor-pointer font-button-luxury"
                >
                  <span>Chat with ANUSHÉ AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
