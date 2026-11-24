import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { Check, Sparkles, Clock, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlanForDemo: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlanForDemo }) => {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-[#0B0D10] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TRANSPARENT AGENCY PACKAGES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Simple, High-Value <span className="text-[#D4AF37]">Media Packages</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            No subscriptions or hidden checkout fees. Choose a package or request a custom quote tailored to your property listing.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? 'bg-[#161920] border-2 border-[#D4AF37] shadow-2xl shadow-[#D4AF37]/15 scale-102 z-10'
                  : 'bg-[#0F1115] border border-white/10 hover:border-white/20'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D4AF37] text-black font-extrabold text-xs tracking-wider uppercase shadow-lg">
                  Most Popular for Agents
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-xs leading-relaxed min-h-[36px] mb-6">
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-xs font-medium">/ per property</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0B0D10] text-[#D4AF37] text-xs font-semibold mb-6 border border-white/5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{plan.turnaround}</span>
                </div>

                {/* Features List */}
                <div className="space-y-3 border-t border-white/10 pt-6 mb-8">
                  <div className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                    Included Deliverables:
                  </div>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectPlanForDemo(plan.name)}
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  plan.popular
                    ? 'bg-[#D4AF37] hover:bg-[#E5C158] text-black shadow-lg shadow-[#D4AF37]/20'
                    : 'bg-[#161920] hover:bg-white/10 text-white border border-white/15'
                }`}
              >
                <span>{plan.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ))}
        </div>

        {/* Agency Custom / Enterprise Banner */}
        <div className="p-8 rounded-3xl bg-[#161920] border border-[#D4AF37]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Need a Multi-Property or Brokerage Volume Package?</h3>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                We partner with high-volume real estate teams, property management firms, and luxury brokerages.
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectPlanForDemo('Custom Brokerage Package')}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/15 transition-colors shrink-0 cursor-pointer"
          >
            Request Custom Brokerage Quote
          </button>
        </div>

      </div>
    </section>
  );
};
