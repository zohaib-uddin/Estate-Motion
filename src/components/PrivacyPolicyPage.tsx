import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { NavTab } from '../types';

interface PrivacyPolicyPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-10 pb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Legal & Privacy</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last Updated: January 2025</p>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed bg-[#12151C] p-8 sm:p-12 rounded-3xl border border-white/10 shadow-xl">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Information We Collect</h2>
            <p>
              EstateMotion collects personal information that you voluntarily provide when submitting a property demo request, contacting us, or submitting property details. This includes your name, email address, phone number, professional role (realtor, host, owner), and property information.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. How We Use Your Information</h2>
            <p>
              We use the collected information solely to respond to your project inquiries, discuss property media requirements, recommend appropriate visual packages, and fulfill confirmed production projects. We do not sell or rent your personal data to third-party advertisers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Property Media & File Uploads</h2>
            <p>
              Any photography, video footage, or property documents uploaded via our contact forms or portal are used exclusively for evaluating and creating visual marketing assets for your property. Property visuals are kept confidential unless authorized for inclusion in our demo portfolio.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Analytics & Cookies</h2>
            <p>
              Our website uses basic analytics and essential session cookies to improve user experience, page navigation, and lead form functionality. You can disable non-essential cookies via your web browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Contact Us</h2>
            <p>
              If you have any questions regarding this Privacy Policy or wish to update your contact preferences, please contact us at <a href="mailto:contact@estatemotion.com" className="text-[#D4AF37] underline">contact@estatemotion.com</a>.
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
