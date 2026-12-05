import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Building2,
  Video,
  Cpu,
  CheckCircle2,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { NavTab } from '../types';
import { LOCAL_ASSETS } from '../data/assets';
import { SEOHead } from './SEOHead';

interface AboutPageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const valueCards = [
    {
      title: 'Property First',
      description: 'Every video highlights layout flow, natural light, and architectural proportions accurately.',
      icon: Building2,
    },
    {
      title: 'Visual Storytelling',
      description: 'Smooth camera trajectories and balanced dusk grading convey how a home feels.',
      icon: Eye,
    },
    {
      title: 'AI + Human Direction',
      description: 'Neural spatial synthesis refined frame-by-frame by senior real estate editors.',
      icon: Cpu,
    },
    {
      title: 'Multi-Format Output',
      description: 'Deliverables sized for 16:9 MLS/Zillow players and 9:16 social feeds.',
      icon: Video,
    },
  ];

  const aiPrinciples = [
    'Never misrepresent structural walls, room sizes, or surrounding lots.',
    'Clearly label virtually staged interiors and proposed architectural concepts.',
    'Deliver unbranded MLS-compliant video exports alongside agent-branded cuts.',
  ];

  return (
    <div className="pt-20 pb-14 sm:pt-24 sm:pb-20 bg-[#0B0D10]/78 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="About EstateMotion | Real Estate Media & AI Visualization Studio"
        description="Learn how EstateMotion combines AI spatial synthesis and human creative direction to craft 4K property walkthroughs starting at $200/property."
        canonicalUrl="https://estatemotion.com/about"
      />

      {/* 1. HERO */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-4 sm:pt-10 pb-8 sm:pb-12 text-center space-y-3.5 sm:space-y-6">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>About EstateMotion</span>
        </div>

        <h1 className="text-2xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          Stronger First Impressions for <span className="text-[#D4AF37]">Every Property.</span>
        </h1>

        <p className="text-xs sm:text-lg lg:text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
          EstateMotion pairs real estate storytelling with modern AI motion workflows to turn standard listing photos and footage into 4K walkthroughs starting at $200 per property.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenDemoModal()}
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-xs sm:text-sm hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            Get a Property Demo
          </button>
        </div>
      </section>

      {/* 2. STUDIO STORY & STATS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-6 sm:my-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 items-center bg-[#13161C] p-4 sm:p-10 rounded-xl sm:rounded-3xl border border-white/10">
          <div className="lg:col-span-6 space-y-3 sm:space-y-5">
            <span className="text-[#D4AF37] text-[11px] sm:text-xs font-bold uppercase tracking-widest block">
              Built for Modern Discovery
            </span>
            <h2 className="text-xl sm:text-4xl font-bold text-white">Why EstateMotion Exists</h2>
            <p className="text-[#9CA3AF] leading-relaxed text-xs sm:text-base">
              Buyers and renters evaluate listings on screens before ever booking a showing. Static photos rarely show spatial flow, pool ambiance, or acreage scale. EstateMotion bridges that gap in 12 to 15 hours without costly multi-day production crews.
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
              <div className="bg-[#0B0D10] p-3 sm:p-4 rounded-xl border border-white/10">
                <span className="text-lg sm:text-2xl font-bold text-[#D4AF37] block tabular-nums">$200</span>
                <span className="text-[10px] sm:text-xs text-[#9CA3AF]">Starting walkthrough per property</span>
              </div>
              <div className="bg-[#0B0D10] p-3 sm:p-4 rounded-xl border border-white/10">
                <span className="text-lg sm:text-2xl font-bold text-[#D4AF37] block tabular-nums">12–15h</span>
                <span className="text-[10px] sm:text-xs text-[#9CA3AF]">Guaranteed turnaround</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 aspect-video bg-[#0B0D10]">
              <img
                src={LOCAL_ASSETS.modernLivingStaged}
                alt="EstateMotion Virtual Staging Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-8 sm:my-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {valueCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-[#13161C] p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/10 space-y-2 sm:space-y-3"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-white">{card.title}</h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">{card.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. VISUAL INTEGRITY STANDARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-8 sm:my-16">
        <div className="bg-[#13161C] rounded-xl sm:rounded-3xl p-4 sm:p-10 border border-[#D4AF37]/30 space-y-4 sm:space-y-6">
          <div className="flex items-center gap-2 text-[#D4AF37] text-[11px] sm:text-xs font-bold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Transparency Standard</span>
          </div>
          <h2 className="text-lg sm:text-3xl font-bold text-white">
            Accurate Property Representation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            {aiPrinciples.map((principle, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 sm:gap-3 bg-[#0B0D10] p-3 sm:p-4 rounded-xl border border-white/10"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-[#F3F4F6]">{principle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
