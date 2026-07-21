import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import confetti from "canvas-confetti";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Truck,
  FileText,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Order } from "../types";

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    currentUser,
    createOrder,
    appliedCoupon,
    formatPrice,
    setIsOrderTrackerOpen,
    setActiveTrackingOrder
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [paymentMethod, setPaymentMethod] = useState<"Stripe" | "Razorpay" | "Cash on Delivery">("Stripe");
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Address Form
  const [addressForm, setAddressForm] = useState({
    fullName: currentUser?.name || "Eleanor Vance",
    street: currentUser?.addresses[0]?.street || "740 Fifth Avenue, Suite 2100",
    city: currentUser?.addresses[0]?.city || "New York",
    state: currentUser?.addresses[0]?.state || "NY",
    postalCode: currentUser?.addresses[0]?.postalCode || "400001",
    country: "India",
    phone: currentUser?.phone || "+1 (555) 234-5678",
    gstNumber: "GST-27AAAAA0000A1Z5",
    orderNotes: "Please deliver in ANUSHÉ Velvet Gift Box with signature requirement."
  });

  if (!isCheckoutOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  let discount = 0;
  if (appliedCoupon) {
    discount = appliedCoupon.discountType === "percentage"
      ? (subtotal * appliedCoupon.discountValue) / 100
      : appliedCoupon.discountValue;
  }
  const tax = Math.round(subtotal * 0.05);
  const total = Math.max(0, Math.round(subtotal - discount + tax));

  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    // Simulate Payment Gateways processing delay
    setTimeout(async () => {
      const order = await createOrder({
        shippingAddress: {
          id: `addr_${Date.now()}`,
          fullName: addressForm.fullName,
          street: addressForm.street,
          city: addressForm.city,
          state: addressForm.state,
          postalCode: addressForm.postalCode,
          country: addressForm.country,
          phone: addressForm.phone,
          isDefault: true,
          addressType: "Home"
        },
        paymentMethod,
        notes: addressForm.orderNotes
      });

      setCreatedOrder(order);
      setIsProcessing(false);
      setStep(4);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#8C6A52", "#DCCBB8", "#C97C5D", "#FFFFFF"]
        });
      } catch {
        // Fallback
      }
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#222222]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl shadow-xl overflow-hidden my-8 text-[#222222]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#EAE6E0] flex items-center justify-between bg-[#F8F6F2]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#8C6A52]" />
            <h2 className="text-lg font-serif text-[#222222] font-bold">ANUSHÉ Luxury Checkout</h2>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-1 rounded-full hover:bg-[#EAE6E0] text-[#666666] hover:text-[#222222] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Stepper Indicator */}
        <div className="bg-[#FFFFFF] px-8 py-4 border-b border-[#EAE6E0] flex items-center justify-between text-xs font-semibold">
          {[
            { num: 1, label: "Delivery Address" },
            { num: 2, label: "GST & Notes" },
            { num: 3, label: "Payment Gateway" },
            { num: 4, label: "Order Confirmed" }
          ].map(s => (
            <div key={s.num} className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  step === s.num
                    ? "bg-[#8C6A52] text-[#FFFFFF]"
                    : step > s.num
                    ? "bg-[#5B8A72] text-[#FFFFFF]"
                    : "bg-[#F8F6F2] text-[#666666] border border-[#EAE6E0]"
                }`}
              >
                {step > s.num ? "✓" : s.num}
              </div>
              <span className={step === s.num ? "text-[#8C6A52] font-bold" : "text-[#666666]"}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="p-8">
          
          {/* STEP 1: Address */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#8C6A52] uppercase tracking-wider">
                Shipping Destination
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-[#666666] block mb-1 font-medium">Full Client Name</label>
                  <input
                    type="text"
                    value={addressForm.fullName}
                    onChange={e => setAddressForm({ ...addressForm, fullName: e.target.value })}
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>
                <div>
                  <label className="text-[#666666] block mb-1 font-medium">Phone Number</label>
                  <input
                    type="text"
                    value={addressForm.phone}
                    onChange={e => setAddressForm({ ...addressForm, phone: e.target.value })}
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[#666666] block mb-1 font-medium">Street Address / Suite</label>
                  <input
                    type="text"
                    value={addressForm.street}
                    onChange={e => setAddressForm({ ...addressForm, street: e.target.value })}
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>
                <div>
                  <label className="text-[#666666] block mb-1 font-medium">City</label>
                  <input
                    type="text"
                    value={addressForm.city}
                    onChange={e => setAddressForm({ ...addressForm, city: e.target.value })}
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>
                <div>
                  <label className="text-[#666666] block mb-1 font-medium">State / Zip Code</label>
                  <input
                    type="text"
                    value={`${addressForm.state} - ${addressForm.postalCode}`}
                    onChange={e => setAddressForm({ ...addressForm, state: e.target.value })}
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] cursor-pointer flex items-center gap-2 shadow-xs transition-colors"
                >
                  <span>Continue to Shipping & GST</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: GST & Notes */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#8C6A52] uppercase tracking-wider">
                Shipping & GST Invoice Setup
              </h3>

              <div className="p-4 rounded-xl bg-[#F8F6F2] border border-[#EAE6E0] space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#8C6A52] font-bold">
                  <Truck className="w-4 h-4" />
                  <span>Insured FedEx Express Priority (2-3 Business Days)</span>
                </div>
                <p className="text-[#666666]">
                  Includes signature delivery, gift packaging, and live courier tracking.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[#666666] block mb-1 flex items-center gap-1 font-medium">
                    <FileText className="w-3.5 h-3.5 text-[#8C6A52]" /> GST Invoice Registration (Optional)
                  </label>
                  <input
                    type="text"
                    value={addressForm.gstNumber}
                    onChange={e => setAddressForm({ ...addressForm, gstNumber: e.target.value })}
                    placeholder="Enter GSTIN Number for Tax Invoice..."
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>

                <div>
                  <label className="text-[#666666] block mb-1 font-medium">Special Delivery Notes</label>
                  <textarea
                    value={addressForm.orderNotes}
                    onChange={e => setAddressForm({ ...addressForm, orderNotes: e.target.value })}
                    rows={2}
                    className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222] focus:border-[#8C6A52]"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2.5 rounded-full border border-[#EAE6E0] text-[#666666] text-xs font-button-luxury uppercase hover:text-[#222222]"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-8 py-3 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-[#8C6A52] uppercase tracking-wider">
                Select Encrypted Payment Method
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: "Stripe", label: "Stripe Card", desc: "Visa, Mastercard, Amex 256-bit SSL" },
                  { id: "Razorpay", label: "Razorpay / UPI", desc: "Netbanking, GooglePay, Apple Pay" },
                  { id: "Cash on Delivery", label: "Cash on Delivery", desc: "Pay upon delivery" }
                ].map(m => (
                  <div
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                      paymentMethod === m.id
                        ? "bg-[#DCCBB8]/40 border-[#8C6A52] text-[#222222] shadow-xs"
                        : "bg-[#F8F6F2] border-[#EAE6E0] text-[#666666] hover:border-[#8C6A52]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs uppercase tracking-wider font-button-luxury">{m.label}</span>
                      {paymentMethod === m.id && <CheckCircle2 className="w-4 h-4 text-[#8C6A52]" />}
                    </div>
                    <p className="text-[10px] text-[#666666]">{m.desc}</p>
                  </div>
                ))}
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] text-xs space-y-2">
                <div className="flex justify-between text-[#666666]">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#8C6A52] font-bold">
                    <span>VIP Promo Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#666666]">
                  <span>Estimated Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#8C6A52] border-t border-[#EAE6E0] pt-2 font-serif">
                  <span>Total Payable</span>
                  <span className="text-xl">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-full border border-[#EAE6E0] text-[#666666] text-xs font-button-luxury uppercase hover:text-[#222222]"
                >
                  Back
                </button>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="px-10 py-4 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-widest hover:bg-[#6F513D] transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                >
                  {isProcessing ? (
                    <span>Processing Order...</span>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Authorize & Pay {formatPrice(total)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success Confirmation */}
          {step === 4 && createdOrder && (
            <div className="py-8 text-center space-y-6">
              
              <div className="w-20 h-20 rounded-full bg-[#8C6A52] text-[#FFFFFF] mx-auto flex items-center justify-center shadow-lg animate-bounce">
                <Sparkles className="w-10 h-10 text-[#DCCBB8]" />
              </div>

              <div>
                <h3 className="text-2xl font-serif text-[#222222] font-bold">Order Placed Successfully!</h3>
                <p className="text-xs text-[#8C6A52] font-mono mt-1 font-bold">Order ID: {createdOrder.id}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] text-xs text-left max-w-md mx-auto space-y-3 shadow-xs">
                <div className="flex justify-between border-b border-[#EAE6E0] pb-2">
                  <span className="text-[#666666]">Total Amount Paid</span>
                  <span className="font-bold text-[#8C6A52] font-serif">{formatPrice(createdOrder.totalAmount)}</span>
                </div>
                <div className="flex justify-between border-b border-[#EAE6E0] pb-2">
                  <span className="text-[#666666]">Payment Gateway</span>
                  <span className="font-semibold text-[#222222]">{createdOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between border-b border-[#EAE6E0] pb-2">
                  <span className="text-[#666666]">Tracking Number</span>
                  <span className="font-mono text-[#8C6A52] font-bold">{createdOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Estimated Delivery</span>
                  <span className="font-semibold text-[#5B8A72]">{createdOrder.estimatedDelivery}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setActiveTrackingOrder(createdOrder);
                    setIsOrderTrackerOpen(true);
                  }}
                  className="px-8 py-3 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] cursor-pointer shadow-xs"
                >
                  Track Order Timeline
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
