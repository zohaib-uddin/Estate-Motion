import React, { useState } from 'react';
import { Smartphone, Play, X, Sparkles } from 'lucide-react';
import { SOCIAL_REELS_DATA } from '../../data/mockData';
import { VIDEO_LINKS } from '../../data/videoConfig';
import { getCachedVideoUrl } from '../../utils/videoCache';
import { SocialReelItem } from '../../types';
import { CinematicVideoPlayer } from '../CinematicVideoPlayer';
import { LOCAL_ASSETS } from '../../data/assets';

interface SocialReelsShowcaseProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const SocialReelsShowcase: React.FC<SocialReelsShowcaseProps> = ({ onRequestDemo }) => {
  const [activeReelModal, setActiveReelModal] = useState<SocialReelItem | null>(null);

  const getReelUrl = (reel: SocialReelItem) => {
    const entry = VIDEO_LINKS.socialReels[reel.id as keyof typeof VIDEO_LINKS.socialReels];
    if (!entry) return reel.videoUrl || '';
    return (
      getCachedVideoUrl(entry.id, entry.verticalUrl, true) ||
      getCachedVideoUrl(entry.id, entry.landscapeUrl, false)
    );
  };

  return (
    <section
      onContextMenu={(e) => e.preventDefault()}
      className="py-16 sm:py-20 bg-[#0B0D10]/74 border-t border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Built for Vertical Feeds</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Short-Form Property Reels (9:16)
          </h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base">
            Every walkthrough package includes a 9:16 vertical reel ready for Instagram, TikTok, and Shorts. Click any reel to preview or expand.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {SOCIAL_REELS_DATA.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReelModal(reel)}
              className="group bg-[#13161C] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col cursor-pointer protected-media"
            >
              <div className="relative aspect-[9/16] w-full bg-black overflow-hidden">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13161C] via-transparent to-black/40" />

                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded bg-[#0B0D10]/85 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase">
                    {reel.duration}
                  </span>
                </div>

                <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#D4AF37] text-[#0B0D10] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-[#0B0D10] ml-0.5" />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
                    {reel.format}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition mt-0.5">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] mt-1 line-clamp-2">{reel.description}</p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveReelModal(reel);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#0B0D10] group-hover:bg-[#D4AF37] group-hover:text-[#0B0D10] text-white text-xs font-bold border border-white/10 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Play 9:16 Reel</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compact 9:16 Modal — Strictly Below Navbar & Above Footer */}
      {activeReelModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center px-3 sm:px-6 pt-20 pb-20 md:pt-24 md:pb-12 bg-black/92 backdrop-blur-md"
          onClick={() => setActiveReelModal(null)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="relative w-full max-w-lg sm:max-w-xl max-h-full flex flex-col bg-[#13161C] rounded-2xl sm:rounded-3xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-4 py-3 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#D4AF37] uppercase truncate">
                {activeReelModal.title}
              </span>
              <button
                type="button"
                onClick={() => setActiveReelModal(null)}
                className="p-2 rounded-lg bg-white/10 text-gray-200 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close reel modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto em-modal-scroll p-2 sm:p-3 bg-[#0B0D10]">
              <CinematicVideoPlayer
                title={activeReelModal.title}
                poster={activeReelModal.thumbnail}
                videoUrl={getReelUrl(activeReelModal)}
                aspectRatio="9:16"
                slides={[
                  activeReelModal.thumbnail,
                  LOCAL_ASSETS.luxuryVillaTwilight,
                  LOCAL_ASSETS.modernLivingStaged,
                ]}
                autoPlay
                initialMuted={false}
                isExpandedModal
              />
            </div>

            <div className="shrink-0 p-3.5 bg-[#0B0D10] border-t border-white/10 space-y-2.5">
              <p className="text-xs text-[#9CA3AF] line-clamp-2">{activeReelModal.description}</p>
              <button
                type="button"
                onClick={() => {
                  const r = activeReelModal;
                  setActiveReelModal(null);
                  onRequestDemo(`Short-Form Property Reels - ${r.title}`);
                }}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Request Reel Demo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
