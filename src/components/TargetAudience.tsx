import React, { useState } from 'react';
import { TARGET_PERSONAS } from '../data/mockData';
import { Building2, Home, MapPin, Crown, CheckCircle2, ArrowRight } from 'lucide-react';

interface TargetAudienceProps {
  onOpenDemoModal: (role?: string) => void;
}

export const TargetAudience: React.FC<TargetAudienceProps> = ({ onOpenDemoModal }) => {
  const [selectedPersonaIndex, setSelectedPersonaIndex] = useState(0);

  const activePersona = TARGET_PERSONAS[selectedPersonaIndex];

  const getPersonaIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'MapPin': return <MapPin className="w-5 h-5" />;
      case 'Crown': return <Crown className="w-5 h-5" />;
      default: return <Building2 className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-20 bg-[#0B0D10] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <span>TAILORED SOLUTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Who We Serve
          </h2>
          <p className="mt-3 text-gray-400 text-base">
            Every property category demands a unique visual narrative. Discover how EstateMotion is built for your specific marketing workflow.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {TARGET_PERSONAS.map((persona, idx) => (
            <button
              key={persona.id}
              onClick={() => setSelectedPersonaIndex(idx)}
              className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center gap-3 ${
                selectedPersonaIndex === idx
                  ? 'bg-[#161920] border-[#D4AF37] text-white shadow-xl shadow-[#D4AF37]/10'
                  : 'bg-[#0F1115] border-white/10 text-gray-400 hover:text-white hover:bg-[#161920]/60'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  selectedPersonaIndex === idx
                    ? 'bg-[#D4AF37] text-black font-bold'
                    : 'bg-[#161920] text-gray-400'
                }`}
              >
                {getPersonaIcon(persona.iconName)}
              </div>
              <div>
                <div className="text-xs font-bold text-white leading-tight">
                  {persona.title}
                </div>
                <div className="text-[11px] text-gray-400 truncate mt-0.5">
                  {persona.role.split('&')[0]}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Active Persona Feature Showcase Card */}
        <div className="bg-[#161920] rounded-3xl border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-2xl">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-4">
                {activePersona.role}
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                {activePersona.title}
              </h3>

              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-xl bg-[#0B0D10] border border-white/5">
                  <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                    The Common Challenge
                  </span>
                  <p className="text-gray-300 text-sm">
                    {activePersona.challenge}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/20">
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block mb-1">
                    The EstateMotion Solution
                  </span>
                  <p className="text-gray-200 text-sm font-medium">
                    {activePersona.solution}
                  </p>
                </div>
              </div>

              {/* Key Benefits List */}
              <div className="space-y-2 mb-8">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                  Key Outcomes for {activePersona.title.split('&')[0]}:
                </span>
                {activePersona.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onOpenDemoModal(activePersona.title)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#D4AF37] text-black font-bold text-sm hover:bg-[#E5C158] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Get Demo for {activePersona.title.split(' ')[0]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
            <img
              src={activePersona.image}
              alt={activePersona.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#161920] via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-xs text-gray-300">
              <span className="text-[#D4AF37] font-bold block mb-0.5">EstateMotion Guarantee</span>
              All deliverables formatted for MLS, Zillow, Airbnb, Instagram Reels & YouTube Shorts.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
