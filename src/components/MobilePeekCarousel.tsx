import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MobilePeekCarouselProps {
  children: React.ReactNode[];
  initialIndex?: number;
  desktopGridClassName: string;
  itemLabel?: string;
}

export const MobilePeekCarousel: React.FC<MobilePeekCarouselProps> = ({
  children,
  initialIndex,
  desktopGridClassName,
  itemLabel = 'Swipe or tap arrows to browse',
}) => {
  const count = children.length;
  const computedMid = Math.max(0, Math.floor((count - 1) / 2));
  const safeInitial =
    typeof initialIndex === 'number'
      ? Math.max(0, Math.min(initialIndex, count - 1))
      : computedMid;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hasInteractedRef = useRef<boolean>(false);
  const suppressScrollSyncRef = useRef<boolean>(false);
  const suppressTimerRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(safeInitial);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const centerIndexHorizontally = useCallback((index: number, smooth: boolean) => {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    if (!track || !slide) return;
    // Skip horizontal centering when desktop grid mode is active (>= 768px)
    if (window.innerWidth >= 768) return;

    const targetLeft = Math.max(
      0,
      slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2
    );

    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
    }
    suppressScrollSyncRef.current = true;
    suppressTimerRef.current = window.setTimeout(() => {
      suppressScrollSyncRef.current = false;
    }, smooth ? 380 : 120);

    if (!smooth) {
      const prevSnap = track.style.scrollSnapType;
      track.style.scrollSnapType = 'none';
      track.scrollLeft = targetLeft;
      requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.scrollLeft = targetLeft;
          trackRef.current.style.scrollSnapType = prevSnap;
        }
      });
    } else {
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    setActiveIndex(safeInitial);

    const alignInitial = () => {
      if (!hasInteractedRef.current && window.innerWidth < 768) {
        centerIndexHorizontally(safeInitial, false);
        setActiveIndex(safeInitial);
      }
    };

    const raf1 = requestAnimationFrame(alignInitial);
    const t1 = window.setTimeout(alignInitial, 100);
    const t2 = window.setTimeout(alignInitial, 320);

    let observer: ResizeObserver | null = null;
    if (trackRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        alignInitial();
      });
      observer.observe(trackRef.current);
    }

    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
      observer?.disconnect();
    };
  }, [safeInitial, count, centerIndexHorizontally]);

  const handleTrackScroll = () => {
    if (suppressScrollSyncRef.current || window.innerWidth >= 768) return;
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = activeIndex;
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
    hasInteractedRef.current = true;
    setHasInteracted(true);
    setActiveIndex(clamped);
    centerIndexHorizontally(clamped, true);
  };

  return (
    <div className="space-y-3">
      {/* Track Wrapper (Arrows are centered strictly along the card height!) */}
      <div className="relative md:static">
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => stepTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="md:hidden absolute left-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-[#0B0D10]/88 backdrop-blur-md border border-[#D4AF37]/55 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0D10] disabled:opacity-25 disabled:pointer-events-none flex items-center justify-center shadow-xl cursor-pointer transition-colors"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => stepTo(activeIndex + 1)}
              disabled={activeIndex === count - 1}
              className="md:hidden absolute right-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-[#0B0D10]/88 backdrop-blur-md border border-[#D4AF37]/55 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0D10] disabled:opacity-25 disabled:pointer-events-none flex items-center justify-center shadow-xl cursor-pointer transition-colors"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Single DOM List (Mobile Horizontal Peek Row -> Desktop Grid; NEVER duplicates children) */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onTouchStart={() => {
            hasInteractedRef.current = true;
            setHasInteracted(true);
          }}
          className={`-mx-4 sm:-mx-6 px-[13vw] sm:px-[19vw] pt-4 pb-2 flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar md:mx-0 md:px-0 md:py-0 md:overflow-visible md:snap-none md:grid ${desktopGridClassName}`}
        >
          {children.map((child, idx) => (
            <div
              key={idx}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="shrink-0 w-[74vw] sm:w-[62vw] max-w-[330px] snap-center flex flex-col [&>*]:w-full [&>*]:h-full md:shrink md:w-auto md:max-w-none md:snap-align-none"
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots Centered Below Cards on Mobile */}
      {count > 1 && (
        <div className="md:hidden flex flex-col items-center gap-1 pt-0.5">
          <div className="flex items-center justify-center gap-1.5">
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
          {!hasInteracted && itemLabel && (
            <span className="text-[10px] text-gray-400 tracking-wide">{itemLabel}</span>
          )}
        </div>
      )}
    </div>
  );
};
