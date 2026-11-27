import React from 'react';
import { Film, ArrowRight, Sparkles, Play } from 'lucide-react';
import { LOCAL_ASSETS } from '../data/assets';

interface ServicesHeroProps {
  onRequestDemo: () => void;
  onViewPortfolio: () => void;
}

export const ServicesHero: React.FC<ServicesHeroProps> = ({ onRequestDemo, onViewPortfolio }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#0B0D10] text-white overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 z-0">
        <img
          src={LOCAL_ASSETS.luxuryVillaTwilight}
          alt="EstateMotion Property Visualization Services"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-7">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
          <Film className="w-3.5 h-3.5" />
          <span>EstateMotion Services</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Visual Content That Makes{' '}
          <span className="text-[#D4AF37]">Properties Stand Out.</span>
        </h1>

        <p className="text-[#9CA3AF] text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
          From 4K property walkthroughs starting at $200/property to virtual staging, 3D floor plans, and aerial land tours—crafted in 24 to 48 hours.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onRequestDemo}
            className="px-7 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold transition-colors flex items-center gap-2 text-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onViewPortfolio}
            className="px-7 py-3.5 rounded-xl bg-[#13161C] hover:border-[#D4AF37] border border-white/15 text-white font-semibold transition-colors flex items-center gap-2 text-sm cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#D4AF37]" />
            <span>View Portfolio</span>
          </button>
        </div>
      </div>
    </section>
  );
};
