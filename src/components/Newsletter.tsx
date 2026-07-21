import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { Mail, Sparkles, Gift } from "lucide-react";

export const Newsletter: React.FC = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showToast("Welcome to the ANUSHÉ VIP Club! $100 Voucher Code sent.");
  };

  return (
    <section className="py-20 bg-[#F8F6F2] text-[#222222] relative border-b border-[#EAE6E0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        <div className="w-12 h-12 rounded-2xl bg-[#DCCBB8]/50 border border-[#8C6A52]/30 mx-auto flex items-center justify-center text-[#8C6A52] shadow-xs">
          <Gift className="w-6 h-6" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]">
          Join ANUSHÉ VIP Private Society
        </h2>

        <p className="text-[#666666] text-sm font-normal max-w-lg mx-auto">
          Subscribe to receive private invitations to trunk shows, early access to rare diamond drops, and a <strong className="text-[#8C6A52] font-bold">$100 Welcome Voucher</strong>.
        </p>

        {subscribed ? (
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#8C6A52]/40 text-[#222222] max-w-md mx-auto space-y-2 shadow-xs">
            <Sparkles className="w-6 h-6 text-[#C97C5D] mx-auto animate-bounce" />
            <p className="font-serif text-lg font-bold text-[#8C6A52]">Welcome to ANUSHÉ VIP</p>
            <p className="text-xs text-[#666666]">Your $100 Gift Voucher Code: <strong className="text-[#8C6A52] font-mono text-sm">WELCOME100</strong></p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <div className="relative w-full">
              <input
                type="email"
                placeholder="Enter your private email..."
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-[#FFFFFF] border border-[#EAE6E0] rounded-full py-3.5 pl-11 pr-4 text-xs text-[#222222] placeholder-[#666666] focus:outline-none focus:border-[#8C6A52] shadow-xs"
              />
              <Mail className="w-4 h-4 text-[#8C6A52] absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-widest hover:bg-[#6F513D] transition-colors shrink-0 cursor-pointer shadow-xs"
            >
              Subscribe
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
