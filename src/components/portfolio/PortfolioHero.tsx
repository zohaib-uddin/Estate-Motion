import React from 'react';
import { Sparkles, ArrowRight, Play, Film, Award, Layers } from 'lucide-react';

interface PortfolioHeroProps {
  onRequestDemo: () => void;
  onViewServices: () => void;
}

export const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  onRequestDemo,
  onViewServices,
}) => {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center bg-[#0B0D10] overflow-hidden border-b border-white/10">
      
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
          alt="EstateMotion Luxury Portfolio Background"
          className="w-full h-full object-cover opacity-25 scale-105 animate-pulse-subtle"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/80 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0B0D10_100%)]" />
      </div>

      {/* Decorative Gold Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#D4AF37]/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 space-y-8">
        
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-widest shadow-xl shadow-[#D4AF37]/5">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>ESTATEMOTION PORTFOLIO</span>
        </div>

        {/* H1 Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight font-serif leading-[1.1]">
          See What We Can Create <br className="hidden sm:inline" />
          for Your <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#B89225] bg-clip-text text-transparent">Property.</span>
        </h1>

        {/* Supporting Copy */}
        <p className="text-gray-300 text-base sm:text-xl max-w-3xl mx-auto font-normal leading-relaxed">
          Explore cinematic property videos, AI-powered visuals, virtual staging, land presentations and creative real estate content created to showcase properties from their strongest angles.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onRequestDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-base hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/25 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>Get a Property Demo</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onViewServices}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] text-gray-200 font-bold text-base hover:text-white hover:bg-white/10 border border-white/15 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Layers className="w-5 h-5 text-[#D4AF37]" />
            <span>View Services</span>
          </button>
        </div>

        {/* Small Label Pill Footer */}
        <div className="pt-6 border-t border-white/10 max-w-2xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#161920]/80 border border-white/10 text-gray-400 text-xs sm:text-sm font-semibold tracking-wider">
            <span className="text-[#D4AF37]">Homes</span> • <span className="text-white">Luxury</span> • <span className="text-gray-300">Airbnb</span> • <span className="text-gray-400">Land</span> • <span className="text-[#D4AF37]">AI</span> • <span className="text-white">3D</span> • <span className="text-gray-300">Social</span>
          </div>
        </div>

      </div>
    </div>
  );
};
