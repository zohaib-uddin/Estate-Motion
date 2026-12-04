import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MobilePeekCarouselProps {
  children: React.ReactNode[];
  initialIndex?: number;
  desktopGridClassName: string;
  itemLabel?: string;
}

export const MobilePeekCarousel: React.FC<MobilePeekCarouselProps> = ({
  children,
  initialIndex = 1,
  desktopGridClassName,
  itemLabel = 'Swipe or tap arrows to browse',
}) => {
  const count = children.length;
  const safeInitial = Math.max(0, Math.min(initialIndex, count - 1));
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(safeInitial);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const centerIndexHorizontally = (index: number, smooth: boolean) => {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    if (!track || !slide) return;
    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? 'smooth' : 'auto',
    });
  };

  useEffect(() => {
    // Center the initial middle card horizontally without scrolling the page vertically
    const raf1 = requestAnimationFrame(() => {
      centerIndexHorizontally(safeInitial, false);
    });
    const timer = window.setTimeout(() => {
      centerIndexHorizontally(safeInitial, false);
    }, 120);
    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(timer);
    };
  }, [safeInitial, count]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(trackCenter - slideCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  const stepTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(nextIdx, count - 1));
    setHasInteracted(true);
    setActiveIndex(clamped);
    centerIndexHorizontally(clamped, true);
  };

  return (
    <>
      {/* Mobile / Small Tablet Horizontal Peek Row (< 768px) */}
      <div className="md:hidden space-y-4">
        <div className="relative -mx-4 sm:-mx-6">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onTouchStart={() => setHasInteracted(true)}
            className="relative flex items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-[13vw] sm:px-[19vw] py-1"
          >
            {children.map((child, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className="shrink-0 w-[74vw] sm:w-[62vw] max-w-[330px] snap-center flex flex-col [&>*]:w-full [&>*]:h-full"
              >
                {child}
              </div>
            ))}
          </div>
        </div>

        {/* Left/Right Navigation Controls & Indicator */}
        {count > 1 && (
          <div className="flex items-center justify-between gap-3 px-1">
            <button
              type="button"
              onClick={() => stepTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="w-9 h-9 rounded-full bg-[#13161C] border border-white/15 hover:border-[#D4AF37]/60 text-white disabled:opacity-35 flex items-center justify-center cursor-pointer transition-colors shrink-0"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4 text-[#D4AF37]" />
            </button>

            <div className="flex flex-col items-center gap-1.5 min-w-0">
              <div className="flex items-center gap-1.5">
                {children.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => stepTo(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-5 bg-[#D4AF37]'
                        : 'w-1.5 bg-white/25 hover:bg-white/45'
                    }`}
                    aria-label={`Go to card ${idx + 1}`}
                  />
                ))}
              </div>
              {!hasInteracted && (
                <span className="text-[11px] text-gray-400 flex items-center gap-1 truncate">
                  <ChevronLeft className="w-3 h-3 text-[#D4AF37]" />
                  <span>{itemLabel}</span>
                  <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => stepTo(activeIndex + 1)}
              disabled={activeIndex === count - 1}
              className="w-9 h-9 rounded-full bg-[#13161C] border border-white/15 hover:border-[#D4AF37]/60 text-white disabled:opacity-35 flex items-center justify-center cursor-pointer transition-colors shrink-0"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        )}
      </div>

      {/* Tablet / Desktop Grid (>= 768px) — Unchanged */}
      <div className={`hidden md:grid ${desktopGridClassName}`}>{children}</div>
    </>
  );
};
