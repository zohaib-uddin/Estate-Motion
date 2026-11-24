import React, { useState } from 'react';
import { Smartphone, Play, ShieldCheck, X, Sparkles, ArrowRight } from 'lucide-react';
import { SOCIAL_REELS_DATA } from '../../data/mockData';
import { SocialReelItem } from '../../types';

interface SocialReelsShowcaseProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const SocialReelsShowcase: React.FC<SocialReelsShowcaseProps> = ({ onRequestDemo }) => {
  const [activeReelModal, setActiveReelModal] = useState<SocialReelItem | null>(null);

  return (
    <section className="py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Smartphone className="w-3.5 h-3.5" />
            <span>BUILT FOR THE FEED</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            Short-Form Vertical Property Reels (9:16)
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            High-impact vertical video teasers designed for Instagram Reels, TikTok, and YouTube Shorts algorithms.
          </p>
        </div>

        {/* 9:16 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {SOCIAL_REELS_DATA.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReelModal(reel)}
              className="group bg-[#161920] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/15 flex flex-col cursor-pointer"
            >
              {/* 9:16 Vertical Video Frame */}
              <div className="relative aspect-[9/16] w-full bg-black overflow-hidden">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded bg-black/80 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase backdrop-blur-md">
                    {reel.duration}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#161920]/80 border border-white/10 text-white text-[10px] font-bold uppercase backdrop-blur-md">
                    REEL
                  </span>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-black ml-0.5" />
                </div>
              </div>

              {/* Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">{reel.format}</span>
                  <h3 className="text-base font-bold text-white font-serif group-hover:text-[#D4AF37] transition">{reel.title}</h3>
                  <p className="text-xs text-gray-300 mt-1 line-clamp-2">{reel.description}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveReelModal(reel);
                  }}
                  className="w-full py-2.5 rounded-xl bg-white/5 group-hover:bg-[#D4AF37] group-hover:text-black text-gray-200 text-xs font-bold border border-white/10 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Preview 9:16 Reel</span>
                  <Play className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Reel Modal Player */}
      {activeReelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-sm bg-[#161920] rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
            
            <div className="p-4 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold text-[#D4AF37] uppercase">{activeReelModal.title}</span>
              <button
                onClick={() => setActiveReelModal(null)}
                className="p-1 rounded-lg bg-white/10 text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[9/16] bg-black">
              <video
                src={activeReelModal.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
                poster={activeReelModal.thumbnail}
              />
            </div>

            <div className="p-4 bg-[#0B0D10] border-t border-white/10 space-y-3">
              <p className="text-xs text-gray-300">{activeReelModal.description}</p>
              <button
                onClick={() => {
                  const r = activeReelModal;
                  setActiveReelModal(null);
                  onRequestDemo(`Short-Form Property Reels - ${r.title}`);
                }}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37] text-black font-extrabold text-xs hover:brightness-110 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Request Reel Demo</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
