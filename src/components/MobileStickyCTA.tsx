import React, { useState } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

interface MobileStickyCTAProps {
  onOpenDemoModal: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ onOpenDemoModal }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 py-2.5 bg-[#0B0D10]/95 border-t border-white/15 backdrop-blur-md flex items-center justify-between gap-2">
      <button
        type="button"
        onClick={onOpenDemoModal}
        className="flex-1 py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Get Property Demo ($200)</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="p-2 rounded-xl bg-[#13161C] border border-white/10 text-[#9CA3AF] hover:text-white cursor-pointer"
        aria-label="Dismiss quick action bar"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
