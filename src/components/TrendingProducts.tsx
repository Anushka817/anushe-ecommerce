import React from "react";
import { useStore } from "../context/StoreContext";
import {
  Heart,
  ShoppingBag,
  Star,
  Eye,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowUpDown
} from "lucide-react";

export const TrendingProducts: React.FC = () => {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    addToCart,
    wishlist,
    toggleWishlist,
    setSelectedProductForDetail,
    formatPrice,
    toggleCompare,
    comparedProducts,
    filterState,
    setFilterState,
    setIsCartOpen
  } = useStore();

  const categories = [
    "All",
    "Luxury Jewelry",
    "Women's Fashion",
    "Ethnic Wear",
    "Men's Fashion",
    "Handbags",
    "Beauty"
  ];

  const filteredProducts = products.filter(p => {
    if (selectedCategory !== "All" && p.category !== selectedCategory && p.subCategory !== selectedCategory) {
      return false;
    }
    if (filterState.inStockOnly && (!p.inStock || p.stockCount <= 0)) {
      return false;
    }
    return p.price >= filterState.minPrice && p.price <= filterState.maxPrice;
  }).sort((a, b) => {
    if (filterState.sortBy === "price-low") return a.price - b.price;
    if (filterState.sortBy === "price-high") return b.price - a.price;
    if (filterState.sortBy === "rating") return b.rating - a.rating;
    return b.rating - a.rating;
  });

  return (
    <section className="py-20 bg-[#F8F6F2] text-[#222222] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#8C6A52] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C97C5D]" />
              <span>Haute Selection</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]">
              Trending & Best Sellers
            </h2>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#EAE6E0] rounded-full px-4 py-2 text-xs text-[#222222] shadow-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#8C6A52]" />
              <span>Sort:</span>
              <select
                value={filterState.sortBy}
                onChange={e => setFilterState(prev => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-transparent text-[#8C6A52] font-semibold focus:outline-none cursor-pointer"
              >
                <option value="popular" className="bg-[#FFFFFF] text-[#222222]">Most Popular</option>
                <option value="price-low" className="bg-[#FFFFFF] text-[#222222]">Price: Low to High</option>
                <option value="price-high" className="bg-[#FFFFFF] text-[#222222]">Price: High to Low</option>
                <option value="rating" className="bg-[#FFFFFF] text-[#222222]">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium whitespace-nowrap transition-all cursor-pointer font-button-luxury ${
                selectedCategory === cat
                  ? "bg-[#8C6A52] text-[#FFFFFF] font-bold shadow-xs"
                  : "bg-[#FFFFFF] border border-[#EAE6E0] text-[#666666] hover:text-[#8C6A52]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => {
            const isWishlisted = wishlist.includes(product.id);
            const isCompared = comparedProducts.some(p => p.id === product.id);

            return (
              <div
                key={product.id}
                className="group relative bg-[#FFFFFF] rounded-2xl border border-[#EAE6E0] overflow-hidden hover:border-[#8C6A52] transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md"
              >
                {/* Product Image Area */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F8F6F2]">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {product.isNewArrival && (
                      <span className="px-2.5 py-1 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-bold text-[9px] uppercase tracking-wider">
                        New
                      </span>
                    )}
                    {product.discountPercentage > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-[#C97C5D] text-[#FFFFFF] font-bold text-[9px] uppercase tracking-wider">
                        -{product.discountPercentage}%
                      </span>
                    )}
                  </div>

                  {/* Top Right Action Overlay */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`p-2 rounded-full backdrop-blur-md border transition-all ${
                        isWishlisted
                          ? "bg-[#C97C5D] text-[#FFFFFF] border-[#C97C5D]"
                          : "bg-[#FFFFFF]/80 text-[#666666] border-[#EAE6E0] hover:text-[#8C6A52]"
                      }`}
                    >
                      <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
                    </button>

                    <button
                      onClick={() => toggleCompare(product)}
                      title="Compare Item"
                      className={`p-2 rounded-full backdrop-blur-md border transition-all ${
                        isCompared
                          ? "bg-[#8C6A52] text-[#FFFFFF] border-[#8C6A52]"
                          : "bg-[#FFFFFF]/80 text-[#666666] border-[#EAE6E0] hover:text-[#8C6A52]"
                      }`}
                    >
                      <Layers className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Bottom Hover Action Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setSelectedProductForDetail(product)}
                      className="px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#8C6A52]/40 text-[#8C6A52] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#8C6A52] hover:text-[#FFFFFF] transition-colors shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" /> Quick View
                    </button>
                    {product.view360Frames && (
                      <button
                        onClick={() => setSelectedProductForDetail(product)}
                        className="p-2 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-bold text-xs hover:bg-[#6F513D]"
                        title="360° View"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-[#8C6A52] font-semibold block">
                      {product.brand}
                    </span>
                    <h3
                      onClick={() => setSelectedProductForDetail(product)}
                      className="text-sm font-serif font-bold text-[#222222] hover:text-[#8C6A52] cursor-pointer transition-colors line-clamp-1 mt-1"
                    >
                      {product.name}
                    </h3>
                  </div>

                  {/* Available Colors & Sizes */}
                  <div className="flex items-center justify-between text-[10px] text-[#666666]">
                    <div className="flex items-center gap-1">
                      {product.colors.slice(0, 3).map((c, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 rounded-full border border-gray-300 inline-block"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                      {product.colors.length > 3 && <span>+{product.colors.length - 3}</span>}
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-tighter">
                      {product.sizes.slice(0, 3).join(", ")}
                      {product.sizes.length > 3 && "..."}
                    </div>
                  </div>

                  {/* Rating & Reviews */}
                  <div className="flex items-center gap-1 text-xs text-[#8C6A52]">
                    <Star className="w-3.5 h-3.5 fill-[#8C6A52]" />
                    <span className="font-bold">{product.rating}</span>
                    <span className="text-[#666666] text-[10px]">({product.reviewCount})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#EAE6E0]">
                    <div>
                      <span className="text-base font-bold text-[#8C6A52]">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-[#666666] line-through ml-2">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <span className="text-[10px] text-[#C97C5D] font-bold">
                      {product.discountPercentage}% OFF
                    </span>
                  </div>

                  {/* Action Buttons: Add to Cart & Buy Now */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => addToCart(product)}
                      className="py-2 px-2 rounded-xl bg-[#F8F6F2] border border-[#8C6A52]/30 text-[#8C6A52] text-[11px] font-bold hover:bg-[#8C6A52] hover:text-[#FFFFFF] transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Cart</span>
                    </button>
                    <button
                      onClick={() => {
                        addToCart(product);
                        setIsCartOpen(true);
                      }}
                      className="py-2 px-2 rounded-xl bg-[#8C6A52] text-[#FFFFFF] text-[11px] font-bold hover:bg-[#6F513D] transition-all flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
