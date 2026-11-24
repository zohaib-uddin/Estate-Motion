import React from 'react';
import { Film, ArrowRight, Sparkles, Video, Play } from 'lucide-react';

interface ServicesHeroProps {
  onRequestDemo: () => void;
  onViewPortfolio: () => void;
}

export const ServicesHero: React.FC<ServicesHeroProps> = ({ onRequestDemo, onViewPortfolio }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#0B0D10] text-white overflow-hidden border-b border-white/10">
      {/* Background Hero Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
          alt="EstateMotion Services Hero Visual"
          className="w-full h-full object-cover opacity-25 scale-105 transform transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-transparent to-[#0B0D10]" />
      </div>

      {/* Ambient Lighting Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest shadow-xl shadow-[#D4AF37]/5 animate-pulse">
          <Film className="w-3.5 h-3.5" />
          <span>ESTATEMOTION SERVICES</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-serif max-w-5xl mx-auto">
          Visual Content That Makes{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFF8E7] via-[#D4AF37] to-[#B89225] block mt-2">
            Properties Stand Out.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
          From cinematic walkthroughs to AI-powered property visuals, EstateMotion creates modern content designed to present homes, land, rentals and investment properties with a stronger visual impact.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={onRequestDemo}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-bold hover:brightness-110 transition-all duration-300 shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 text-base cursor-pointer transform active:scale-95"
          >
            <Sparkles className="w-5 h-5 fill-black" />
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={onViewPortfolio}
            className="px-8 py-4 rounded-full bg-[#161920]/90 hover:bg-[#20242f] border border-white/15 text-white font-semibold transition-all duration-300 backdrop-blur-md flex items-center gap-2 text-base cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span>View Portfolio</span>
          </button>
        </div>

        {/* Sub-text tags */}
        <div className="pt-8 border-t border-white/10 max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-medium text-gray-400">
          <span className="px-3 py-1 rounded-md bg-[#161920]/80 border border-white/5">Homes</span>
          <span className="text-[#D4AF37]">•</span>
          <span className="px-3 py-1 rounded-md bg-[#161920]/80 border border-white/5">Land</span>
          <span className="text-[#D4AF37]">•</span>
          <span className="px-3 py-1 rounded-md bg-[#161920]/80 border border-white/5">Airbnb</span>
          <span className="text-[#D4AF37]">•</span>
          <span className="px-3 py-1 rounded-md bg-[#161920]/80 border border-white/5">Rentals</span>
          <span className="text-[#D4AF37]">•</span>
          <span className="px-3 py-1 rounded-md bg-[#161920]/80 border border-white/5">Luxury Properties</span>
          <span className="text-[#D4AF37]">•</span>
          <span className="px-3 py-1 rounded-md bg-[#161920]/80 border border-white/5">Investment Properties</span>
        </div>

      </div>
    </section>
  );
};
