import React from "react";
import { useStore } from "../context/StoreContext";
import { ShieldCheck, Truck, RotateCcw, Lock } from "lucide-react";

export const Footer: React.FC = () => {
  const { setActiveTab, setSelectedCategory } = useStore();

  return (
    <footer className="bg-[#FFFFFF] text-[#666666] text-xs border-t border-[#EAE6E0] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Service Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-[#EAE6E0] text-[#222222]">
          <div className="flex items-center gap-3">
            <Truck className="w-6 h-6 text-[#8C6A52] shrink-0" />
            <div>
              <p className="font-bold text-[#222222]">White-Glove Delivery</p>
              <p className="text-[11px] text-[#666666]">Insured express courier worldwide</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#8C6A52] shrink-0" />
            <div>
              <p className="font-bold text-[#222222]">100% Certified Gold & Gems</p>
              <p className="text-[11px] text-[#666666]">Hallmarked with authenticity certificate</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RotateCcw className="w-6 h-6 text-[#8C6A52] shrink-0" />
            <div>
              <p className="font-bold text-[#222222]">30-Day White Glove Returns</p>
              <p className="text-[11px] text-[#666666]">Hassle-free complimentary pickup</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-[#8C6A52] shrink-0" />
            <div>
              <p className="font-bold text-[#222222]">Encrypted Transactions</p>
              <p className="text-[11px] text-[#666666]">256-bit SSL secure checkout</p>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <h4 className="text-[#222222] font-bold uppercase tracking-wider text-xs">About Us</h4>
            <p className="text-[#666666] text-xs font-normal leading-relaxed max-w-sm">
              A luxury fashion & lifestyle destination inspired by modern elegance, minimalism, and timeless craftsmanship.
            </p>
          </div>

          {/* Boutiques */}
          <div className="space-y-3">
            <h4 className="text-[#222222] font-bold uppercase tracking-wider text-xs">Categories</h4>
            <ul className="space-y-2 text-[#666666]">
              <li>
                <button onClick={() => { setSelectedCategory("Luxury Jewelry"); setActiveTab("shop"); }} className="hover:text-[#8C6A52]">
                  Fine Jewels
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("Women's Fashion"); setActiveTab("shop"); }} className="hover:text-[#8C6A52]">
                  Couture Gowns
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("Ethnic Wear"); setActiveTab("shop"); }} className="hover:text-[#8C6A52]">
                  Banarasi Sarees
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory("Men's Fashion"); setActiveTab("shop"); }} className="hover:text-[#8C6A52]">
                  Men's Wear
                </button>
              </li>
            </ul>
          </div>

          {/* Client Services */}
          <div className="space-y-3">
            <h4 className="text-[#222222] font-bold uppercase tracking-wider text-xs">Client Care</h4>
            <ul className="space-y-2 text-[#666666]">
              <li><button onClick={() => setActiveTab("dashboard")} className="hover:text-[#8C6A52]">Order Tracking</button></li>
              <li><button onClick={() => setActiveTab("dashboard")} className="hover:text-[#8C6A52]">White Glove Returns</button></li>
              <li><button onClick={() => setActiveTab("dashboard")} className="hover:text-[#8C6A52]">Authenticity Guarantee</button></li>
              <li><button onClick={() => setActiveTab("dashboard")} className="hover:text-[#8C6A52]">Private Appointments</button></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-3">
            <h4 className="text-[#222222] font-bold uppercase tracking-wider text-xs">Support</h4>
            <p className="text-[#666666] text-xs">Email: support@shopping.com</p>
            <p className="text-[#666666] text-xs">Phone: +91 1800 123 4567</p>
            <p className="text-[#666666] text-xs">Mon - Sat: 10:00 AM - 7:00 PM IST</p>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#EAE6E0] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#666666]">
          <p>Developed with ❤️ by Anushka Tomar</p>
          <p>© 2026 ANUSHÉ</p>
        </div>

      </div>
    </footer>
  );
};
