import React from "react";
import { Product } from "../types";
import { useStore } from "../context/StoreContext";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    setSelectedProductForDetail,
    formatPrice,
    setIsCartOpen
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative bg-[#FFFFFF] rounded-2xl border border-[#EAE6E0] overflow-hidden hover:border-[#8C6A52] transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md">
      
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

        {/* Wishlist Heart */}
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
              isWishlisted
                ? "bg-[#C97C5D] text-[#FFFFFF] border-[#C97C5D]"
                : "bg-[#FFFFFF]/80 text-[#666666] border-[#EAE6E0] hover:text-[#8C6A52]"
            }`}
            title="Wishlist"
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => setSelectedProductForDetail(product)}
            className="px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#8C6A52]/40 text-[#8C6A52] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#8C6A52] hover:text-[#FFFFFF] transition-colors shadow-xs cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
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

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-[#8C6A52]">
          <Star className="w-3.5 h-3.5 fill-[#8C6A52]" />
          <span className="font-bold">{product.rating}</span>
          <span className="text-[#666666] text-[10px]">({product.reviewCount})</span>
        </div>

        {/* Prices */}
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
};
