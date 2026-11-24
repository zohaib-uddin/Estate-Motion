import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  ArrowRight, 
  HelpCircle, 
  Sliders, 
  Building2, 
  Layers, 
  ShieldAlert, 
  ChevronDown, 
  ChevronUp,
  Video,
  FileCheck2,
  Users
} from 'lucide-react';
import { NavTab } from '../types';
import { MAIN_PACKAGES, COMPARISON_TABLE_DATA, PRICING_FAQS } from '../data/pricingData';

interface PricingPageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('pfaq-1');

  const pricingFactors = [
    'Property Type',
    'Number of Videos',
    'Number of Images',
    'Video Length',
    'AI Requirements',
    '3D Requirements',
    'Virtual Staging',
    'Number of Revisions',
    'Number of Properties',
    'Custom Branding',
    'Project Complexity',
    'Content Formats'
  ];

  const customCombinations = [
    'Walkthrough Videos',
    'AI Property Videos',
    'Land & Acreage Tours',
    '3D Visualizations',
    'Virtual Staging',
    'Property Listing Images',
    'Social Media Reels (9:16)',
    'Multiple Property Media',
    'Custom Agent Branding',
    'Ongoing Content Workflows'
  ];

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-10 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>EstateMotion Pricing</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight">
          Flexible Packages for <span className="text-[#D4AF37]">Property Marketing.</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          Choose a starting package or tell us what you need. Every property is different, so custom solutions are also available.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onOpenDemoModal('Custom Package')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-base shadow-xl shadow-[#D4AF37]/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <span>Request a Package</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-base hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <span>View Our Work</span>
          </button>
        </div>
      </section>

      {/* 2. PRICING PHILOSOPHY SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
        <div className="bg-[#12151C] rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block mb-2">Our Pricing Approach</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Simple Pricing. Flexible Projects.</h2>
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg mb-8">
              EstateMotion provides starting packages for clients who want a clear reference point of available services. Because properties vary in scale, layout, and visual goals, final project details and scope are tailored directly to your property needs.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#D4AF37]" />
              <span>Final Project Pricing Factors</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {pricingFactors.map((factor, idx) => (
                <div key={idx} className="bg-[#161920] border border-white/5 rounded-xl p-3 text-sm text-gray-300 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN PACKAGE SYSTEM (3 PRIMARY PACKAGES) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Select a Starting Package</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            Transparent starting packages built for individual listings, active real estate marketing, and high-volume property media.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MAIN_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#181C25] to-[#12151C] border-2 border-[#D4AF37] shadow-2xl shadow-[#D4AF37]/10 scale-102 md:-translate-y-2'
                  : 'bg-[#12151C] border border-white/10 hover:border-white/20'
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wider shadow-lg">
                  {pkg.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#161920] text-gray-300 border border-white/10">
                    {pkg.exampleDeliverables}
                  </span>
                </div>

                <p className="text-xs text-[#D4AF37] font-medium mb-4">
                  {pkg.recommendedFor}
                </p>

                <div className="my-6 pt-4 border-t border-white/10">
                  <span className="text-3xl font-bold text-white tracking-tight">{pkg.pricePlaceholder}</span>
                  <span className="block text-xs text-gray-400 mt-1">Starting reference price</span>
                </div>

                <div className="space-y-3 my-6">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Package Inclusions:</span>
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mt-auto">
                <button
                  onClick={() => onOpenDemoModal(`${pkg.name} Package`)}
                  className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black shadow-lg shadow-[#D4AF37]/20 hover:scale-102'
                      : 'bg-[#161920] border border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CUSTOM PACKAGE SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="bg-gradient-to-r from-[#141720] via-[#1A1E29] to-[#141720] rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" />
                <span>Custom Media Solutions</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Need More Than a Package?</h2>
              
              <p className="text-gray-300 text-base leading-relaxed">
                Build a custom content solution around your property, brand or portfolio. Combine walkthrough videos, aerial land flyovers, AI staging, and social reels tailored specifically to your listing goals.
              </p>

              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">Popular Custom Combinations:</span>
                <div className="flex flex-wrap gap-2">
                  {customCombinations.map((item, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/10 text-xs text-gray-300 font-medium">
                      + {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B0D10]/80 p-8 rounded-2xl border border-white/10 text-center space-y-6">
              <Building2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
              <div>
                <h3 className="text-xl font-bold text-white">Tailored Project Scope</h3>
                <p className="text-xs text-gray-400 mt-2">
                  Tell us what you are marketing and we will construct a bespoke production workflow.
                </p>
              </div>
              <button
                onClick={() => onOpenDemoModal('Custom Package')}
                className="w-full py-4 rounded-full bg-[#D4AF37] text-black font-bold text-sm shadow-lg hover:scale-102 transition-all flex items-center justify-center gap-2"
              >
                <span>Request Custom Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 5. IMPORTANT PRICING DISCLAIMER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
        <div className="bg-[#12151C]/60 rounded-2xl p-6 border border-white/10 flex items-start gap-4">
          <ShieldAlert className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
          <div className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            <strong className="text-white block font-medium mb-1">Pricing Notice & Scope Confirmation</strong>
            Pricing shown on this website is intended as a starting/reference point. Final project scope, deliverables, turnaround time and pricing are confirmed directly with EstateMotion before production begins.
          </div>
        </div>
      </section>

      {/* 6. PACKAGE COMPARISON TABLE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Package Deliverables Comparison</h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Detailed breakdown of features and inclusions across all EstateMotion starting tiers.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12151C] shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white/10 bg-[#161920]">
                <th className="p-4 sm:p-5 text-sm font-semibold text-white">Feature</th>
                <th className="p-4 sm:p-5 text-sm font-semibold text-[#D4AF37]">Starter</th>
                <th className="p-4 sm:p-5 text-sm font-semibold text-[#D4AF37]">Pro</th>
                <th className="p-4 sm:p-5 text-sm font-semibold text-[#D4AF37]">Studio</th>
                <th className="p-4 sm:p-5 text-sm font-semibold text-white">Custom</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
              {COMPARISON_TABLE_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-gray-200">{row.feature}</td>
                  <td className="p-4 sm:p-5 text-gray-300">{row.starter}</td>
                  <td className="p-4 sm:p-5 text-gray-200 font-semibold">{row.pro}</td>
                  <td className="p-4 sm:p-5 text-gray-300">{row.studio}</td>
                  <td className="p-4 sm:p-5 text-[#D4AF37] font-medium">{row.custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. MULTI-PROPERTY / AGENT PACKAGE SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="bg-[#12151C] rounded-3xl p-8 sm:p-12 border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>Brokerages & High-Volume Agents</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Managing Multiple Listings?</h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              EstateMotion can create custom visual content workflows for agents, teams, property managers and businesses managing multiple properties. Benefit from consistent brand aesthetics, recurring production slots, and streamlined multi-listing delivery.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {[
                'Multi-property campaigns',
                'Consistent visual style',
                'Recurring content slots',
                'Social media content',
                'Listing video suites',
                'AI property visuals'
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 text-center md:text-right">
            <button
              onClick={() => onOpenDemoModal('Agent Package')}
              className="w-full md:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-sm shadow-xl shadow-[#D4AF37]/20 hover:scale-105 transition-all"
            >
              Discuss an Agent Package
            </button>
          </div>
        </div>
      </section>

      {/* 8. PRICING FAQ SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto my-20">
        <div className="text-center mb-12">
          <HelpCircle className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
          <h2 className="text-3xl font-bold text-white mb-3">Pricing & Process FAQ</h2>
          <p className="text-gray-400 text-sm">
            Answers to common questions regarding EstateMotion packages, custom scopes, and project workflows.
          </p>
        </div>

        <div className="space-y-4">
          {PRICING_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#12151C] rounded-2xl border border-white/10 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-semibold text-white text-base">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. FINAL CONVERSION CTA SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-20">
        <div className="bg-gradient-to-b from-[#161A24] to-[#0D0F14] rounded-3xl p-10 sm:p-16 border border-white/10 text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Your Property. Our Visuals. One Stronger Presentation.
            </h2>
            <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
              Tell us what you're marketing and we'll help you determine the right visual content for the project.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onOpenDemoModal('General Pricing Inquiry')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-bold text-sm shadow-xl hover:scale-105 transition-all"
              >
                Get a Property Demo
              </button>
              <button
                onClick={() => onNavigate('portfolio')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors"
              >
                Explore Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
