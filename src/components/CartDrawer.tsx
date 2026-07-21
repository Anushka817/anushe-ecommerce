import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { X, ShoppingBag, Trash2, Tag, Gift, ArrowRight, Truck } from "lucide-react";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    formatPrice,
    setIsCheckoutOpen
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [giftWrap, setGiftWrap] = useState(false);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  let discount = 0;
  if (appliedCoupon) {
    discount = appliedCoupon.discountType === "percentage"
      ? (subtotal * appliedCoupon.discountValue) / 100
      : appliedCoupon.discountValue;
  }

  const giftWrapFee = giftWrap ? 25 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = Math.max(0, Math.round(subtotal - discount + giftWrapFee + tax));

  const freeShippingThreshold = 500;
  const shippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    applyCoupon(couponInput);
    setCouponInput("");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#222222]/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFFFF] border-l border-[#EAE6E0] shadow-xl flex flex-col text-[#222222]">
          
          {/* Header */}
          <div className="p-6 border-b border-[#EAE6E0] flex items-center justify-between bg-[#F8F6F2]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#8C6A52]" />
              <h2 className="text-lg font-serif text-[#222222] font-bold">Your ANUSHÉ Cart</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-full hover:bg-[#EAE6E0] text-[#666666] hover:text-[#222222] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-[#FFFFFF] px-6 py-3 border-b border-[#EAE6E0] text-xs">
            <div className="flex items-center justify-between text-[#666666] mb-1.5 font-medium">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#8C6A52]" />
                {subtotal >= freeShippingThreshold ? (
                  <strong className="text-[#5B8A72]">Complimentary Express Shipping Unlocked!</strong>
                ) : (
                  <span>Add {formatPrice(freeShippingThreshold - subtotal)} for Free Shipping</span>
                )}
              </span>
              <span className="font-bold text-[#8C6A52]">{shippingProgress}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#F8F6F2] overflow-hidden border border-[#EAE6E0]">
              <div
                className="h-full bg-[#8C6A52] transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#666666] mx-auto" />
                <p className="text-sm text-[#666666] font-serif">Your shopping bag is currently empty.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`}
                  className="flex gap-4 p-4 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] relative group shadow-xs"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl border border-[#EAE6E0] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#8C6A52] font-bold block">
                      {item.product.brand}
                    </span>
                    <h4 className="text-xs font-serif font-bold text-[#222222] truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-[#666666]">
                      Shade: {item.selectedColor} • Size: {item.selectedSize}
                    </p>
                    
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-bold text-[#8C6A52] font-serif">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>

                      {/* Quantity Controller */}
                      <div className="flex items-center bg-[#FFFFFF] border border-[#EAE6E0] rounded-lg">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-[#666666] hover:text-[#8C6A52] font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 text-[11px] font-bold text-[#222222]">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#666666] hover:text-[#8C6A52] font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                    className="text-[#666666] hover:text-[#D9534F] p-1 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#EAE6E0] bg-[#F8F6F2] space-y-4">
              
              {/* Promo Code Input */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#DCCBB8]/40 border border-[#8C6A52]/30 text-xs">
                  <div className="flex items-center gap-2 text-[#8C6A52] font-bold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{appliedCoupon.code} (-{formatPrice(discount)})</span>
                  </div>
                  <button onClick={removeCoupon} className="text-[#666666] hover:text-[#D9534F] text-[10px] uppercase font-bold">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code (e.g. ELEGANCE15)"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    className="flex-1 bg-[#FFFFFF] border border-[#EAE6E0] rounded-xl px-3 py-2 text-xs text-[#222222] placeholder-[#666666] uppercase focus:outline-none focus:border-[#8C6A52]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase hover:bg-[#6F513D]"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Gift Wrap Toggle */}
              <label className="flex items-center justify-between text-xs text-[#222222] cursor-pointer font-medium">
                <span className="flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-[#8C6A52]" /> ANUSHÉ Gift Velvet Packaging (+$25)
                </span>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={e => setGiftWrap(e.target.checked)}
                  className="rounded border-[#EAE6E0] text-[#8C6A52]"
                />
              </label>

              {/* Cost Calculations */}
              <div className="space-y-1.5 text-xs text-[#666666] border-t border-[#EAE6E0] pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#222222] font-medium">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#8C6A52] font-bold">
                    <span>Promo Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Tax (5%)</span>
                  <span className="text-[#222222] font-medium">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#222222] border-t border-[#EAE6E0] pt-2">
                  <span>Total Amount</span>
                  <span className="text-[#8C6A52] font-serif text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full py-3.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-widest hover:bg-[#6F513D] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
