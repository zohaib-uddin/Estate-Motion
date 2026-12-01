import React from 'react';
import { Crown, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

interface LuxuryPortfolioSectionProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const LuxuryPortfolioSection: React.FC<LuxuryPortfolioSectionProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-24 bg-[#0B0D10]/74 border-t border-white/10 relative overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#D4AF37_0%,transparent_40%)] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-extrabold uppercase tracking-widest shadow-xl">
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>LUXURY COLLECTION</span>
          </div>
          <h2 className="text-3xl sm:text-6xl font-extrabold text-white font-serif tracking-tight">
            LUXURY, PRESENTED CINEMATICALLY.
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            High-value estates demand Hollywood-grade storytelling, sunset drone passes, and color-graded architectural detail captures that evoke emotional prestige.
          </p>
        </div>

        {/* Full-width Luxury Showcase Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-black min-h-[450px] sm:min-h-[550px] shadow-2xl flex items-end p-8 sm:p-12 group">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="EstateMotion Luxury Presentation"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          {/* Badge */}
          <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-lg bg-black/85 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold tracking-wider uppercase backdrop-blur-md flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>DEMO SHOWCASE • LUXURY ESTATE</span>
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest">BESPOKE MEDIA EXPERIENCE</span>
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white font-serif leading-tight">
              Bellevue Modern Architectural Sanctuary
            </h3>
            <p className="text-gray-200 text-sm sm:text-base">
              A 7,500 sq ft modern glass residence showcased with slow-motion interior reveals, golden hour pool reflections, and custom orchestral scoring.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onRequestDemo('Cinematic Property Feature Films')}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-sm hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/25 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Request Luxury Media Pitch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
