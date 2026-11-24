import React, { useState } from 'react';
import { SOCIAL_REELS_DATA } from '../data/mockData';
import { SocialReelItem } from '../types';
import { Smartphone, Play, X, Sparkles, CheckCircle2 } from 'lucide-react';

interface SocialMediaReelsProps {
  onRequestDemo: () => void;
}

export const SocialMediaReels: React.FC<SocialMediaReelsProps> = ({ onRequestDemo }) => {
  const [activeVideo, setActiveVideo] = useState<SocialReelItem | null>(null);

  return (
    <section className="py-24 bg-slate-900 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Viral Vertical Formats</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Built for the Way People Discover Properties
          </h2>
          <p className="text-slate-400 text-lg">
            Over 70% of property discoveries happen on vertical mobile screens. Every EstateMotion video package includes 9:16 vertical reels engineered for Instagram, TikTok, and YouTube Shorts.
          </p>
        </div>

        {/* 9:16 Vertical Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {SOCIAL_REELS_DATA.map((reel) => (
            <div
              key={reel.id}
              className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-slate-900">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-amber-300 text-xs font-semibold">
                  {reel.badge}
                </div>

                {/* Duration */}
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-300 text-xs font-mono">
                  {reel.duration}
                </div>

                {/* Play Overlay Button */}
                <button
                  onClick={() => setActiveVideo(reel)}
                  className="absolute inset-0 flex items-center justify-center group-hover:bg-slate-950/30 transition-colors cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform pl-1">
                    <Play className="w-6 h-6 fill-slate-950" />
                  </div>
                </button>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-0.5">
                    {reel.format}
                  </span>
                  <h3 className="text-base font-bold text-white font-serif line-clamp-1">
                    {reel.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 space-y-3 bg-slate-950">
                <p className="text-xs text-slate-400 leading-relaxed">
                  {reel.description}
                </p>

                <button
                  onClick={() => setActiveVideo(reel)}
                  className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-300 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Preview Vertical Reel</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action Callout */}
        <div className="text-center">
          <button
            onClick={onRequestDemo}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition shadow-lg shadow-amber-500/20 cursor-pointer text-sm"
          >
            Get Social Media Reels for Your Listing
          </button>
        </div>

      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-slate-950/80 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-4 border-b border-slate-800">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                Demo Reel Preview
              </span>
              <h3 className="text-base font-bold text-white font-serif">{activeVideo.title}</h3>
            </div>

            <div className="aspect-[9/16] bg-black">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 space-y-2 text-xs text-slate-400">
              <div className="flex items-center justify-between text-slate-300 font-semibold">
                <span>Format: {activeVideo.format}</span>
                <span>Length: {activeVideo.duration}</span>
              </div>
              <p>Demo vertical reel project designed for social media discovery.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
