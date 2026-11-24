import React from 'react';
import { WHY_CHOOSE_BENEFITS } from '../data/mockData';
import { Eye, Share2, Cpu, Sparkles, ShieldCheck, Award, ArrowRight } from 'lucide-react';

interface WhyUsSectionProps {
  onRequestDemo: () => void;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ onRequestDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return <Eye className="w-6 h-6" />;
      case 'Share2':
        return <Share2 className="w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      default:
        return <Award className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-24 bg-slate-900 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Proven Impact</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Why Property Professionals Choose Better Visuals
          </h2>
          <p className="text-slate-400 text-lg">
            High-converting property media isn’t just an expense—it’s an investment that accelerates property sales and establishes market leadership.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {WHY_CHOOSE_BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all duration-300 space-y-4 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
                    {getIcon(benefit.iconName)}
                  </div>
                  {benefit.highlightStat && (
                    <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-bold">
                      {benefit.highlightStat}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white font-serif">
                  {benefit.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="text-center">
          <button
            onClick={onRequestDemo}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition shadow-xl shadow-amber-500/20 cursor-pointer text-base"
          >
            <span>Request Demo for Your Property</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
