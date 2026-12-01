import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroThreeScene } from './HeroThreeScene';

interface HeroProps {
  onOpenDemoModal: (preselectedService?: string) => void;
  onExploreWork: () => void;
}

interface TourChapter {
  id: string;
  start: number;
  end: number;
  headline: string;
  accent: string;
  caption: string;
  showSecondaryCta?: boolean;
}

const TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'ny-skyline',
    start: 0.0,
    end: 0.14,
    headline: 'New York Estates',
    accent: 'In 4K Motion',
    caption: 'Cinematic CGI & drone walkthroughs from $200',
    showSecondaryCta: true,
  },
  {
    id: 'garden-pool',
    start: 0.14,
    end: 0.25,
    headline: 'Heated Pool',
    accent: '& Manicured Lawn',
    caption: 'Golden-hour drone sweep over private courtyard & terrace',
  },
  {
    id: 'parking-entry',
    start: 0.25,
    end: 0.36,
    headline: 'Motor Court',
    accent: '& Grand Entry',
    caption: '3-car glass garage, driveway & double doors opening inside',
  },
  {
    id: 'living-dining',
    start: 0.36,
    end: 0.54,
    headline: 'Drawing Room',
    accent: '& Formal Dining',
    caption: 'Marble foyer, hearth fireplace & 10-seat chandelier hall',
  },
  {
    id: 'chefs-kitchen',
    start: 0.54,
    end: 0.68,
    headline: 'Chef’s Kitchen',
    accent: '& Mezzanine',
    caption: 'Calacatta waterfall island & grand staircase ascent',
  },
  {
    id: 'suites-baths',
    start: 0.68,
    end: 0.87,
    headline: '5 Bedrooms',
    accent: '& 4 Spa Baths',
    caption: 'Master soaking suite, rain showers & family wing',
  },
  {
    id: 'terrace-finale',
    start: 0.87,
    end: 1.01,
    headline: 'Terrace Exit',
    accent: '& Skyline View',
    caption: 'Full-estate 4K tours & social reels ready in 24–48h',
    showSecondaryCta: true,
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

  const currentChapter =
    TOUR_CHAPTERS.find((c) => scrollProgress >= c.start && scrollProgress < c.end) ||
    TOUR_CHAPTERS[TOUR_CHAPTERS.length - 1];

  // Smooth dissolve near end of hero so transition into ambient backdrop & next section feels unbroken
  const exitVeilOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.92) / 0.08)) * 0.55;

  return (
    <section
      ref={containerRef}
      aria-label="EstateMotion Continuous 3D New York Estate Tour"
      className="relative h-[480vh] md:h-[580vh] bg-[#0B0D10]"
    >
      {/* Sticky Full-Viewport Real-Time 3D CGI Architectural Tour */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-end">
        <HeroThreeScene progress={scrollProgress} />

        {/* Smooth seamless exit blend as hero hands off to continuous page tour backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B0D10] pointer-events-none transition-opacity duration-200"
          style={{ opacity: exitVeilOpacity }}
        />

        {/* Soft bottom-edge dissolve into BeforeAfterSlider */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/35 to-transparent pointer-events-none"
        />

        {/* Minimal, Crystal-Clear Floating Typography */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-20 md:pb-14 pointer-events-none">
          <div className="max-w-lg pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChapter.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5"
              >
                <h1
                  className="font-bold text-white tracking-tight leading-[1.03] drop-shadow-[0_2px_16px_rgba(0,0,0,0.92)]"
                  style={{ fontSize: 'clamp(2.05rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
                >
                  {currentChapter.headline}{' '}
                  <span className="font-serif-editorial italic font-semibold text-[#E5C158] block sm:inline">
                    {currentChapter.accent}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-white/95 font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  {currentChapter.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 pt-5"
            >
              <button
                type="button"
                onClick={() => onOpenDemoModal('Property Walkthrough ($200)')}
                className="px-5 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs sm:text-sm transition-transform hover:scale-[1.02] flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-xl"
              >
                <span>Get Property Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {currentChapter.showSecondaryCta && (
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="px-5 py-3 rounded-lg bg-[#0B0D10]/72 hover:bg-[#13161C]/90 text-white font-semibold text-xs sm:text-sm border border-white/25 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-xl"
                >
                  <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                  <span>Explore Portfolio</span>
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
