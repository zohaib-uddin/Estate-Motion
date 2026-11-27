import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, ChevronDown, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroThreeScene } from './HeroThreeScene';

interface HeroProps {
  onOpenDemoModal: (preselectedService?: string) => void;
  onExploreWork: () => void;
}

interface HeroChapter {
  index: string;
  label: string;
  headline: string;
  highlight: string;
  description: string;
  metric: string;
}

const HERO_CHAPTERS: HeroChapter[] = [
  {
    index: '01',
    label: 'Aerial Approach',
    headline: 'Make Your Property',
    highlight: 'Impossible to Ignore.',
    description:
      'Cinematic 4K property walkthroughs, AI virtual staging, and aerial tours built to turn passive online browsers into serious buyers.',
    metric: 'Starting at $200 / property · 24–48h Delivery',
  },
  {
    index: '02',
    label: '4K Walkthroughs',
    headline: 'Fluid Drone & Steadicam',
    highlight: 'Motion Synthesis.',
    description:
      'Turn existing listing photos or raw footage into continuous architectural tours with warm twilight grading and licensed scoring.',
    metric: '403% More Inquiries on Video Listings',
  },
  {
    index: '03',
    label: 'Virtual Staging',
    headline: 'Vacant Rooms to',
    highlight: 'Editorial Interiors.',
    description:
      'Day-to-dusk sky conversions and generative interior furnishing that preserve exact architectural lines while evoking lifestyle value.',
    metric: '82% Higher Buyer Click-Through Rate',
  },
  {
    index: '04',
    label: '3D & Social Reels',
    headline: 'Every Format for',
    highlight: 'MLS, Airbnb & Reels.',
    description:
      'Delivered in widescreen 16:9 for Zillow & MLS alongside 9:16 vertical reels engineered for Instagram, TikTok, and YouTube Shorts.',
    metric: 'Full Commercial Usage Rights Included',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal, onExploreWork }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      ticking = false;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollableDistance = el.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) {
        setScrollProgress(0);
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      setScrollProgress(scrolled / scrollableDistance);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const activeStageIndex = Math.min(
    HERO_CHAPTERS.length - 1,
    Math.floor(scrollProgress * HERO_CHAPTERS.length)
  );
  const currentChapter = HERO_CHAPTERS[activeStageIndex];

  const jumpToStage = (stageIndex: number) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    const containerTop = el.offsetTop;
    const targetFraction = (stageIndex + 0.15) / HERO_CHAPTERS.length;
    const targetY = containerTop + scrollableDistance * Math.min(targetFraction, 0.96);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const skipHeroToContent = () => {
    const el = containerRef.current;
    if (!el) return;
    const targetY = el.offsetTop + el.offsetHeight - 40;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      aria-label="EstateMotion 3D Property Showcase"
      className="relative h-[260vh] md:h-[320vh] bg-[#0B0D10]"
    >
      {/* Sticky Full-Viewport 3D Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Three.js Architectural Estate & Drone Scene */}
        <HeroThreeScene progress={scrollProgress} />

        {/* Foreground Content Overlay (Left-aligned editorial copy keeping 3D centerpiece unobstructed) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 my-auto pointer-events-none">
          <div className="max-w-xl lg:max-w-2xl space-y-5 pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChapter.index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-[#D4AF37] font-semibold">
                  <span className="tabular-nums">Chapter {currentChapter.index}</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>{currentChapter.label}</span>
                </div>

                <h1
                  className="font-bold text-white tracking-tight leading-[1.06]"
                  style={{ fontSize: 'clamp(2rem, 4.4vw, 3.9rem)', textWrap: 'balance' }}
                >
                  {currentChapter.headline}{' '}
                  <span className="font-serif-editorial italic font-normal text-[#D4AF37] block sm:inline">
                    {currentChapter.highlight}
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed max-w-xl">
                  {currentChapter.description}
                </p>

                <p className="text-xs sm:text-sm text-gray-400 font-medium tabular-nums">
                  {currentChapter.metric}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenDemoModal('Property Walkthrough ($200)')}
                className="px-6 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Get a Property Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="px-6 py-3.5 rounded-lg bg-[#13161C]/90 hover:bg-[#1C2029] text-white font-medium text-sm border border-white/15 transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                <span>Explore Portfolio</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Compact Flight Progress & Chapter Dock (Single Horizontal Dock) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pb-6 sm:pb-8">
          <div className="bg-[#13161C]/90 border border-white/10 rounded-xl px-4 py-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Chapter Stepper Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {HERO_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={ch.index}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#0B0D10] font-semibold'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="font-mono tabular-nums">{ch.index}</span>
                    <span className="hidden sm:inline">{ch.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Progress Bar & Next / Skip Controls */}
            <div className="flex items-center justify-between md:justify-end gap-4">
              <div className="flex items-center gap-2.5 flex-1 md:flex-initial">
                <span className="text-[11px] text-gray-400 whitespace-nowrap hidden sm:inline">
                  Scroll to Fly Over
                </span>
                <div className="w-24 sm:w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4AF37] transition-transform duration-150 origin-left"
                    style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeStageIndex < HERO_CHAPTERS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => jumpToStage(activeStageIndex + 1)}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <span>Next View</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={skipHeroToContent}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-[#D4AF37] flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Below</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
