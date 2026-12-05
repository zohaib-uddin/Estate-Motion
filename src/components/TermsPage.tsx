import React from 'react';
import { FileText } from 'lucide-react';
import { NavTab } from '../types';
import { SEOHead } from './SEOHead';

interface TermsPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 pb-14 sm:pt-24 sm:pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="Terms & Conditions | EstateMotion"
        description="EstateMotion Terms & Conditions governing per-property media production, AI disclosure rules, turnaround estimates, and commercial licensing rights."
        canonicalUrl="https://estatemotion.com/terms"
      />

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-4 sm:pt-10 pb-8 sm:pb-16">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-semibold uppercase tracking-widest mb-4 sm:mb-6">
          <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Terms &amp; Disclaimers</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2 sm:mb-4">Terms &amp; Conditions</h1>
        <p className="text-xs sm:text-sm text-[#9CA3AF] mb-5 sm:mb-8">Last Updated: November 2026</p>

        <div className="space-y-5 sm:space-y-7 text-[#9CA3AF] text-xs sm:text-sm leading-relaxed bg-[#13161C] p-4 sm:p-8 lg:p-10 rounded-xl sm:rounded-3xl border border-white/10">
          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">1. Service Scope &amp; Booking Confirmation</h2>
            <p>
              EstateMotion operates as a dedicated real estate visual media, cinematic walkthrough, and AI visualization studio. Per-property pricing displayed across the platform (including 4K Walkthroughs starting at $200/property, Cinematic Pro at $350/property, and Full Estate suites at $550/property) applies to standard single-address residential or short-term rental listings. Final deliverables, custom multi-property scopes, and production schedules are confirmed in writing prior to commencing editing.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">2. Delivery Turnaround &amp; Revisions</h2>
            <p>
              Standard production turnaround is 12 to 15 hours after EstateMotion receives complete, usable source listing photography, video footage, floor plans, and creative notes. Delivery timelines for oversized luxury estates or multi-acreage custom visualizations may extend by mutual agreement. Each package includes reasonable pacing, title-card, music balance, and color-grading adjustments requested within seven (7) days of initial delivery; structural re-shoots or newly supplied photo sets may incur an incremental editing fee.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">3. Virtual Staging, AI Enhancement &amp; MLS Compliance</h2>
            <p>
              EstateMotion preserves accurate room geometry, architectural walls, fixtures, and lot footprints. When ordering virtual staging, twilight sky conversions, weather replacements, or proposed 3D renovation renders, clients remain solely responsible for adhering to local MLS rules, brokerage guidelines, and state real estate disclosure statutes (including clear &ldquo;Virtually Staged&rdquo; or &ldquo;Concept Render&rdquo; captions where required).
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">4. Client Source Asset Warranties</h2>
            <p>
              By submitting listing links, raw photographs, drone clips, audio files, or floor plans to EstateMotion, you represent and warrant that you own all intellectual property rights or hold valid written permission from the photographer, homeowner, and brokerage to process and market those source assets. You agree to indemnify EstateMotion against third-party claims arising from unauthorized source media submissions.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">5. Commercial Usage License &amp; Unbranded Exports</h2>
            <p>
              Upon full payment settlement, EstateMotion grants the client a non-exclusive, worldwide, perpetual commercial license to publish, broadcast, and distribute final exported videos and imagery across MLS feeds, brokerage websites, Zillow, Redfin, Airbnb, VRBO, YouTube, Instagram, TikTok, and paid advertising campaigns strictly for marketing the covered property and the client&apos;s real estate services. Unbranded MLS-safe exports and branded agent versions are delivered separately where requested. Clients may not resell raw templates or claim authorship of proprietary production workflows.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">6. Payment, Cancellations &amp; Refund Policy</h2>
            <p>
              Orders cancelled prior to editor assignment qualify for a full refund or project credit. Once motion synthesis, editing, or 3D rendering has commenced on a confirmed property order, fees cover production labor and studio processing; however, EstateMotion works closely with clients through our revision guarantee to ensure market-ready final deliverables.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-5 border-b border-white/10">
            <h2 className="text-sm sm:text-lg font-bold text-white">7. Limitation of Liability &amp; Third-Party Platforms</h2>
            <p>
              To the maximum extent permitted by applicable law, EstateMotion&apos;s aggregate liability for any claim relating to a service order shall not exceed the total amount actually paid by the client for that specific property project. EstateMotion is not liable for indirect or consequential damages, property sale outcomes, or third-party platform playback changes on external portals such as MLS systems, Zillow, or social media networks.
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <h2 className="text-sm sm:text-lg font-bold text-white">8. Policy Updates &amp; Contact Information</h2>
            <p>
              We may revise these Terms &amp; Conditions periodically to reflect updated studio offerings or legal standards. Continued use of EstateMotion services constitutes acceptance of the current terms. Direct legal or licensing inquiries to{' '}
              <a href="mailto:contact@estatemotion.com" className="text-[#D4AF37] underline">
                contact@estatemotion.com
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-xs hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            Questions? Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};
