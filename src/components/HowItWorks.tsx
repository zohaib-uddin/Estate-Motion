import React from 'react';
import { HOW_IT_WORKS_STEPS, WHY_CHOOSE_BENEFITS } from '../data/mockData';
import { Upload, Sliders, Wand2, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface HowItWorksProps {
  onRequestDemo: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Upload':
        return <Upload className="w-5 h-5" />;
      case 'Sliders':
        return <Sliders className="w-5 h-5" />;
      case 'Wand2':
        return <Wand2 className="w-5 h-5" />;
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-[#0B0D10] text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Streamlined Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            From Raw Assets to <span className="text-[#D4AF37]">Market-Ready Video</span>
          </h2>
          <p className="text-[#9CA3AF] text-base sm:text-lg">
            Four clear steps with 24–48 hour turnaround and transparent per-property rates.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-[#13161C] border border-white/10 hover:border-[#D4AF37]/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center">
                    {getIcon(step.iconName)}
                  </div>
                  <span className="font-mono text-2xl font-bold text-white/25 group-hover:text-[#D4AF37]/60 transition-colors tabular-nums">
                    {step.stepNumber}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-[#D4AF37] uppercase tracking-wider block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                </div>

                <p className="text-[#9CA3AF] text-sm leading-relaxed">{step.description}</p>
              </div>

              <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs text-[#D4AF37] font-semibold">
                <span>{step.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Concise Why Us Proof Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_CHOOSE_BENEFITS.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#13161C] border border-white/10 flex flex-col justify-between space-y-2"
            >
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider tabular-nums">
                {item.highlightStat}
              </span>
              <h4 className="text-base font-bold text-white">{item.title}</h4>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#13161C] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/30 text-[#D4AF37] shrink-0 hidden sm:block">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">
                Ready to elevate your next listing?
              </h4>
              <p className="text-sm text-[#9CA3AF] mt-0.5">
                Share your listing link or property photos to receive a tailored walkthrough demo starting at $200.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestDemo}
            className="px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer text-sm shrink-0"
          >
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
