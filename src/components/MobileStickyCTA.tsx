import React, { useState } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

interface MobileStickyCTAProps {
  onOpenDemoModal: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ onOpenDemoModal }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#0B0D10]/95 border-t border-[#D4AF37]/30 backdrop-blur-md shadow-2xl flex items-center justify-between gap-2 pb-safe">
      <button
        onClick={onOpenDemoModal}
        className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 active:scale-98 transition-all"
      >
        <Sparkles className="w-3.5 h-3.5 fill-black" />
        <span>Get a Property Demo</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={() => setDismissed(true)}
        className="p-2.5 rounded-xl bg-[#161920] border border-white/10 text-gray-400 hover:text-white"
        aria-label="Dismiss sticky CTA"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
