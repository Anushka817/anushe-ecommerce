import React from "react";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "./ProductCard";
import { MOCK_CATEGORIES } from "../data/mockData";
import { Sparkles, Star, Quote, ArrowRight } from "lucide-react";

// 2. Categories Section
export const CategoriesSection: React.FC = () => {
  const { setSelectedCategory, setActiveTab } = useStore();

  return (
    <section className="py-16 bg-[#FFFFFF] text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#8C6A52] font-bold">Curated Collections</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222]">Shop By Category</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {MOCK_CATEGORIES.map(cat => (
            <div
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                setActiveTab("shop");
              }}
              className="group cursor-pointer flex flex-col items-center text-center p-3 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] hover:border-[#8C6A52] hover:bg-[#FFFFFF] transition-all shadow-xs"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-[#FFFFFF] shadow-sm group-hover:scale-105 transition-transform">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xs font-serif font-bold text-[#222222] group-hover:text-[#8C6A52] transition-colors">
                {cat.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Generic Row for Product Sections
interface ProductRowProps {
  title: string;
  subtitle?: string;
  categoryFilter?: (p: any) => boolean;
  limit?: number;
}

export const ProductRowSection: React.FC<ProductRowProps> = ({ title, subtitle, categoryFilter, limit = 4 }) => {
  const { products, setActiveTab, setSelectedCategory } = useStore();

  const displayProducts = categoryFilter
    ? products.filter(categoryFilter).slice(0, limit)
    : products.slice(0, limit);

  return (
    <section className="py-14 bg-[#F8F6F2] border-t border-[#EAE6E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            {subtitle && <span className="text-xs uppercase tracking-[0.25em] text-[#8C6A52] font-bold block mb-1">{subtitle}</span>}
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#222222]">{title}</h2>
          </div>
          <button
            onClick={() => setActiveTab("shop")}
            className="text-xs font-bold uppercase tracking-wider text-[#8C6A52] hover:text-[#6F513D] flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

      </div>
    </section>
  );
};

// Customer Reviews Section
export const CustomerReviewsSection: React.FC = () => {
  const reviews = [
    {
      name: "Radhika Merchant",
      role: "Verified Buyer",
      comment: "The quality of the mulberry silk gown and hand-cut Kundan necklace was beyond magnificent. Truly feels like wearing royalty.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Siddharth Malhotra",
      role: "Verified Buyer",
      comment: "Ordered an Italian linen casual shirt & leather oxfords. The fit, finish, and packaging were immaculate. My go-to platform now.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Priya Roy",
      role: "Verified Buyer",
      comment: "Super fast white-glove delivery in Mumbai. The organza saree is lightweight, ethereal, and exactly as pictured.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <section className="py-16 bg-[#FFFFFF] border-t border-[#EAE6E0] text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#8C6A52] font-bold">Client Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222]">Customer Reviews</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] space-y-4 flex flex-col justify-between shadow-xs">
              <Quote className="w-8 h-8 text-[#8C6A52]/30" />
              <p className="text-xs sm:text-sm text-[#444444] italic leading-relaxed">
                "{rev.comment}"
              </p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-[#EAE6E0]">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-xs font-bold text-[#222222]">{rev.name}</h4>
                  <p className="text-[10px] text-[#8C6A52] font-semibold">{rev.role}</p>
                </div>
                <div className="ml-auto flex items-center gap-0.5 text-[#8C6A52]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
