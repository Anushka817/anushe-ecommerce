import React from "react";
import { useStore } from "../context/StoreContext";
import { Diamond, Crown, ArrowRight } from "lucide-react";

export const JewelryShowcase: React.FC = () => {
  const { products, setSelectedProductForDetail, formatPrice } = useStore();

  const jewelryItems = products.filter(
    p => p.category === "Luxury Jewelry" || p.category === "Necklace" || p.category === "Rings" || p.category === "Bracelets" || p.category === "Watches"
  ).slice(0, 3);

  return (
    <section className="py-24 bg-[#FFFFFF] text-[#222222] relative border-y border-[#EAE6E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DCCBB8]/40 border border-[#8C6A52]/30 text-[#8C6A52] text-xs font-bold uppercase tracking-[0.2em]">
            <Crown className="w-4 h-4 text-[#8C6A52]" />
            <span>High Fine Jewels & Horology</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]">
            The ANUSHÉ Jewelry Vault
          </h2>
          <p className="text-[#666666] text-sm font-normal leading-relaxed">
            Every gem in our vault is certified by international gemological authorities, hand-set in solid 18K Gold or Platinum with certified diamonds.
          </p>
        </div>

        {/* Featured Showcase Trio */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {jewelryItems.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedProductForDetail(item)}
              className="group relative bg-[#F8F6F2] rounded-2xl border border-[#EAE6E0] p-6 flex flex-col justify-between hover:border-[#8C6A52] transition-all cursor-pointer shadow-xs hover:shadow-md"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-6 bg-[#FFFFFF]">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-[#FFFFFF] border border-[#EAE6E0] px-3 py-1 rounded-full text-[10px] text-[#8C6A52] font-bold uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <Diamond className="w-3 h-3 text-[#C97C5D]" />
                  <span>18K Gold Certified</span>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] tracking-widest uppercase text-[#8C6A52] font-bold block">
                  {item.brand}
                </span>
                <h3 className="text-xl font-serif text-[#222222] font-bold group-hover:text-[#8C6A52] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-[#666666] line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#EAE6E0] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#666666] block uppercase font-mono">Boutique Price</span>
                  <span className="text-2xl font-serif text-[#8C6A52] font-bold">
                    {formatPrice(item.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-[#8C6A52] group-hover:translate-x-1 transition-transform">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
