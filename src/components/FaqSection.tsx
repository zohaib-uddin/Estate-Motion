import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FAQ_DATA } from '../data/mockData';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#0B0D10]/78 relative border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 space-y-2"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Clear Answers Before You Book
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Everything about per-property pricing, 24–48h turnaround times, and commercial licensing.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#13161C]/98 border-[#D4AF37]/50'
                    : 'bg-[#13161C]/90 border-white/10 hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white focus:outline-none cursor-pointer"
                >
                  <span className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
                    <span className="text-[11px] text-[#D4AF37] uppercase font-mono font-bold shrink-0">
                      {faq.category}
                    </span>
                    <span className="text-white/25 hidden sm:inline">·</span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-gray-300 text-xs sm:text-sm leading-relaxed border-t border-white/10 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
