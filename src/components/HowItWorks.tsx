import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';
import { Upload, Sliders, Wand2, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface HowItWorksProps {
  onRequestDemo: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Upload':
        return <Upload className="w-6 h-6" />;
      case 'Sliders':
        return <Sliders className="w-6 h-6" />;
      case 'Wand2':
        return <Wand2 className="w-6 h-6" />;
      default:
        return <CheckCircle2 className="w-6 h-6" />;
    }
  };

  return (
    <section id="how-it-works" className="py-24 bg-slate-950 text-white relative border-t border-slate-800">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Streamlined Workflow</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            How EstateMotion Works
          </h2>
          <p className="text-slate-400 text-lg">
            From raw photos or property details to cinema-grade video walkthroughs and staged visuals in 4 simple steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div
              key={step.stepNumber}
              className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group relative"
            >
              {/* Connector line for desktop */}
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-4 w-8 h-[2px] bg-gradient-to-r from-slate-800 to-amber-500/30 z-20" />
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                    {getIcon(step.iconName)}
                  </div>
                  <span className="font-serif text-3xl font-bold text-slate-700 group-hover:text-amber-400/40 transition-colors">
                    {step.stepNumber}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-white font-serif">
                    {step.title}
                  </h3>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between text-xs text-amber-300 font-semibold">
                <span>{step.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 hidden sm:block">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-serif">
                Ready to transform your property listing?
              </h4>
              <p className="text-sm text-slate-400 mt-0.5">
                Share your property address or photos to receive a tailored demo walkthrough preview.
              </p>
            </div>
          </div>

          <button
            onClick={onRequestDemo}
            className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition shadow-lg shadow-amber-500/20 flex items-center gap-2 whitespace-nowrap cursor-pointer text-sm"
          >
            <span>Talk About Your Property</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
