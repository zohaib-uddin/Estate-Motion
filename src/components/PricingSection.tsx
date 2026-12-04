import React from 'react';
import { motion } from 'motion/react';
import { PRICING_PLANS } from '../data/mockData';
import { Check, Clock, ArrowRight } from 'lucide-react';
import { MobilePeekCarousel } from './MobilePeekCarousel';

interface PricingSectionProps {
  onSelectPlanForDemo: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlanForDemo }) => {
  return (
    <section id="pricing" className="py-10 sm:py-20 bg-[#0B0D10]/80 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-6 sm:mb-12 space-y-2 sm:space-y-3"
        >
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Per-Property Pricing
          </span>
          <h2
            className="text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Transparent Pricing <span className="text-[#D4AF37]">Per Property</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base">
            No subscriptions or hidden fees. Start with a $200 Walkthrough or choose a complete property suite.
          </p>
        </motion.div>

        {/* Mobile horizontal peeking carousel centered on Cinematic Showcase ($350); Desktop 3-column grid */}
        <MobilePeekCarousel
          initialIndex={1}
          desktopGridClassName="grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          itemLabel="Swipe or tap arrows to compare packages"
        >
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className={`rounded-xl sm:rounded-2xl p-4 sm:p-8 flex flex-col justify-between relative ${
                plan.popular
                  ? 'bg-[#13161C]/98 border border-[#D4AF37]'
                  : 'bg-[#13161C]/95 border border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                  <h3 className="text-base sm:text-xl font-bold text-white">{plan.name}</h3>
                  {plan.popular && (
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] shrink-0">
                      Most Popular
                    </span>
                  )}
                </div>

                <p className="text-gray-300 text-[11px] sm:text-xs leading-relaxed mb-3.5 sm:mb-6">
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline gap-2 mb-1.5 sm:mb-2">
                  <span className="text-2xl sm:text-4xl font-bold text-white tabular-nums tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-[11px] sm:text-xs font-medium">/ property</span>
                </div>

                <div className="flex items-center gap-1.5 text-[#D4AF37] text-[11px] sm:text-xs font-medium mb-3.5 sm:mb-6">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{plan.turnaround}</span>
                </div>

                <ul className="space-y-2 sm:space-y-3 border-t border-white/10 pt-3.5 sm:pt-5 mb-4 sm:mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] sm:text-sm text-gray-300">
                      <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlanForDemo(`${plan.name} (${plan.price}/property)`)}
                className={`w-full py-2.5 sm:py-3.5 rounded-lg font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  plan.popular
                    ? 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10]'
                    : 'bg-[#0B0D10] hover:bg-white/10 text-white border border-white/15'
                }`}
              >
                <span>{plan.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </MobilePeekCarousel>

        {/* Multi-Property Callout below with clean spacing */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-10 p-4 sm:p-8 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6"
        >
          <div>
            <h3 className="text-sm sm:text-lg font-bold text-white">
              Managing Multiple Properties or a Brokerage Team?
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm mt-1">
              Request custom volume rates for multi-listing brokerages, builders, and Airbnb portfolios.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectPlanForDemo('Custom Multi-Property Quote')}
            className="w-full md:w-auto px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-white text-xs font-semibold border border-white/15 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            Request Multi-Property Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
};
