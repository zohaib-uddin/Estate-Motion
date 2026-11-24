import React from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { NavTab } from '../types';

interface TermsPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-10 pb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <FileText className="w-3.5 h-3.5" />
          <span>Terms & Disclaimers</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Terms of Service</h1>
        <p className="text-sm text-gray-400 mb-8">Last Updated: January 2025</p>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed bg-[#12151C] p-8 sm:p-12 rounded-3xl border border-white/10 shadow-xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Service Nature & Non-E-Commerce Notice</h2>
            <p>
              EstateMotion operates as a professional real estate media production and AI property marketing service. This website is a service presentation and lead-generation portal. It does NOT operate as an e-commerce platform or online store. No direct credit card processing or automated package checkout takes place on this website.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Pricing & Scope Confirmation</h2>
            <p>
              All prices, packages, and turnaround estimates displayed on this website serve as starting reference points. Final project pricing, specific deliverables, turnarounds, and payment terms are confirmed directly between the client and EstateMotion prior to production kickoff.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Portfolio Demos & Concept Visuals</h2>
            <p>
              Work examples labeled as "Demo Projects" or "Concept Projects" represent illustrative capabilities created to demonstrate EstateMotion's visual production quality, motion synthesis, and virtual staging techniques.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Virtual Staging & AI Disclosure</h2>
            <p>
              EstateMotion provides AI virtual staging and digital property enhancements. Clients are responsible for adhering to local MLS guidelines and real estate advertising rules regarding the clear disclosure of virtually staged or digitally enhanced property imagery.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Client Media Rights & Accuracy</h2>
            <p>
              Clients submitting raw photography, drone video, or floor plans warrant that they possess the necessary rights and permissions to submit such media. Clients are responsible for ensuring that property descriptions and information provided are truthful and accurate.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. Commercial Licensing Rights</h2>
            <p>
              Upon final project approval and payment, clients receive non-exclusive commercial usage rights to market the specific property across MLS feeds, listing websites, social media platforms, and digital advertising campaigns.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-xs hover:bg-white/10 transition-colors"
          >
            Return to Contact Page
          </button>
        </div>
      </section>
    </div>
  );
};
