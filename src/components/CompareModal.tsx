import React from "react";
import { useStore } from "../context/StoreContext";
import { X, Layers, ShoppingBag, Trash2 } from "lucide-react";

export const CompareModal: React.FC = () => {
  const { isCompareOpen, setIsCompareOpen, comparedProducts, toggleCompare, addToCart, formatPrice } = useStore();

  if (!isCompareOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#222222]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl p-8 text-[#222222] space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#EAE6E0] pb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#8C6A52]" />
            <h3 className="text-lg font-serif font-bold text-[#222222]">Compare ANUSHÉ Items ({comparedProducts.length}/3)</h3>
          </div>
          <button onClick={() => setIsCompareOpen(false)} className="p-1 text-[#666666] hover:text-[#222222]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {comparedProducts.length === 0 ? (
          <p className="text-xs text-[#666666] py-12 text-center font-serif">No products added for comparison yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comparedProducts.map(p => (
              <div key={p.id} className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] space-y-3 relative shadow-xs">
                <button
                  onClick={() => toggleCompare(p)}
                  className="absolute top-2 right-2 p-1 text-[#666666] hover:text-[#D9534F] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover rounded-xl border border-[#EAE6E0]" />
                <span className="text-[9px] uppercase text-[#8C6A52] font-bold block">{p.brand}</span>
                <h4 className="text-xs font-serif font-bold text-[#222222]">{p.name}</h4>
                <p className="text-sm font-bold text-[#8C6A52] font-serif">{formatPrice(p.price)}</p>

                <div className="space-y-1.5 text-[10px] text-[#666666] border-t border-[#EAE6E0] pt-2">
                  <p><strong className="text-[#222222]">Category:</strong> {p.category}</p>
                  <p><strong className="text-[#222222]">SKU:</strong> {p.sku}</p>
                  <p><strong className="text-[#222222]">Rating:</strong> ★ {p.rating} ({p.reviewCount})</p>
                  <p><strong className="text-[#222222]">Metal/Fabric:</strong> {p.colors.map(c=>c.name).join(", ")}</p>
                </div>

                <button
                  onClick={() => addToCart(p)}
                  className="w-full py-2.5 rounded-xl bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase flex items-center justify-center gap-1 cursor-pointer hover:bg-[#6F513D] shadow-xs transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
