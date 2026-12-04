import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles, ArrowRight } from 'lucide-react';

interface ServicesFaqProps {
  onRequestDemo: () => void;
}

const SERVICES_FAQS = [
  {
    q: 'Can I combine multiple services into a single property package?',
    a: 'Yes! Most clients combine services—such as pairing an AI Property Walkthrough with Virtual Staging for vacant rooms and 9:16 Social Media Reels. We tailor every package to your specific marketing goals and property type.'
  },
  {
    q: 'Can EstateMotion work with my existing property photos and drone footage?',
    a: 'Absolutely. Our AI video synthesis, virtual twilight, and virtual staging engines can transform existing high-resolution photographer photos into fluid 4K video walkthroughs and staged listing imagery without requiring a new on-site photo shoot.'
  },
  {
    q: 'Why isn’t there a direct online purchase or checkout on the website?',
    a: 'EstateMotion provides custom, cinema-grade visual media solutions tailored to each property’s unique layout, acreage, and square footage. By discussing your property details first, we ensure you receive the exact deliverable formats, branding overlays, and timeline required for your listing.'
  },
  {
    q: 'How accurate are the AI Property Videos and AI Property Images?',
    a: 'Our AI visual synthesis systems maintain structural fidelity to accurately represent your property layout, dimensions, and architectural features while enhancing lighting, sky aesthetics, and motion flow for maximum marketing appeal.'
  },
  {
    q: 'What is the standard turnaround time for deliverables?',
    a: 'Our standard turnaround for most media assets—including AI Property Walkthroughs, Virtual Staging, and Social Reels—is 24 to 48 hours from receiving your property imagery and project specifications.'
  },
  {
    q: 'How do I request a demo or get a custom quote for my property?',
    a: 'Simply click "Get a Property Demo" anywhere on the site, fill out your property address, type, and desired visual services, and our media team will send you a tailored preview demo and custom quote promptly.'
  }
];

export const ServicesFaq: React.FC<ServicesFaqProps> = ({ onRequestDemo }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-10 sm:py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-2 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>SERVICES FAQ</span>
          </div>
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-300 text-xs sm:text-base lg:text-lg">
            Have questions about EstateMotion property media services, turnaround times, or custom packages?
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-2 sm:space-y-4">
          {SERVICES_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#161920] rounded-xl sm:rounded-2xl border border-white/10 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-3.5 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-xs sm:text-lg font-semibold sm:font-bold text-white font-serif leading-snug">
                    {faq.q}
                  </span>
                  <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#D4AF37] text-black' : ''}`}>
                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 sm:px-6 sm:pb-6 text-[11px] sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-2.5 sm:pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Box */}
        <div className="p-4 sm:p-8 rounded-xl sm:rounded-2xl bg-[#161920] border border-[#D4AF37]/30 text-center space-y-2.5 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>READY TO ELEVATE YOUR PROPERTY LISTING?</span>
          </div>
          <h3 className="text-base sm:text-2xl font-bold text-white font-serif">
            Get a Tailored Property Demo &amp; Custom Estimate
          </h3>
          <p className="text-[11px] sm:text-sm text-gray-300 max-w-xl mx-auto">
            Contact our property media team to discuss your listing goals, view relevant sample walkthroughs, and receive a customized media strategy.
          </p>
          <div className="pt-1 sm:pt-2">
            <button
              type="button"
              onClick={onRequestDemo}
              className="w-full sm:w-auto px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-bold hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/20 inline-flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
            >
              <span>Get Your Property Demo</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
