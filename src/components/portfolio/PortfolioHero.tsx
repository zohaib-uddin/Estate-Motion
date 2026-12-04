import React from 'react';
import { Sparkles, ArrowRight, Layers } from 'lucide-react';

interface PortfolioHeroProps {
  onRequestDemo: () => void;
  onViewServices: () => void;
}

export const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  onRequestDemo,
  onViewServices,
}) => {
  return (
    <div className="relative pt-20 pb-10 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24 flex items-center justify-center bg-[#0B0D10]/68 overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/80 via-[#0B0D10]/55 to-[#0B0D10]/70" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3.5 sm:space-y-7">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37]" />
          <span>EstateMotion Portfolio</span>
        </div>

        <h1 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
          See What We Create for <span className="text-[#D4AF37]">Your Property.</span>
        </h1>

        <p className="text-[#9CA3AF] text-xs sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
          Explore 4K walkthroughs, AI virtual staging, aerial land boundary tours, and 3D property layouts—every project opens in our expandable cinema player.
        </p>

        <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={onRequestDemo}
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onViewServices}
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#13161C] text-white font-semibold text-xs sm:text-sm hover:border-[#D4AF37] border border-white/15 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#D4AF37]" />
            <span>View Services</span>
          </button>
        </div>
      </div>
    </div>
  );
};
