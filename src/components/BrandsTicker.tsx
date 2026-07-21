import React from "react";
import { MOCK_BRANDS } from "../data/mockData";
import { Crown } from "lucide-react";

export const BrandsTicker: React.FC = () => {
  return (
    <section className="py-12 bg-[#FFFFFF] text-[#666666] border-b border-[#EAE6E0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#8C6A52] font-bold">
          As Featured in Vogue, Harper's Bazaar & Elle Haute Couture
        </p>
      </div>

      <div className="flex items-center space-x-12 animate-marquee whitespace-nowrap justify-center">
        {MOCK_BRANDS.map((brand, idx) => (
          <div key={idx} className="flex items-center gap-3 text-sm font-serif tracking-[0.2em] text-[#222222] uppercase font-bold">
            <Crown className="w-3.5 h-3.5 text-[#8C6A52]" />
            <span>{brand}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
