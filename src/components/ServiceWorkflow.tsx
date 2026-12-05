import React from 'react';
import { Send, MessageSquare, CheckSquare, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

interface ServiceWorkflowProps {
  onRequestDemo: () => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Send Your Property Details',
    desc: 'Share your property photos, video clips, listing link, or property specifications with EstateMotion.',
    icon: Send
  },
  {
    num: '02',
    title: 'Discuss Your Goals',
    desc: 'We review your property marketing goals, target audience (buyers, guests, investors), and timeline.',
    icon: MessageSquare
  },
  {
    num: '03',
    title: 'Select Your Service',
    desc: 'Choose from walkthrough videos, AI property videos, virtual staging, 3D floor plans, or custom packages.',
    icon: CheckSquare
  },
  {
    num: '04',
    title: 'Production Phase',
    desc: 'Our video editors and AI synthesis systems process and enhance your property visuals to cinema quality.',
    icon: Cpu
  },
  {
    num: '05',
    title: 'Review & Delivery',
    desc: 'Receive your 4K video files, high-res photos, and social reels ready for MLS, Airbnb, or social upload.',
    icon: CheckCircle2
  }
];

export const ServiceWorkflow: React.FC<ServiceWorkflowProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-20 bg-[#0B0D10] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <span>5-STEP PRODUCTION PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            FROM PROPERTY TO PRESENTATION
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Our streamlined workflow turns raw property photos and specifications into cinema-ready visual media within 12 to 15 hours.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-[#0F1115] p-5 rounded-2xl border border-white/10 space-y-3 relative group hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-[#D4AF37] font-serif">{step.num}</span>
                  <div className="w-8 h-8 rounded-lg bg-[#161920] flex items-center justify-center text-gray-300 group-hover:text-[#D4AF37] transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white font-serif">{step.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <button
            onClick={onRequestDemo}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/20 inline-flex items-center gap-2 cursor-pointer text-sm"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
