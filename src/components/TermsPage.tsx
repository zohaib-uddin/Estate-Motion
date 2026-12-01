import React from 'react';
import { FileText } from 'lucide-react';
import { NavTab } from '../types';
import { SEOHead } from './SEOHead';

interface TermsPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="Terms & Conditions | EstateMotion"
        description="EstateMotion Terms & Conditions governing per-property media production, AI disclosure rules, turnaround estimates, and commercial licensing rights."
        canonicalUrl="https://estatemotion.com/terms"
      />

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-10 pb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <FileText className="w-3.5 h-3.5" />
          <span>Terms & Disclaimers</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Terms &amp; Conditions</h1>
        <p className="text-sm text-[#9CA3AF] mb-8">Last Updated: November 2026</p>

        <div className="space-y-8 text-[#9CA3AF] text-sm leading-relaxed bg-[#13161C] p-8 sm:p-10 rounded-3xl border border-white/10">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Service Scope & Booking Confirmation</h2>
            <p>
              EstateMotion operates as a real estate visual media and AI visualization studio. Per-property pricing shown on the site (starting at $200/property for walkthroughs) represents standard residential scope; final deliverables and billing are confirmed directly prior to production.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Virtual Staging & MLS Disclosure</h2>
            <p>
              Clients using virtually staged rooms, twilight conversions, or conceptual architectural renders are responsible for following local MLS disclosure standards when publishing digitally enhanced listing imagery.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Client Asset Rights</h2>
            <p>
              By uploading photos, drone clips, or floor plans to EstateMotion, you confirm that you own or hold valid licensing rights to use those source assets for property marketing production.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Commercial Usage License</h2>
            <p>
              Upon completion and settlement, clients receive full commercial marketing rights to publish final videos and images across MLS feeds, brokerage websites, Zillow, Airbnb, YouTube, Instagram, and paid campaigns for the covered property.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-xs hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            Questions? Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};
