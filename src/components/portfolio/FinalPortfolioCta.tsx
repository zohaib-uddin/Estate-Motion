import React from 'react';
import { Sparkles, ArrowRight, Layers } from 'lucide-react';
import { LOCAL_ASSETS } from '../../data/assets';

interface FinalPortfolioCtaProps {
  onRequestDemo: () => void;
  onViewServices: () => void;
}

export const FinalPortfolioCta: React.FC<FinalPortfolioCtaProps> = ({
  onRequestDemo,
  onViewServices,
}) => {
  return (
    <section className="relative py-20 bg-[#0B0D10] overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 z-0">
        <img
          src={LOCAL_ASSETS.coastalAirbnbPool}
          alt="EstateMotion Property Media Showcase"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Your Property Next</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Ready to Showcase Your Listing?
        </h2>

        <p className="text-[#9CA3AF] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Packages start at $200 per property with 24–48 hour delivery and full commercial rights.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onRequestDemo}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onViewServices}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#13161C] text-white font-semibold text-sm hover:border-[#D4AF37] border border-white/15 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#D4AF37]" />
            <span>View Services</span>
          </button>
        </div>
      </div>
    </section>
  );
};
