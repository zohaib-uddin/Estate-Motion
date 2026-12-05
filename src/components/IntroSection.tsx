import React from 'react';
import { Video, Sparkles, Box, ArrowRight, Play, ShieldCheck, Film } from 'lucide-react';

interface IntroSectionProps {
  onRequestDemo: () => void;
  onExploreServices: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onRequestDemo, onExploreServices }) => {
  return (
    <section className="py-24 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800/80">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold tracking-wider uppercase">
              <Film className="w-3.5 h-3.5" />
              <span>Why EstateMotion</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Your Property Deserves More Than a Listing.{' '}
              <span className="gold-gradient-text block mt-2">It Deserves Motion.</span>
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed">
              Standard real estate photography is no longer enough to capture buyer attention in today’s high-speed digital market. Modern homebuyers and guests expect immersive, cinematic video walkthroughs and hyper-realistic visual presentations that evoke real emotion.
            </p>

            <p className="text-slate-400 text-base leading-relaxed">
              At <strong className="text-white">EstateMotion</strong>, we bridge the gap between high-end Hollywood film editing and cutting-edge spatial AI technology. We help real estate agents, Airbnb hosts, land brokers, and luxury property sellers showcase their spaces with fluid 4K video tours, virtual staging, and high-converting social media reels.
            </p>

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Cinematic Tours</h4>
                  <p className="text-xs text-slate-400 mt-1">4K Walkthrough Videos</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">AI Visuals</h4>
                  <p className="text-xs text-slate-400 mt-1">Virtual Staging & Dusk</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">3D Floor Plans</h4>
                  <p className="text-xs text-slate-400 mt-1">Dimensional Spatial Layouts</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onRequestDemo}
                className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Request a Property Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreServices}
                className="px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition flex items-center gap-2 cursor-pointer"
              >
                <span>Explore All Services</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Feature Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="EstateMotion AI Walkthrough Production"
                className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Floating Badge */}
              <div className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-amber-300 text-xs font-semibold flex items-center gap-2 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>AI + Human Direction</span>
              </div>

              {/* Bottom Card Content */}
              <div className="absolute bottom-6 left-6 right-6 space-y-3 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800">
                <div className="flex items-center justify-between text-xs text-amber-400 font-semibold uppercase tracking-wider">
                  <span>Demo Showcase Preview</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">4K Ultra HD</span>
                </div>
                <h3 className="text-lg font-bold text-white font-serif">
                  The Bellevue Architectural Residence
                </h3>
                <p className="text-xs text-slate-300">
                  Transformed 24 raw interior photos into an uninterrupted 60-second motion walkthrough with custom score & twilight exterior glow.
                </p>
                <div className="pt-1 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>12–15 Hour Express Delivery Guarantee</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
