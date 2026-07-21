import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Share2
} from "lucide-react";

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProductForDetail,
    setSelectedProductForDetail,
    addToCart,
    toggleWishlist,
    wishlist,
    formatPrice,
    setIsAiStylistOpen,
    showToast
  } = useStore();

  if (!selectedProductForDetail) return null;

  const product = selectedProductForDetail;
  const isWishlisted = wishlist.includes(product.id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "Standard");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Standard");
  const [quantity, setQuantity] = useState(1);
  const [is360Mode, setIs360Mode] = useState(false);
  const [frame360Index, setFrame360Index] = useState(0);

  // Reviews submission state
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);

  const handleColorChange = (colorName: string) => {
    setSelectedColor(colorName);
    const variant = product.variants.find(v => v.colorName === colorName);
    if (variant?.image) {
      const imgIdx = product.images.findIndex(img => img === variant.image);
      if (imgIdx > -1) setActiveImageIndex(imgIdx);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("Product link copied to clipboard");
    }
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    try {
      const res = await fetch(`/api/products/${product.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: "VIP Member",
          rating: newReviewRating,
          comment: newReviewText
        })
      });
      const data = await res.json();
      if (data.success && data.review) {
        product.reviews.unshift(data.review);
        setNewReviewText("");
        showToast("Thank you for your review!");
      }
    } catch {
      product.reviews.unshift({
        id: `rev_${Date.now()}`,
        userName: "VIP Member",
        rating: newReviewRating,
        comment: newReviewText,
        date: new Date().toISOString().split("T")[0],
        verifiedPurchase: true,
        likes: 1
      });
      setNewReviewText("");
      showToast("Thank you for your review!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#222222]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl shadow-xl overflow-hidden my-8 text-[#222222]">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductForDetail(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#F8F6F2] border border-[#EAE6E0] text-[#666666] hover:text-[#222222] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10 max-h-[90vh] overflow-y-auto">
          
          {/* Left Media Gallery */}
          <div className="space-y-4">
            
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F8F6F2] border border-[#EAE6E0]">
              {is360Mode && product.view360Frames?.length ? (
                <div className="w-full h-full relative flex items-center justify-center bg-[#F8F6F2]">
                  <img
                    src={product.view360Frames[frame360Index]}
                    alt="360 view"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#FFFFFF] border border-[#EAE6E0] px-4 py-2 rounded-full text-xs text-[#8C6A52] font-bold flex items-center gap-2 shadow-xs">
                    <RotateCcw className="w-4 h-4 text-[#C97C5D]" />
                    <span>360° View: Frame {frame360Index + 1}/{product.view360Frames.length}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={product.view360Frames.length - 1}
                    value={frame360Index}
                    onChange={e => setFrame360Index(Number(e.target.value))}
                    className="absolute bottom-16 w-3/4 accent-[#8C6A52] cursor-pointer"
                  />
                </div>
              ) : (
                <img
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
              )}

              {/* 360 Mode Toggle */}
              {product.view360Frames?.length && (
                <button
                  onClick={() => setIs360Mode(!is360Mode)}
                  className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-[#FFFFFF]/90 border border-[#EAE6E0] text-[#8C6A52] text-xs font-bold flex items-center gap-1.5 backdrop-blur-md shadow-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#C97C5D]" />
                  <span>{is360Mode ? "Exit 360° View" : "360° Interactive View"}</span>
                </button>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImageIndex(idx);
                    setIs360Mode(false);
                  }}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx && !is360Mode ? "border-[#8C6A52] scale-105" : "border-[#EAE6E0] opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>

          {/* Right Info Section */}
          <div className="space-y-6 flex flex-col justify-between">
            
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[#8C6A52] font-bold">
                  {product.brand}
                </span>
                <span className="text-xs text-[#666666] font-mono">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#222222] mt-1">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2 text-xs">
                <div className="flex items-center text-[#8C6A52]">
                  <Star className="w-4 h-4 fill-[#8C6A52]" />
                  <span className="ml-1 font-bold">{product.rating}</span>
                </div>
                <span className="text-[#666666]">•</span>
                <span className="text-[#666666]">{product.reviewCount} Reviews</span>
                <span className="text-[#666666]">•</span>
                <span className={`font-semibold ${product.inStock ? "text-[#5B8A72]" : "text-[#D9534F]"}`}>
                  {product.inStock ? `In Stock (${product.stockCount} left)` : "Sold Out"}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 my-4">
                <span className="text-3xl font-bold font-serif text-[#8C6A52]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-[#666666] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C97C5D]/15 text-[#C97C5D] text-xs font-bold">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>

              <p className="text-xs text-[#666666] font-normal leading-relaxed">
                {product.description}
              </p>

              {/* Color Swatches */}
              {product.colors.length > 0 && (
                <div className="mt-5 space-y-2">
                  <span className="text-xs font-bold text-[#222222] uppercase tracking-wider block">
                    Select Shade / Metal: <span className="text-[#8C6A52]">{selectedColor}</span>
                  </span>
                  <div className="flex items-center gap-3">
                    {product.colors.map(c => (
                      <button
                        key={c.name}
                        onClick={() => handleColorChange(c.name)}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                          selectedColor === c.name ? "border-[#8C6A52] scale-110" : "border-[#EAE6E0] opacity-70"
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes.length > 0 && (
                <div className="mt-5 space-y-2">
                  <span className="text-xs font-bold text-[#222222] uppercase tracking-wider block">
                    Select Size: <span className="text-[#8C6A52]">{selectedSize}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(sz => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-button-luxury ${
                          selectedSize === sz
                            ? "bg-[#8C6A52] text-[#FFFFFF] font-bold"
                            : "bg-[#F8F6F2] border border-[#EAE6E0] text-[#222222] hover:border-[#8C6A52]"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specs bullet points */}
              {product.details.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#EAE6E0] space-y-1.5 text-xs text-[#666666]">
                  <span className="font-bold text-[#8C6A52] uppercase tracking-wider block mb-2">ANUSHÉ Specifications</span>
                  {product.details.map((dt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6A52] shrink-0" />
                      <span>{dt}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Action Bar */}
            <div className="space-y-3 pt-6 border-t border-[#EAE6E0]">
              
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center bg-[#F8F6F2] border border-[#EAE6E0] rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2 text-[#666666] hover:text-[#222222] font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-[#222222]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2 text-[#666666] hover:text-[#222222] font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(product, selectedColor, selectedSize, quantity)}
                  className="flex-1 py-3.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-widest hover:bg-[#6F513D] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 rounded-full border transition-all ${
                    isWishlisted ? "bg-[#C97C5D] text-[#FFFFFF] border-[#C97C5D]" : "bg-[#F8F6F2] border-[#EAE6E0] text-[#666666] hover:text-[#8C6A52]"
                  }`}
                >
                  <Heart className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} />
                </button>

                <button
                  onClick={handleShare}
                  className="p-3.5 rounded-full bg-[#F8F6F2] border border-[#EAE6E0] text-[#666666] hover:text-[#222222] transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Ask AI Stylist Button */}
              <button
                onClick={() => {
                  setSelectedProductForDetail(null);
                  setIsAiStylistOpen(true);
                }}
                className="w-full py-2.5 rounded-full bg-[#F8F6F2] border border-[#8C6A52]/40 text-[#8C6A52] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#8C6A52] hover:text-[#FFFFFF] transition-colors font-button-luxury"
              >
                <Sparkles className="w-4 h-4 text-[#C97C5D]" />
                <span>Ask ANUSHÉ AI: What matches with {product.name}?</span>
              </button>

            </div>

          </div>

        </div>

        {/* Reviews Section at Bottom of Modal */}
        <div className="p-6 lg:p-10 border-t border-[#EAE6E0] bg-[#F8F6F2]">
          <h3 className="text-lg font-serif font-bold text-[#222222] mb-4 flex items-center gap-2">
            <span>Client Reviews ({product.reviews.length})</span>
          </h3>

          {/* New Review Form */}
          <form onSubmit={handleAddReview} className="mb-6 bg-[#FFFFFF] border border-[#EAE6E0] rounded-2xl p-4 space-y-3 shadow-xs">
            <span className="text-xs font-bold text-[#8C6A52] uppercase tracking-wider block">Write Feedback</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#666666]">Rating:</span>
              {[1, 2, 3, 4, 5].map(r => (
                <Star
                  key={r}
                  onClick={() => setNewReviewRating(r)}
                  className={`w-4 h-4 cursor-pointer ${
                    r <= newReviewRating ? "text-[#8C6A52] fill-[#8C6A52]" : "text-[#EAE6E0]"
                  }`}
                />
              ))}
            </div>
            <textarea
              placeholder="Share your experience regarding drape, luster, fit, or craftsmanship..."
              value={newReviewText}
              onChange={e => setNewReviewText(e.target.value)}
              rows={2}
              className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-xs text-[#222222] placeholder-[#666666] focus:outline-none focus:border-[#8C6A52]"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] cursor-pointer"
            >
              Post Review
            </button>
          </form>

          {/* Existing Reviews list */}
          <div className="space-y-4 max-h-60 overflow-y-auto">
            {product.reviews.map(rev => (
              <div key={rev.id} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#EAE6E0] space-y-1 text-xs shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#222222]">{rev.userName}</span>
                  <span className="text-[10px] text-[#666666]">{rev.date}</span>
                </div>
                <div className="flex items-center text-[#8C6A52]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#8C6A52]" />
                  ))}
                </div>
                <p className="text-[#666666] font-normal">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
