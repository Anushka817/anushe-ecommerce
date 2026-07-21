import React from "react";
import { useStore } from "../context/StoreContext";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    products,
    addToCart,
    formatPrice
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#222222]/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={() => setIsWishlistOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFFFF] border-l border-[#EAE6E0] shadow-xl flex flex-col text-[#222222]">
          
          <div className="p-6 border-b border-[#EAE6E0] flex items-center justify-between bg-[#F8F6F2]">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#C97C5D] fill-[#C97C5D]" />
              <h2 className="text-lg font-serif text-[#222222] font-bold">Saved Wishlist ({wishlistedProducts.length})</h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1 rounded-full hover:bg-[#EAE6E0] text-[#666666] hover:text-[#222222] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <Heart className="w-12 h-12 text-[#666666] mx-auto" />
                <p className="text-sm text-[#666666] font-serif">Your Wishlist is empty.</p>
              </div>
            ) : (
              wishlistedProducts.map(product => (
                <div
                  key={product.id}
                  className="flex gap-4 p-4 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] relative shadow-xs"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl border border-[#EAE6E0] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#8C6A52] font-bold block">
                      {product.brand}
                    </span>
                    <h4 className="text-xs font-serif font-bold text-[#222222] truncate">
                      {product.name}
                    </h4>
                    <span className="text-xs font-bold text-[#8C6A52] font-serif block">
                      {formatPrice(product.price)}
                    </span>

                    <button
                      onClick={() => {
                        addToCart(product);
                        toggleWishlist(product.id);
                      }}
                      className="mt-2 px-3.5 py-1.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-[10px] uppercase tracking-wider flex items-center gap-1 hover:bg-[#6F513D] cursor-pointer shadow-xs transition-colors"
                    >
                      <ShoppingBag className="w-3 h-3" /> Move to Cart
                    </button>
                  </div>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="text-[#666666] hover:text-[#D9534F] p-1 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
