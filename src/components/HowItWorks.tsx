import React from 'react';
import { motion } from 'motion/react';
import { HOW_IT_WORKS_STEPS, WHY_CHOOSE_BENEFITS } from '../data/mockData';
import { Upload, Sliders, Wand2, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { MobilePeekCarousel } from './MobilePeekCarousel';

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
    <section id="how-it-works" className="py-10 sm:py-20 lg:py-24 bg-[#0B0D10]/78 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3"
        >
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Streamlined Workflow
          </span>
          <h2
            className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            From Raw Assets to <span className="text-[#D4AF37]">Market-Ready Video</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base lg:text-lg">
            Four clear steps with 12 to 15 hour turnaround and transparent per-property rates.
          </p>
        </motion.div>

        {/* 4 Steps Grid — Vertically stacked on mobile as requested */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#13161C]/95 border border-white/10 hover:border-[#D4AF37]/40 rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-colors flex flex-col justify-between group"
            >
              <div className="space-y-2.5 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center">
                    {getIcon(step.iconName)}
                  </div>
                  <span className="font-mono text-lg sm:text-2xl font-bold text-white/25 group-hover:text-[#D4AF37]/70 transition-colors tabular-nums">
                    {step.stepNumber}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-[#D4AF37] uppercase tracking-wider block mb-0.5 sm:mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-sm sm:text-lg font-bold text-white">{step.title}</h3>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{step.description}</p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-white/10 mt-3.5 sm:mt-6 flex items-center justify-between text-[11px] sm:text-xs text-[#D4AF37] font-semibold">
                <span>{step.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3 Why Us Proof Strip Cards — Horizontal peeking row on mobile starting at Multi-Channel Formats (index 1) */}
        <MobilePeekCarousel
          initialIndex={1}
          desktopGridClassName="grid-cols-1 md:grid-cols-3 gap-6"
          itemLabel="Swipe or tap arrows"
        >
          {WHY_CHOOSE_BENEFITS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-white/10 flex flex-col justify-between space-y-2"
            >
              <span className="text-[11px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider tabular-nums">
                {item.highlightStat}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white">{item.title}</h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </MobilePeekCarousel>

        {/* Bottom CTA Box — Positioned cleanly below with gap */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 sm:mt-4 p-4 sm:p-8 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/30 text-[#D4AF37] shrink-0 hidden sm:block">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-sm sm:text-lg font-bold text-white">
                Ready to showcase your next listing?
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                Share your listing link or property photos to receive a tailored walkthrough demo starting at $200.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestDemo}
            className="w-full md:w-auto px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold transition flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer text-xs sm:text-sm shrink-0"
          >
            <span>Get a Property Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
