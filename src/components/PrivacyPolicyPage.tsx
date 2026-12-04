import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { NavTab } from '../types';
import { SEOHead } from './SEOHead';

interface PrivacyPolicyPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 pb-14 sm:pt-24 sm:pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="Privacy Policy | EstateMotion"
        description="EstateMotion Privacy Policy detailing how client inquiries, listing URLs, and property media files are handled and protected."
        canonicalUrl="https://estatemotion.com/privacy-policy"
      />

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-4 sm:pt-10 pb-8 sm:pb-16">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-semibold uppercase tracking-widest mb-4 sm:mb-6">
          <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Legal &amp; Privacy</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2 sm:mb-4">Privacy Policy</h1>
        <p className="text-xs sm:text-sm text-[#9CA3AF] mb-5 sm:mb-8">Last Updated: November 2026</p>

        <div className="space-y-5 sm:space-y-7 text-[#9CA3AF] text-xs sm:text-sm leading-relaxed bg-[#13161C] p-4 sm:p-8 lg:p-10 rounded-xl sm:rounded-3xl border border-white/10">
          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">1. Information We Collect</h2>
            <p>
              EstateMotion collects contact and project details that you voluntarily provide when requesting a demo, booking a package, requesting a quick quote, or contacting our production team. This may include your full name, email address, phone number, professional role (agent, homeowner, developer, or brokerage), property address or listing URL, selected services, and reference media instructions. We also record essential technical metadata (such as browser type and request timestamps) required to prevent spam and keep our endpoints reliable.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">2. How We Use &amp; Process Your Information</h2>
            <p>
              Submitted information is used solely to prepare accurate property media quotes, synthesize and deliver requested walkthroughs, reels, 3D renders, or virtual staging assets, coordinate revisions, and provide customer support. EstateMotion never sells, rents, or trades your personal details, phone number, or listing contacts to third-party marketing lists or data brokers.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">3. Property Media &amp; Pre-Market Confidentiality</h2>
            <p>
              Listing photography, raw drone footage, floor plan PDFs, and architectural specs shared with EstateMotion are treated as confidential client materials and accessed exclusively by authorized production personnel. Pocket listings and unreleased properties remain strictly private and will never be featured in our public portfolio without your explicit written authorization.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">4. Infrastructure, Media Hosting &amp; Service Providers</h2>
            <p>
              We rely on secure cloud hosting, encrypted HTTPS transport, and vetted media delivery infrastructure (such as enterprise video CDN streaming and form processing servers) solely to store project records and deliver your 1080p/4K deliverables cleanly. Each provider processes data strictly under confidentiality and security obligations.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">5. Cookies &amp; Essential Session Preferences</h2>
            <p>
              EstateMotion minimizes tracking across the application and uses only lightweight browser storage where needed for smooth media caching, video buffering optimization, and UI state continuity—never for intrusive third-party behavioral ad profiling.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">6. Security, Retention &amp; Your Privacy Rights</h2>
            <p>
              All inquiry forms are validated server-side and transmitted over encrypted HTTPS connections. We retain order records and archived deliverables only as long as necessary to support active listings, re-exports, and legal obligations. You may request access to, correction of, or permanent deletion of your contact records and uploaded listing files at any time by emailing{' '}
              <a href="mailto:contact@estatemotion.com" className="text-[#D4AF37] underline">
                contact@estatemotion.com
              </a>
              .
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <h2 className="text-sm sm:text-lg font-bold text-white">7. Children&apos;s Privacy &amp; Policy Updates</h2>
            <p>
              EstateMotion&apos;s services are intended for real estate professionals and adult property owners (18+) and are not directed toward children under 13. Updates to this Privacy Policy will be posted on this page with an updated effective date.
            </p>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-xs hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            Contact Privacy Team
          </button>
        </div>
      </section>
    </div>
  );
};
