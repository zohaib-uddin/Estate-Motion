import React, { useState } from 'react';
import {
  Check,
  Sparkles,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { NavTab } from '../types';
import { MAIN_PACKAGES, COMPARISON_TABLE_DATA, PRICING_FAQS } from '../data/pricingData';
import { SEOHead } from './SEOHead';
import { MobilePeekCarousel } from './MobilePeekCarousel';
import {
  validateFullName,
  validateEmail,
  validatePhone,
  validateOptionalUrl,
  submitLeadToServer,
} from '../utils/validation';

interface PricingPageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('pfaq-1');
  const [quickForm, setQuickForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    selectedPackage: 'Walkthrough ($200 / property)',
    propertyAddressOrUrl: '',
  });
  const [quickErrors, setQuickErrors] = useState<Record<string, string>>({});
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [quickErrorMsg, setQuickErrorMsg] = useState<string | null>(null);
  const [quickSubmittedId, setQuickSubmittedId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleQuickQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickErrorMsg(null);
    const errs: Record<string, string> = {};
    const nErr = validateFullName(quickForm.fullName);
    const eErr = validateEmail(quickForm.email);
    const pErr = validatePhone(quickForm.phone, true);
    const uErr = quickForm.propertyAddressOrUrl.trim().startsWith('http')
      ? validateOptionalUrl(quickForm.propertyAddressOrUrl)
      : null;

    if (nErr) errs.fullName = nErr;
    if (eErr) errs.email = eErr;
    if (pErr) errs.phone = pErr;
    if (uErr) errs.propertyAddressOrUrl = uErr;

    setQuickErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setQuickSubmitting(true);
    try {
      const res = await submitLeadToServer({
        formType: 'quick_quote',
        sourcePage: 'pricing',
        sourceButton: 'Pricing Quick Quote Form',
        fullName: quickForm.fullName.trim(),
        email: quickForm.email.trim(),
        phone: quickForm.phone.trim(),
        selectedPackage: quickForm.selectedPackage,
        propertyAddressOrUrl: quickForm.propertyAddressOrUrl.trim(),
      });
      setQuickSubmittedId(res.recordId);
    } catch (err) {
      setQuickErrorMsg(err instanceof Error ? err.message : 'Unable to submit quote request.');
    } finally {
      setQuickSubmitting(false);
    }
  };

  return (
    <div className="pt-20 pb-14 sm:pt-24 sm:pb-20 bg-[#0B0D10]/78 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="Per-Property Pricing & Packages (From $200) | EstateMotion"
        description="Simple flat per-property pricing starting at $200/property for 4K walkthrough videos, $350/property for Cinematic Pro, and $550/property for Full Estate media suites."
        canonicalUrl="https://estatemotion.com/pricing"
      />

      {/* 1. HERO */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-4 sm:pt-10 pb-8 sm:pb-14 text-center space-y-4 sm:space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Per-Property Pricing</span>
        </div>

        <h1 className="text-2xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          Transparent Packages. <span className="text-[#D4AF37]">Priced Per Property.</span>
        </h1>

        <p className="text-xs sm:text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
          Start with a 4K Property Walkthrough at <strong className="text-white">$200 per property</strong> or choose a complete cinematic suite. Zero recurring subscriptions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2">
          <button
            type="button"
            onClick={() => onOpenDemoModal('Property Walkthrough ($200/property)')}
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Book Walkthrough ($200)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-xs sm:text-sm hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            View Portfolio
          </button>
        </div>
      </section>

      {/* 2. PACKAGE TIERS — Mobile horizontal row centered on Cinematic Pro ($350) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-6 sm:my-8">
        <MobilePeekCarousel
          initialIndex={1}
          desktopGridClassName="grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
          itemLabel="Swipe or tap arrows to compare packages"
        >
          {MAIN_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-all relative ${
                pkg.popular
                  ? 'bg-[#13161C] border-2 border-[#D4AF37] shadow-2xl'
                  : 'bg-[#13161C] border border-white/10 hover:border-white/25'
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 sm:px-4 sm:py-1 rounded-full bg-[#D4AF37] text-[#0B0D10] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">
                  {pkg.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                  <h2 className="text-lg sm:text-2xl font-bold text-white">{pkg.name}</h2>
                  <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-[#0B0D10] text-[#9CA3AF] border border-white/10 shrink-0">
                    {pkg.exampleDeliverables}
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-[#D4AF37] font-medium mb-3 sm:mb-4">{pkg.recommendedFor}</p>

                <div className="my-3.5 sm:my-5 pt-3 sm:pt-4 border-t border-white/10">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                    {pkg.pricePlaceholder}
                  </span>
                  <span className="block text-[11px] sm:text-xs text-[#9CA3AF] mt-0.5 sm:mt-1">Flat single-property rate</span>
                </div>

                <div className="space-y-2 sm:space-y-3 my-4 sm:my-6">
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-[#F3F4F6]">
                      <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 sm:pt-6 border-t border-white/10 mt-auto">
                <button
                  type="button"
                  onClick={() => onOpenDemoModal(`${pkg.name} (${pkg.pricePlaceholder})`)}
                  className={`w-full py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    pkg.popular
                      ? 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10]'
                      : 'bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-white border border-white/15'
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </MobilePeekCarousel>
      </section>

      {/* 3. PACKAGE COMPARISON TABLE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-10 sm:my-16">
        <div className="text-center mb-5 sm:mb-8">
          <h2 className="text-xl sm:text-3xl font-bold text-white mb-1.5 sm:mb-2">Package Comparison</h2>
          <p className="text-[#9CA3AF] text-xs sm:text-sm">Compare deliverables across every per-property tier.</p>
        </div>

        <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/10 bg-[#13161C] shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10 bg-[#0B0D10]">
                <th className="p-3 sm:p-5 text-xs sm:text-sm font-semibold text-white">Deliverable</th>
                <th className="p-3 sm:p-5 text-xs sm:text-sm font-semibold text-[#D4AF37]">Walkthrough</th>
                <th className="p-3 sm:p-5 text-xs sm:text-sm font-semibold text-[#D4AF37]">Cinematic Pro</th>
                <th className="p-3 sm:p-5 text-xs sm:text-sm font-semibold text-[#D4AF37]">Full Estate</th>
                <th className="p-3 sm:p-5 text-xs sm:text-sm font-semibold text-white">Multi-Listing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-[11px] sm:text-sm">
              {COMPARISON_TABLE_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 sm:p-5 font-medium text-white">{row.feature}</td>
                  <td className="p-3 sm:p-5 text-[#F3F4F6] tabular-nums">{row.walkthrough}</td>
                  <td className="p-3 sm:p-5 text-white font-semibold tabular-nums">{row.cinematic}</td>
                  <td className="p-3 sm:p-5 text-[#F3F4F6] tabular-nums">{row.estate}</td>
                  <td className="p-3 sm:p-5 text-[#D4AF37] font-medium">{row.custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. QUICK PROPERTY QUOTE FORM */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto my-10 sm:my-16">
        <div className="bg-[#13161C] rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-[#D4AF37]/30 shadow-2xl">
          <div className="text-center mb-4 sm:mb-6 space-y-1.5 sm:space-y-2">
            <span className="text-[11px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Quick Quote</span>
            <h2 className="text-xl sm:text-3xl font-bold text-white">Request a Fast Property Quote</h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Need multiple properties or a custom bundle? Submit your contact details for an immediate quote.
            </p>
          </div>

          {quickSubmittedId ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Quick Quote Logged</h3>
              <p className="text-xs text-[#9CA3AF]">
                Reference ID: <span className="text-white font-mono">{quickSubmittedId}</span>. We will email your tailored quote shortly.
              </p>
              <button
                type="button"
                onClick={() => setQuickSubmittedId(null)}
                className="px-5 py-2.5 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold cursor-pointer"
              >
                Submit Another Quote
              </button>
            </div>
          ) : (
            <form onSubmit={handleQuickQuoteSubmit} noValidate className="space-y-4">
              {quickErrorMsg && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{quickErrorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Full Name <span className="text-[#D4AF37]">*</span>
                  </label>
                  <input
                    type="text"
                    value={quickForm.fullName}
                    onChange={(e) => {
                      setQuickForm({ ...quickForm, fullName: e.target.value });
                      if (quickErrors.fullName) setQuickErrors({ ...quickErrors, fullName: '' });
                    }}
                    placeholder="Alex Morgan"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                      quickErrors.fullName ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {quickErrors.fullName && (
                    <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {quickErrors.fullName}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Email <span className="text-[#D4AF37]">*</span>
                  </label>
                  <input
                    type="email"
                    value={quickForm.email}
                    onChange={(e) => {
                      setQuickForm({ ...quickForm, email: e.target.value });
                      if (quickErrors.email) setQuickErrors({ ...quickErrors, email: '' });
                    }}
                    placeholder="alex@realty.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                      quickErrors.email ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {quickErrors.email && (
                    <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {quickErrors.email}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Phone <span className="text-[#D4AF37]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={quickForm.phone}
                    onChange={(e) => {
                      setQuickForm({ ...quickForm, phone: e.target.value });
                      if (quickErrors.phone) setQuickErrors({ ...quickErrors, phone: '' });
                    }}
                    placeholder="+1 (555) 234-5678"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                      quickErrors.phone ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {quickErrors.phone && (
                    <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {quickErrors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">Package</label>
                  <select
                    value={quickForm.selectedPackage}
                    onChange={(e) => setQuickForm({ ...quickForm, selectedPackage: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="Walkthrough ($200 / property)">Walkthrough ($200 / property)</option>
                    <option value="Cinematic Pro ($350 / property)">Cinematic Pro ($350 / property)</option>
                    <option value="Full Estate ($550 / property)">Full Estate ($550 / property)</option>
                    <option value="Multi-Property Bundle">Multi-Property Bundle</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Property Address or Link <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={quickForm.propertyAddressOrUrl}
                    onChange={(e) => {
                      setQuickForm({ ...quickForm, propertyAddressOrUrl: e.target.value });
                      if (quickErrors.propertyAddressOrUrl) {
                        setQuickErrors({ ...quickErrors, propertyAddressOrUrl: '' });
                      }
                    }}
                    placeholder="Property address or https://..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                      quickErrors.propertyAddressOrUrl ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {quickErrors.propertyAddressOrUrl && (
                    <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {quickErrors.propertyAddressOrUrl}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={quickSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{quickSubmitting ? 'Submitting...' : 'Request Quick Quote'}</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 5. PRICING FAQ */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mt-10 sm:mt-16">
        <div className="text-center mb-5 sm:mb-8">
          <HelpCircle className="w-6 h-6 sm:w-8 sm:h-8 text-[#D4AF37] mx-auto mb-1.5 sm:mb-2" />
          <h2 className="text-xl sm:text-3xl font-bold text-white">Pricing FAQ</h2>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {PRICING_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#13161C] rounded-xl sm:rounded-2xl border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-3.5 sm:p-5 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-white text-xs sm:text-base">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#9CA3AF] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed border-t border-white/10 pt-2.5 sm:pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
