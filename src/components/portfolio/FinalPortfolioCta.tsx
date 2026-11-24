import React from 'react';
import { Sparkles, ArrowRight, Layers } from 'lucide-react';

interface FinalPortfolioCtaProps {
  onRequestDemo: () => void;
  onViewServices: () => void;
}

export const FinalPortfolioCta: React.FC<FinalPortfolioCtaProps> = ({
  onRequestDemo,
  onViewServices,
}) => {
  return (
    <section className="relative py-28 bg-[#0B0D10] overflow-hidden border-t border-white/10">
      
      {/* Background Cinematic Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="EstateMotion Property Media Background"
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/80 to-black/70" />
      </div>

      {/* Gold Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#D4AF37]/15 blur-[120px] pointer-events-none rounded-full" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider shadow-xl">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>YOUR PROPERTY IN THE SPOTLIGHT</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-extrabold text-white font-serif tracking-tight leading-tight">
          Your Property Could Be Next.
        </h2>

        <p className="text-gray-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
          Send us your property details and let's create a visual presentation designed around it.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onRequestDemo}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-base hover:brightness-110 transition shadow-2xl shadow-[#D4AF37]/25 flex items-center justify-center gap-3 cursor-pointer group"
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

      </div>
    </section>
  );
};
