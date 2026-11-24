import React from 'react';
import { ArrowRight, Play, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';

interface HeroProps {
  onOpenDemoModal: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal, onExploreWork }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="EstateMotion Luxury Property Visuals"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-out"
        />
        {/* Layered Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/80 to-[#0B0D10]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-transparent to-[#0B0D10]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0B0D10]/40 to-[#0B0D10]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
        
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920]/90 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-md shadow-xl animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>REAL ESTATE VISUAL MEDIA</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-5xl mx-auto mb-6">
          Make Your Property <br className="hidden sm:inline" />
          <span className="font-serif-editorial italic font-normal text-[#D4AF37] border-b border-[#D4AF37]/30 pb-1">
            Impossible
          </span>{' '}
          to Ignore.
        </h1>

        {/* Supporting Copy */}
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          EstateMotion creates 4K cinematic walkthroughs, AI-powered property visuals, virtual staging, and high-impact marketing content tailored for real estate agents, homeowners, and short-term rental hosts.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={onOpenDemoModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#B89225] text-black font-bold text-base hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreWork}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920]/90 hover:bg-[#1F232D] text-white font-medium text-base border border-white/15 hover:border-[#D4AF37]/40 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span>Explore Our Work</span>
          </button>
        </div>

        {/* Trust Credibility Line */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161920]/80 border border-white/10 text-gray-400 text-xs sm:text-sm font-medium backdrop-blur-md mb-12">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
          <span>Built for Agents • Owners • Airbnb Hosts • Property Professionals</span>
        </div>

        {/* Highlight Stats / Core Pillars Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          {[
            { title: '4K Walkthroughs', desc: 'Cinematic video synthesis' },
            { title: '24–48h Delivery', desc: 'Fast turnaround time' },
            { title: 'AI Virtual Staging', desc: 'Generative interior fill' },
            { title: 'Full Usage Rights', desc: 'MLS & social media ready' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#161920]/70 border border-white/5 backdrop-blur-md hover:border-[#D4AF37]/30 transition-colors"
            >
              <div className="flex items-center gap-1.5 text-[#D4AF37] text-xs font-semibold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{item.title}</span>
              </div>
              <p className="text-gray-400 text-xs">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
