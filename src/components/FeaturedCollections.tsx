import React from "react";
import { useStore } from "../context/StoreContext";
import { MOCK_CATEGORIES } from "../data/mockData";
import { Sparkles, ArrowUpRight } from "lucide-react";

export const FeaturedCollections: React.FC = () => {
  const { setActiveTab, setSelectedCategory } = useStore();

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setActiveTab("shop");
  };

  return (
    <section className="py-20 bg-[#F8F6F2] text-[#222222] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#8C6A52] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#C97C5D]" />
            <span>Curated Haute Collections</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]">
            Explore ANUSHÉ Categories
          </h2>
          <p className="text-[#666666] text-sm font-normal">
            Discover hand-finished high jewelry, silk evening gowns, Italian leather goods, and imperial Banarasi drapes.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_CATEGORIES.slice(0, 6).map((cat, idx) => (
            <div
              key={idx}
              onClick={() => handleCategoryClick(cat.name)}
              className="group relative h-96 rounded-2xl overflow-hidden border border-[#EAE6E0] bg-[#FFFFFF] cursor-pointer shadow-xs hover:shadow-md transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/80 via-[#222222]/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2 text-[#FFFFFF]">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#DCCBB8] font-bold block">
                  {cat.tag}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif text-[#FFFFFF] font-bold group-hover:text-[#DCCBB8] transition-colors">
                    {cat.name}
                  </h3>
                  <div className="w-9 h-9 rounded-full bg-[#FFFFFF]/90 border border-[#EAE6E0] flex items-center justify-center text-[#8C6A52] group-hover:bg-[#8C6A52] group-hover:text-[#FFFFFF] transition-all shadow-xs">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
