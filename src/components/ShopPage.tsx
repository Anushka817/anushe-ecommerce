import React from "react";
import { useStore } from "../context/StoreContext";
import { TrendingProducts } from "./TrendingProducts";

export const ShopPage: React.FC = () => {
  const { searchQuery, setSearchQuery, filterState, setFilterState } = useStore();

  return (
    <div className="py-12 bg-[#F8F6F2] text-[#222222] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FFFFFF] border border-[#EAE6E0] text-center space-y-3 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#8C6A52]">
            The Complete Fashion Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#222222] font-bold">
            Haute Couture & Fine Jewelry Boutique
          </h1>
          <p className="text-[#666666] text-xs sm:text-sm font-normal max-w-xl mx-auto">
            Explore certified solid gold jewels, mulberry silk gowns, banarasi handlooms, and Italian leather accessories.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#EAE6E0] flex flex-wrap items-center justify-between gap-4 text-xs shadow-xs">
          
          {/* Search query tag */}
          {searchQuery && (
            <div className="flex items-center gap-2 bg-[#DCCBB8]/50 text-[#8C6A52] px-3.5 py-1.5 rounded-full font-bold">
              <span>Search: "{searchQuery}"</span>
              <button onClick={() => setSearchQuery("")} className="hover:text-[#222222]">✕</button>
            </div>
          )}

          {/* Price Range */}
          <div className="flex items-center gap-3">
            <span className="text-[#666666] font-medium">Max Price: ₹{filterState.maxPrice.toLocaleString("en-IN")}</span>
            <input
              type="range"
              min="199"
              max="5000"
              step="100"
              value={filterState.maxPrice}
              onChange={e => setFilterState({ ...filterState, maxPrice: Number(e.target.value) })}
              className="accent-[#8C6A52] cursor-pointer"
            />
          </div>

          {/* In Stock toggle */}
          <label className="flex items-center gap-2 cursor-pointer text-[#222222] font-medium">
            <input
              type="checkbox"
              checked={filterState.inStockOnly}
              onChange={e => setFilterState({ ...filterState, inStockOnly: e.target.checked })}
              className="rounded border-[#EAE6E0] text-[#8C6A52]"
            />
            <span>In Stock Only</span>
          </label>

        </div>

        {/* Products Grid Section */}
        <TrendingProducts />

      </div>
    </div>
  );
};
