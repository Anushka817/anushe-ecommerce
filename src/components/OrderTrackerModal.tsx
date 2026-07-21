import React from "react";
import { useStore } from "../context/StoreContext";
import { X, Truck, Clock, FileText } from "lucide-react";

export const OrderTrackerModal: React.FC = () => {
  const {
    activeTrackingOrder,
    isOrderTrackerOpen,
    setIsOrderTrackerOpen,
    formatPrice,
    showToast
  } = useStore();

  if (!isOrderTrackerOpen || !activeTrackingOrder) return null;

  const order = activeTrackingOrder;

  const handleDownloadInvoice = () => {
    showToast(`GST Invoice #${order.gstInvoiceNumber || "INV-2026-8821"} downloaded`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#222222]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl shadow-xl overflow-hidden my-8 text-[#222222]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#EAE6E0] flex items-center justify-between bg-[#F8F6F2]">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#8C6A52]" />
            <h2 className="text-lg font-serif text-[#222222] font-bold">Live Order Tracking</h2>
          </div>
          <button
            onClick={() => setIsOrderTrackerOpen(false)}
            className="p-1 rounded-full hover:bg-[#EAE6E0] text-[#666666] hover:text-[#222222] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          
          {/* Summary Box */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F8F6F2] p-5 rounded-2xl border border-[#EAE6E0] text-xs shadow-xs">
            <div>
              <span className="text-[#666666] block uppercase font-mono text-[10px]">Order ID</span>
              <span className="font-bold text-[#8C6A52] text-sm">{order.id}</span>
            </div>
            <div>
              <span className="text-[#666666] block uppercase font-mono text-[10px]">FedEx Air Tracking</span>
              <span className="font-mono text-[#8C6A52] font-bold">{order.trackingNumber}</span>
            </div>
            <div>
              <span className="text-[#666666] block uppercase font-mono text-[10px]">Est. Delivery</span>
              <span className="font-bold text-[#5B8A72] text-sm">{order.estimatedDelivery}</span>
            </div>
          </div>

          {/* Timeline UI */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6A52] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C97C5D]" /> Live Courier Timeline
            </h3>

            <div className="relative pl-6 border-l-2 border-[#EAE6E0] space-y-6">
              {order.timeline.map((step, idx) => (
                <div key={idx} className="relative group">
                  <div
                    className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 transition-all ${
                      step.done
                        ? "bg-[#8C6A52] border-[#8C6A52]"
                        : "bg-[#FFFFFF] border-[#EAE6E0]"
                    }`}
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold uppercase tracking-wider ${step.done ? "text-[#8C6A52]" : "text-[#666666]"}`}>
                        {step.status}
                      </span>
                      <span className="text-[10px] text-[#666666] font-mono">{step.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#666666] font-normal mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Items Summary */}
          <div className="space-y-3 pt-4 border-t border-[#EAE6E0]">
            <h4 className="text-xs font-bold uppercase text-[#666666] tracking-wider">Order Items</h4>
            <div className="space-y-2">
              {order.items.map((it, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#F8F6F2] border border-[#EAE6E0] text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <img src={it.productImage} alt={it.productName} className="w-10 h-10 object-cover rounded-lg border border-[#EAE6E0]" />
                    <div>
                      <p className="font-bold text-[#222222]">{it.productName}</p>
                      <p className="text-[10px] text-[#666666]">Qty: {it.quantity} • {it.selectedColor} / {it.selectedSize}</p>
                    </div>
                  </div>
                  <span className="font-bold text-[#8C6A52] font-serif">{formatPrice(it.price * it.quantity)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#EAE6E0] flex justify-between items-center">
            <button
              onClick={handleDownloadInvoice}
              className="px-5 py-2.5 rounded-full bg-[#FFFFFF] border border-[#8C6A52] text-[#8C6A52] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#8C6A52] hover:text-[#FFFFFF] transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <FileText className="w-4 h-4" /> Download GST Invoice
            </button>

            <button
              onClick={() => setIsOrderTrackerOpen(false)}
              className="px-6 py-2.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] transition-colors cursor-pointer shadow-xs"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
