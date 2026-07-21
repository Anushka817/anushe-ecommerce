import React, { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { Mic, MicOff, X, Sparkles, Search, Volume2, ArrowRight } from "lucide-react";

export const VoiceSearchModal: React.FC = () => {
  const {
    isVoiceSearchOpen,
    setIsVoiceSearchOpen,
    setSearchQuery,
    setActiveTab,
    showToast
  } = useStore();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let recognition: any = null;

    if (isVoiceSearchOpen) {
      setTranscript("");
      setErrorMsg("");

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        try {
          recognition = new SpeechRecognition();
          recognition.continuous = false;
          recognition.interimResults = true;
          recognition.lang = "en-IN";

          recognition.onstart = () => {
            setIsListening(true);
            setErrorMsg("");
          };

          recognition.onresult = (event: any) => {
            let current = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
              current += event.results[i][0].transcript;
            }
            setTranscript(current);
          };

          recognition.onerror = (event: any) => {
            console.warn("Speech recognition error:", event.error);
            setIsListening(false);
            if (event.error !== "no-speech") {
              setErrorMsg("Voice search unavailable. Select a quick voice phrase below or speak into microphone.");
            }
          };

          recognition.onend = () => {
            setIsListening(false);
          };

          recognition.start();
        } catch (err) {
          console.warn("Failed to start speech recognition", err);
          setIsListening(false);
        }
      } else {
        setErrorMsg("Web Speech API not supported in this browser environment. Tap a quick query below.");
      }
    }

    return () => {
      if (recognition) {
        try {
          recognition.stop();
        } catch {}
      }
    };
  }, [isVoiceSearchOpen]);

  if (!isVoiceSearchOpen) return null;

  const handleApplySearch = (queryToUse?: string) => {
    const finalQuery = (queryToUse || transcript).trim();
    if (!finalQuery) return;

    setSearchQuery(finalQuery);
    setActiveTab("shop");
    setIsVoiceSearchOpen(false);
    showToast(`Searching for "${finalQuery}"...`);
  };

  const SAMPLE_VOICE_QUERIES = [
    "Red Kurti",
    "Emerald Necklace",
    "Block Heels",
    "Oversized T-Shirts",
    "Banarasi Silk Saree",
    "Gold Bracelet",
    "Party Mini Dress",
    "Casual Denim Jeans",
    "Tote Handbag",
    "Matte Lipstick"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FFFFFF] rounded-3xl shadow-2xl border border-[#EAE6E0] p-6 text-[#222222] overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EAE6E0]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#8C6A52]/10 flex items-center justify-center text-[#8C6A52]">
              <Volume2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#222222]">Voice Search</h3>
              <p className="text-[11px] text-[#666666]">Speak naturally to find fashion, jewels & footwear</p>
            </div>
          </div>
          <button
            onClick={() => setIsVoiceSearchOpen(false)}
            className="p-2 text-[#666666] hover:text-[#222222] rounded-full hover:bg-[#F8F6F2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Listening Animation Container */}
        <div className="py-8 flex flex-col items-center justify-center text-center">
          <div className="relative flex items-center justify-center mb-6">
            {/* Ripple rings */}
            {isListening && (
              <>
                <div className="absolute w-28 h-28 rounded-full bg-[#8C6A52]/20 animate-ping" />
                <div className="absolute w-20 h-20 rounded-full bg-[#8C6A52]/30 animate-pulse" />
              </>
            )}
            
            <button
              onClick={() => {
                if (isListening) {
                  setIsListening(false);
                } else {
                  setIsListening(true);
                }
              }}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all ${
                isListening
                  ? "bg-[#C97C5D] scale-110 shadow-[#C97C5D]/40"
                  : "bg-[#8C6A52] hover:bg-[#6F513D]"
              }`}
            >
              {isListening ? <Mic className="w-8 h-8 animate-bounce" /> : <MicOff className="w-8 h-8" />}
            </button>
          </div>

          <p className="text-sm font-medium text-[#222222]">
            {isListening ? "Listening... Speak now..." : "Tap the microphone to speak"}
          </p>

          {transcript ? (
            <div className="mt-4 p-3 bg-[#F8F6F2] border border-[#8C6A52]/30 rounded-2xl max-w-sm w-full text-center">
              <span className="text-xs text-[#8C6A52] block font-semibold uppercase tracking-wider mb-1">
                Heard Transcript:
              </span>
              <p className="text-sm font-semibold text-[#222222]">"{transcript}"</p>
            </div>
          ) : (
            <p className="text-xs text-[#666666] mt-1 max-w-xs">
              Say e.g., "Show me gold earrings under ₹2,000" or "Cotton Kurti"
            </p>
          )}

          {errorMsg && (
            <p className="text-xs text-[#C97C5D] mt-2 font-medium bg-[#C97C5D]/10 px-3 py-1.5 rounded-lg">
              {errorMsg}
            </p>
          )}

          {transcript && (
            <button
              onClick={() => handleApplySearch()}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase flex items-center gap-2 shadow-md"
            >
              <Search className="w-4 h-4" />
              <span>Search "{transcript}"</span>
            </button>
          )}
        </div>

        {/* Quick Voice Suggestions */}
        <div className="pt-4 border-t border-[#EAE6E0]">
          <p className="text-[11px] font-semibold text-[#8C6A52] uppercase tracking-wider mb-2.5">
            Or tap popular voice queries:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_VOICE_QUERIES.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleApplySearch(q)}
                className="px-3 py-1.5 rounded-full bg-[#F8F6F2] hover:bg-[#8C6A52] hover:text-white border border-[#EAE6E0] text-xs font-medium text-[#222222] transition-all flex items-center gap-1.5"
              >
                <span>{q}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
