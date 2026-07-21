import React, { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { Clock, Tag, Gift } from "lucide-react";

export const FlashSaleDeals: React.FC = () => {
  const { applyCoupon, setIsCartOpen } = useStore();

  // Countdown state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 18 });
  const [claimedCodes, setClaimedCodes] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaim = (code: string) => {
    applyCoupon(code);
    setClaimedCodes(prev => [...prev, code]);
    setIsCartOpen(true);
  };

  return (
    <section className="py-16 bg-[#F8F6F2] text-[#222222] border-y border-[#EAE6E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl p-8 lg:p-12 shadow-xs relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            
            {/* Left Flash Info */}
            <div className="space-y-4 max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C97C5D]/15 text-[#C97C5D] text-xs font-bold uppercase tracking-widest">
                <Clock className="w-4 h-4 animate-spin-slow" />
                <span>Today's Limited Flash Deals</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]">
                ANUSHÉ VIP Privilege Offers
              </h2>

              <p className="text-sm text-[#666666] font-normal">
                Claim exclusive promotional codes for extra savings on Haute Couture, Diamond Jewelry & Fine Watches.
              </p>

              {/* Countdown Display */}
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-2">
                {[
                  { label: "Hours", val: timeLeft.hours },
                  { label: "Mins", val: timeLeft.minutes },
                  { label: "Secs", val: timeLeft.seconds }
                ].map((unit, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] flex items-center justify-center text-2xl font-bold font-mono text-[#8C6A52]">
                      {String(unit.val).padStart(2, "0")}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-[#666666] mt-1 font-semibold">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Coupons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
              
              <div className="p-5 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] flex flex-col justify-between space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#8C6A52] uppercase tracking-widest flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" /> ELEGANCE15
                  </span>
                  <span className="text-[10px] bg-[#DCCBB8]/60 text-[#8C6A52] px-2 py-0.5 rounded font-bold">15% OFF</span>
                </div>
                <p className="text-xs text-[#666666]">
                  Save 15% on orders over $500 across fine jewels & gowns.
                </p>
                <button
                  onClick={() => handleClaim("ELEGANCE15")}
                  disabled={claimedCodes.includes("ELEGANCE15")}
                  className={`w-full py-2.5 rounded-xl font-button-luxury font-medium text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    claimedCodes.includes("ELEGANCE15")
                      ? "bg-[#FFFFFF] text-[#8C6A52] border border-[#8C6A52]"
                      : "bg-[#8C6A52] text-[#FFFFFF] hover:bg-[#6F513D]"
                  }`}
                >
                  {claimedCodes.includes("ELEGANCE15") ? "Applied in Cart!" : "Claim & Apply"}
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] flex flex-col justify-between space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#8C6A52] uppercase tracking-widest flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5" /> WELCOME100
                  </span>
                  <span className="text-[10px] bg-[#DCCBB8]/60 text-[#8C6A52] px-2 py-0.5 rounded font-bold">$100 OFF</span>
                </div>
                <p className="text-xs text-[#666666]">
                  Flat $100 Off on orders above $800.
                </p>
                <button
                  onClick={() => handleClaim("WELCOME100")}
                  disabled={claimedCodes.includes("WELCOME100")}
                  className={`w-full py-2.5 rounded-xl font-button-luxury font-medium text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    claimedCodes.includes("WELCOME100")
                      ? "bg-[#FFFFFF] text-[#8C6A52] border border-[#8C6A52]"
                      : "bg-[#8C6A52] text-[#FFFFFF] hover:bg-[#6F513D]"
                  }`}
                >
                  {claimedCodes.includes("WELCOME100") ? "Applied in Cart!" : "Claim & Apply"}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
