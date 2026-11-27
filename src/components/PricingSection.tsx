import React from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { Check, Clock, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlanForDemo: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlanForDemo }) => {
  return (
    <section id="pricing" className="py-20 bg-[#0B0D10] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Per-Property Pricing
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Transparent Pricing <span className="text-[#D4AF37]">Per Property</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            No subscriptions or hidden fees. Start with a $200 Walkthrough or choose a complete property suite.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative ${
                plan.popular
                  ? 'bg-[#13161C] border border-[#D4AF37]'
                  : 'bg-[#13161C] border border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  {plan.popular && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                      Most Popular
                    </span>
                  )}
                </div>

                <p className="text-gray-400 text-xs leading-relaxed mb-6">
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-white tabular-nums tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-xs font-medium">/ property</span>
                </div>

                <div className="flex items-center gap-1.5 text-[#D4AF37] text-xs font-medium mb-6">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{plan.turnaround}</span>
                </div>

                <ul className="space-y-3 border-t border-white/10 pt-5 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                      <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlanForDemo(`${plan.name} (${plan.price}/property)`)}
                className={`w-full py-3.5 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  plan.popular
                    ? 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10]'
                    : 'bg-[#0B0D10] hover:bg-white/10 text-white border border-white/15'
                }`}
              >
                <span>{plan.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Multi-Property Callout */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#13161C] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white">
              Managing Multiple Properties or a Brokerage Team?
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">
              Request custom volume rates for multi-listing brokerages, builders, and Airbnb portfolios.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectPlanForDemo('Custom Multi-Property Quote')}
            className="w-full md:w-auto px-5 py-3 rounded-lg bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-white text-xs font-semibold border border-white/15 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            Request Multi-Property Quote
          </button>
        </div>
      </div>
    </section>
  );
};
