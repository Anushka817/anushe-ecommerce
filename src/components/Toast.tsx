import React from "react";
import { useStore } from "../context/StoreContext";
import { Sparkles } from "lucide-react";

export const Toast: React.FC = () => {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-neutral-900/95 border border-amber-500/30 text-amber-100 shadow-2xl backdrop-blur-md animate-bounce-short">
      <div className="p-1.5 rounded-full bg-amber-500/20 text-amber-400">
        <Sparkles className="w-4 h-4" />
      </div>
      <span className="text-sm font-medium tracking-wide">{toastMessage}</span>
    </div>
  );
};
