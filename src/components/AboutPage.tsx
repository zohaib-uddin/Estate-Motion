import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Building2, 
  Video, 
  Cpu, 
  CheckCircle2, 
  Compass, 
  Layers, 
  ShieldCheck, 
  Target, 
  Eye
} from 'lucide-react';
import { NavTab } from '../types';

interface AboutPageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const valueCards = [
    {
      title: 'Property First',
      description: 'Every project begins with understanding the property, its layout, key features, and target audience before camera or AI synthesis begins.',
      icon: Building2
    },
    {
      title: 'Visual Storytelling',
      description: 'We focus on how a property feels, not just how it looks—creating emotional connection and buyer desire through cinematic rhythm.',
      icon: Eye
    },
    {
      title: 'AI-Assisted Creativity',
      description: 'Modern AI tools expand creative possibilities, enabling virtual staging, atmospheric dusk lighting, and motion synthesis.',
      icon: Cpu
    },
    {
      title: 'Flexible Services',
      description: 'Choose individual services or build custom content packages tailored precisely to your listing requirements.',
      icon: Layers
    },
    {
      title: 'Multi-Format Content',
      description: 'Receive visual assets formatted for MLS listings, widescreen property websites, and 9:16 vertical social reels.',
      icon: Video
    },
    {
      title: 'Clear Communication',
      description: 'Project scope, deliverables, turnaround times, and pricing are discussed and confirmed directly before production begins.',
      icon: ShieldCheck
    }
  ];

  const aiPrinciples = [
    'Do not misrepresent actual structural or property conditions.',
    'Clearly label conceptual or future development renderings.',
    'Disclose virtually staged interiors to maintain buyer trust.',
    'Keep AI-enhanced content identifiable where industry guidelines apply.',
    'Rely on verified property details when spatial accuracy matters.'
  ];

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-10 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>About EstateMotion</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight">
          We Help Properties Make a <span className="text-[#D4AF37]">Stronger First Impression.</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          EstateMotion combines real estate storytelling, modern visual production and AI-assisted creative workflows to help property professionals present their listings in a more compelling way.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('services')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-base shadow-xl shadow-[#D4AF37]/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => onOpenDemoModal()}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-base hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <span>Get a Property Demo</span>
          </button>
        </div>
      </section>

      {/* CINEMATIC HERO IMAGE BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative h-80 sm:h-96">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="EstateMotion Property Visual Studio"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent flex items-end p-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">Visual Excellence</span>
              <p className="text-xl sm:text-2xl font-bold text-white">Cinematic Property Presentation for the Modern Real Estate Market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND STORY SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">The Shift to Visual Discovery</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">Why EstateMotion Exists</h2>
            
            <p className="text-gray-300 leading-relaxed text-base">
              The real estate market has shifted permanently toward digital discovery. Homebuyers, vacation renters, land investors, and luxury buyers browse properties across listing portals, social feeds, and digital presentations long before taking a physical tour.
            </p>

            <p className="text-gray-300 leading-relaxed text-base">
              Standard static photography often fails to capture room flow, acreage scale, interior warmth, or architectural presence. EstateMotion was created to bridge this gap—combining motion storytelling, atmospheric lighting enhancements, and AI spatial synthesis to turn standard listing assets into engaging video walkthroughs and high-impact visual media.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="bg-[#12151C] p-4 rounded-xl border border-white/5">
                <span className="text-2xl font-bold text-[#D4AF37] block">90%+</span>
                <span className="text-xs text-gray-400">Buyers search online first</span>
              </div>
              <div className="bg-[#12151C] p-4 rounded-xl border border-white/5">
                <span className="text-2xl font-bold text-[#D4AF37] block">3x</span>
                <span className="text-xs text-gray-400">Higher engagement on video listings</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="Real Estate Visual Studio Production"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-xs text-gray-300">
                  <span className="text-[#D4AF37] font-semibold block">Craft & Precision</span>
                  Every frame is hand-refined for optimal lighting, spatial flow, and emotional impact.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-[#12151C] rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-2">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">Our Mission</span>
            <h3 className="text-2xl font-bold text-white">Capture Attention & Communicate Value</h3>
            <p className="text-gray-300 text-base leading-relaxed font-light">
              Our mission is to help property professionals present their spaces, land and projects through modern visual storytelling that captures attention and communicates value clearly.
            </p>
          </div>

          <div className="bg-[#12151C] rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-2">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">Our Vision</span>
            <h3 className="text-2xl font-bold text-white">The Trusted Creative Partner</h3>
            <p className="text-gray-300 text-base leading-relaxed font-light">
              To become a trusted creative partner for property professionals who want modern, cinematic and AI-assisted visual content for today's digital real estate market.
            </p>
          </div>

        </div>
      </section>

      {/* 4. WHAT MAKES ESTATEMOTION DIFFERENT (6 VALUE CARDS) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block mb-2">Core Values</span>
          <h2 className="text-3xl font-bold text-white">What Makes EstateMotion Different</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {valueCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-[#12151C] p-8 rounded-2xl border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-300 space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#161920] border border-white/10 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{card.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed font-light">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. AI + CREATIVE QUALITY SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="bg-gradient-to-r from-[#141720] via-[#191D28] to-[#141720] rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 shadow-2xl">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-2">Ethics & Quality Standard</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Technology Is the Tool. <span className="text-[#D4AF37]">The Property Is the Story.</span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              While AI unlocks incredible efficiencies in virtual staging, motion interpolation, and sky enhancements, we maintain strict visual integrity and transparency standards across every deliverable:
            </p>

            <div className="space-y-4">
              {aiPrinciples.map((principle, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-[#0B0D10]/60 p-4 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-200 font-medium">{principle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-20">
        <div className="bg-[#12151C] rounded-3xl p-10 sm:p-16 border border-white/10 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-white">Ready to Elevate Your Listing Visuals?</h2>
            <p className="text-gray-300 text-base font-light">
              Request a property demo or speak with our visual media team about your upcoming property launch.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onOpenDemoModal()}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-bold text-sm shadow-xl hover:scale-105 transition-all"
              >
                Get a Property Demo
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors"
              >
                Contact EstateMotion
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
