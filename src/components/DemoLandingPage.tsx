import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Sliders,
  Layers,
  Copy,
  Check,
  Video,
  Award,
  X,
} from 'lucide-react';
import { NavTab } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { LOCAL_ASSETS } from '../data/assets';
import { CinematicVideoPlayer } from './CinematicVideoPlayer';

interface DemoLandingPageProps {
  onNavigate: (tab: NavTab, subSlug?: string, pkg?: string, service?: string) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
  onShowToast: (msg: string) => void;
  propertyName?: string;
}

export const DemoLandingPage: React.FC<DemoLandingPageProps> = ({
  onNavigate,
  onOpenDemoModal,
  onShowToast,
  propertyName = 'Luxury Architectural Estate Concept',
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [expandedTheater, setExpandedTheater] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    onShowToast('Demo concept link copied to clipboard.');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      {/* Banner */}
      <div className="bg-[#13161C] border-b border-[#D4AF37]/30 py-3 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-[#F3F4F6]">
            <span className="px-2 py-0.5 rounded bg-[#D4AF37] text-[#0B0D10] font-bold text-[10px] uppercase">
              Custom Concept
            </span>
            <span>
              Visual Concept Preview: <strong className="text-white">{propertyName}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 text-[#D4AF37] hover:text-white font-medium transition-colors cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied' : 'Share Concept Link'}</span>
          </button>
        </div>
      </div>

      {/* Hero + Inline Playable Video */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-10 pb-16 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>EstateMotion Concept Walkthrough</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          A Visual Marketing Concept for{' '}
          <span className="text-[#D4AF37] block mt-1">{propertyName}</span>
        </h1>

        <p className="text-base sm:text-lg text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
          Preview how EstateMotion pairs 4K property walkthroughs starting at $200/property with virtual staging and vertical reels.
        </p>

        <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#13161C] p-2 sm:p-4 shadow-2xl text-left">
          <CinematicVideoPlayer
            title={propertyName}
            poster={LOCAL_ASSETS.luxuryVillaTwilight}
            slides={[
              LOCAL_ASSETS.luxuryVillaTwilight,
              LOCAL_ASSETS.modernLivingStaged,
              LOCAL_ASSETS.coastalAirbnbPool,
              LOCAL_ASSETS.aerialRanchLand,
            ]}
            autoPlay
            initialMuted
            onExpandClick={() => setExpandedTheater(true)}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onOpenDemoModal('Property Walkthrough ($200/property)')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Book This Walkthrough ($200)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            Explore Portfolio
          </button>
        </div>
      </section>

      {/* Deliverables */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Widescreen Walkthrough (16:9)',
              desc: '4K horizontal tour with smooth pacing and licensed soundtrack built for MLS and listing pages.',
              icon: Video,
            },
            {
              title: 'AI Virtual Staging & Dusk',
              desc: 'Day-to-dusk hero conversions and furnished living rooms while preserving structural layout.',
              icon: Sliders,
            },
            {
              title: 'Vertical Social Reels (9:16)',
              desc: 'Mobile-ready 15–30s vertical videos ready for Instagram Reels, TikTok, and Shorts.',
              icon: Layers,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#13161C] p-6 rounded-2xl border border-white/10 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <BeforeAfterSlider />

      {/* Bottom CTA */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16">
        <div className="bg-[#13161C] rounded-3xl p-10 border border-[#D4AF37]/30 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0D10] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Ready to Launch</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            Create a Tailored Media Suite for Your Property
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDemoModal('Property Walkthrough ($200/property)')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors cursor-pointer"
            >
              Get a Property Demo
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0B0D10] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              View Per-Property Pricing
            </button>
          </div>
        </div>
      </section>

      {expandedTheater && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-20 pb-20 md:pt-24 md:pb-12"
          onClick={() => setExpandedTheater(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="max-w-4xl w-full max-h-full flex flex-col bg-[#13161C] rounded-2xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-5 py-3.5 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-white truncate">{propertyName}</span>
              <button
                type="button"
                onClick={() => setExpandedTheater(false)}
                className="p-2 rounded-lg bg-white/10 text-gray-200 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto em-modal-scroll p-2 sm:p-4 bg-[#0B0D10]">
              <CinematicVideoPlayer
                title={propertyName}
                poster={LOCAL_ASSETS.luxuryVillaTwilight}
                slides={[
                  LOCAL_ASSETS.luxuryVillaTwilight,
                  LOCAL_ASSETS.modernLivingStaged,
                  LOCAL_ASSETS.coastalAirbnbPool,
                  LOCAL_ASSETS.aerialRanchLand,
                ]}
                autoPlay
                initialMuted={false}
                isExpandedModal
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
