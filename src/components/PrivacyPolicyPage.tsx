import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { NavTab } from '../types';
import { SEOHead } from './SEOHead';

interface PrivacyPolicyPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="Privacy Policy | EstateMotion"
        description="EstateMotion Privacy Policy detailing how client inquiries, listing URLs, and property media files are handled and protected."
        canonicalUrl="https://estatemotion.com/privacy-policy"
      />

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-10 pb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Legal & Privacy</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-sm text-[#9CA3AF] mb-8">Last Updated: November 2026</p>

        <div className="space-y-8 text-[#9CA3AF] text-sm leading-relaxed bg-[#13161C] p-8 sm:p-10 rounded-3xl border border-white/10">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Information We Collect</h2>
            <p>
              EstateMotion collects contact information voluntarily submitted through our demo, booking, quick-quote, and inquiry forms—including your full name, email address, phone number, role, and optional property listing links or uploaded reference assets.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. How We Use Your Information</h2>
            <p>
              We use submitted information strictly to prepare project estimates, produce requested property walkthroughs or staging deliverables, and communicate directly with you about your listing. We do not sell, rent, or distribute your personal information to third-party data brokers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Property Media & Confidentiality</h2>
            <p>
              Photography, video clips, and floor plan PDFs shared with EstateMotion are used exclusively to fulfill your media order. Unreleased listings are kept confidential unless you provide written permission for portfolio showcase.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Security & Data Retention</h2>
            <p>
              Form submissions are transmitted over encrypted HTTPS endpoints and validated prior to storage. You may request deletion or export of your contact records at any time by emailing{' '}
              <a href="mailto:contact@estatemotion.com" className="text-[#D4AF37] underline">
                contact@estatemotion.com
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-xs hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            Contact Privacy Team
          </button>
        </div>
      </section>
    </div>
  );
};
