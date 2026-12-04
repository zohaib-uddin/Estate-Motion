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
    <section className="py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>SERVICES FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-300 text-sm sm:text-lg">
            Have questions about EstateMotion property media services, turnaround times, or custom packages?
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {SERVICES_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#161920] rounded-2xl border border-white/10 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-white font-serif">
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#D4AF37] text-black' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Box */}
        <div className="p-5 sm:p-8 rounded-2xl bg-[#161920] border border-[#D4AF37]/30 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>READY TO ELEVATE YOUR PROPERTY LISTING?</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
            Get a Tailored Property Demo &amp; Custom Estimate
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
            Contact our property media team to discuss your listing goals, view relevant sample walkthroughs, and receive a customized media strategy.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onRequestDemo}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-bold hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/20 inline-flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <span>Get Your Property Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
