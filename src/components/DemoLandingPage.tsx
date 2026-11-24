import React, { useState } from 'react';
import { 
  Sparkles, 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  Sliders, 
  TrendingUp, 
  Layers, 
  Building2, 
  ShieldCheck, 
  Share2, 
  Copy, 
  Check,
  Video,
  Award
} from 'lucide-react';
import { NavTab } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { trackEvent } from '../utils/analytics';

interface DemoLandingPageProps {
  onNavigate: (tab: NavTab, pkg?: string, service?: string) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
  onShowToast: (msg: string) => void;
  propertyName?: string;
}

export const DemoLandingPage: React.FC<DemoLandingPageProps> = ({
  onNavigate,
  onOpenDemoModal,
  onShowToast,
  propertyName = '742 Evergreen Terrace Luxury Estate'
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeVideoModal, setActiveVideoModal] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    onShowToast('Demo concept link copied to clipboard!');
    trackEvent('service_cta_click', { action: 'copy_demo_link', propertyName });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      
      {/* 1. OUTREACH BANNER */}
      <div className="bg-gradient-to-r from-[#D4AF37]/20 via-[#161920] to-[#D4AF37]/20 border-b border-[#D4AF37]/30 py-3 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-gray-200">
            <span className="px-2 py-0.5 rounded bg-[#D4AF37] text-black font-bold text-[10px] uppercase">Custom Concept</span>
            <span>Personalized Visual Marketing Concept for <strong className="text-white">{propertyName}</strong></span>
          </div>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 text-[#D4AF37] hover:text-white font-medium transition-colors cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Concept Link'}</span>
          </button>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-10 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>EstateMotion Custom Demo Showcase</span>
        </div>
        
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight">
          A Visual Marketing Concept for <span className="text-[#D4AF37] block mt-1">{propertyName}</span>
        </h1>
        
        <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          We prepared this visual presentation to demonstrate how EstateMotion's walkthrough videos, AI lighting enhancements, and social reel formats elevate property interest and buyer response.
        </p>

        {/* CINEMATIC VIDEO PREVIEW CARD */}
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#12151C] relative group">
          <div className="aspect-video relative overflow-hidden bg-black">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85"
              alt={propertyName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-between p-6 sm:p-8">
              
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold">
                  16:9 Widescreen & 9:16 Vertical Suite
                </span>
                <span className="text-xs text-gray-300 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-md">
                  4K Ultra HD
                </span>
              </div>

              <div className="text-center my-auto">
                <button
                  onClick={() => {
                    setActiveVideoModal(true);
                    trackEvent('portfolio_video_play', { propertyName, type: 'demo_concept' });
                  }}
                  className="w-20 h-20 rounded-full bg-[#D4AF37] text-black flex items-center justify-center mx-auto shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer group-hover:shadow-[#D4AF37]/30"
                  aria-label="Play Property Concept Video"
                >
                  <Play className="w-8 h-8 fill-black ml-1" />
                </button>
                <span className="block text-white text-sm font-semibold mt-3 tracking-wide drop-shadow-md">
                  Click to Watch Property Concept Walkthrough
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#D4AF37]" />
                  <span>Cinematic Property Walkthrough</span>
                </div>
                <span>Duration: 1m 30s</span>
              </div>

            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            onClick={() => {
              onOpenDemoModal('Custom Property Concept');
              trackEvent('demo_request_click', { source: 'demo_landing_hero' });
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-base shadow-xl shadow-[#D4AF37]/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Want Something Like This for Your Listing?</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-base hover:bg-white/10 transition-colors"
          >
            Explore Full Portfolio
          </button>
        </div>
      </section>

      {/* 3. WHAT WAS CREATED FOR THIS CONCEPT */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-2">Deliverables Scope</span>
          <h2 className="text-3xl font-bold text-white">What We Created for This Concept</h2>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto mt-2">
            A complete multi-channel visual media suite designed to maximize buyer engagement across MLS, Zillow, Instagram, and YouTube.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Widescreen Walkthrough Video',
              desc: '4K 16:9 property presentation with smooth spatial flow, color grading, and custom audio pacing built for MLS and listing sites.',
              icon: Video,
              format: '16:9 Widescreen'
            },
            {
              title: 'AI Virtual Staging & Lighting',
              desc: 'Atmospheric twilight sky transformation and virtual interior furniture staging that highlights room potential.',
              icon: Sliders,
              format: 'High-Res Stills & Video'
            },
            {
              title: 'Social Media Reels Suite',
              desc: 'Fast-paced 9:16 vertical video assets optimized for Instagram Reels, TikTok, and YouTube Shorts with custom agent branding.',
              icon: Layers,
              format: '9:16 Vertical Suite'
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-[#12151C] p-8 rounded-2xl border border-white/10 hover:border-[#D4AF37]/40 transition-all space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#161920] flex items-center justify-center text-[#D4AF37]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full bg-[#161920] text-gray-300 border border-white/10">
                    {item.format}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. INTERACTIVE BEFORE/AFTER SECTION */}
      <BeforeAfterSlider />

      {/* 5. WHY THIS FORMAT WORKS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="bg-[#12151C] rounded-3xl p-8 sm:p-12 border border-white/10">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-2">Impact Analysis</span>
            <h2 className="text-3xl font-bold text-white">Why This Visual Format Works</h2>
            <p className="text-gray-300 text-sm mt-2">
              Modern buyers expect motion storytelling and emotional spatial depth before scheduling a tour.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { metric: '403%', label: 'More Inquiries on Video Listings', desc: 'Listings with video walkthroughs receive over 4x the inquiry volume compared to photo-only listings.' },
              { metric: '80%+', label: 'Faster Buyer Emotional Hook', desc: 'Cinematic movement and atmospheric lighting establish immediate luxury connection in under 5 seconds.' },
              { metric: '2.5x', label: 'Higher Social Media Reach', desc: '9:16 vertical video algorithms prioritize property reels on Instagram and TikTok for massive organic exposure.' }
            ].map((stat, i) => (
              <div key={i} className="bg-[#161920] p-6 rounded-2xl border border-white/5 space-y-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37] block">{stat.metric}</span>
                <h3 className="text-base font-bold text-white">{stat.label}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-light">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONVERSION CTA SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-20">
        <div className="bg-gradient-to-r from-[#141720] via-[#1A1E29] to-[#141720] rounded-3xl p-10 sm:p-16 border border-[#D4AF37]/30 text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Ready for Your Next Property Launch?</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Let's Create a Tailored Visual Media Suite for Your Listing.
            </h2>
            
            <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
              Tell us about your property and we will construct a custom package with walkthrough videos, AI visuals, and social media reels.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => {
                  onOpenDemoModal('Custom Property Concept');
                  trackEvent('demo_request_click', { source: 'demo_landing_bottom_cta' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-bold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <span>Request a Demo for My Property</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('pricing')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors"
              >
                View Packages & Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO MODAL SIMULATION */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="max-w-4xl w-full bg-[#12151C] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">{propertyName} — Walkthrough Demo</span>
              <button
                onClick={() => setActiveVideoModal(false)}
                className="text-gray-400 hover:text-white text-xs px-2.5 py-1 rounded-md bg-white/10"
              >
                Close ✕
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center relative">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Property Walkthrough Video"
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
