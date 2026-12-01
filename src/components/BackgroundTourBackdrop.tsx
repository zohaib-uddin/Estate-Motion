import React, { useEffect, useState } from 'react';
import { MANSION_TOUR_FRAMES } from '../data/assets';

interface BackgroundTourBackdropProps {
  isHome: boolean;
}

export const BackgroundTourBackdrop: React.FC<BackgroundTourBackdropProps> = ({ isHome }) => {
  const [autoIndex, setAutoIndex] = useState(0);
  const [scrollOffsetIndex, setScrollOffsetIndex] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [visible, setVisible] = useState(!isHome);

  // Subtle self-advancing continuous luxury drone/walkthrough cycle across all pages
  useEffect(() => {
    const timer = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % MANSION_TOUR_FRAMES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;

      if (isHome) {
        // Begin softly appearing during final 15% of Hero runway so there is no dead break
        const heroApproxHeight = vh * (window.innerWidth >= 768 ? 5.8 : 4.8);
        const revealThreshold = Math.max(heroApproxHeight - vh * 1.45, vh * 1.8);
        setVisible(y >= revealThreshold);
      } else {
        setVisible(true);
      }

      const docHeight = Math.max(document.documentElement.scrollHeight - vh, 1);
      const ratio = Math.min(Math.max(y / docHeight, 0), 0.999);
      setScrollOffsetIndex(Math.floor(ratio * MANSION_TOUR_FRAMES.length));
      setParallaxY(Math.round((ratio - 0.5) * -28));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isHome]);

  const activeIndex = (autoIndex + scrollOffsetIndex) % MANSION_TOUR_FRAMES.length;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-1000 overflow-hidden ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
      >
        {MANSION_TOUR_FRAMES.map((frame, idx) => (
          <img
            key={frame}
            src={frame}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms] animate-tour-drift ${
              idx === activeIndex ? 'opacity-26' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Subtle atmospheric dark veil so text, cards, and UI remain razor sharp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10]/82 via-[#0B0D10]/74 to-[#0B0D10]/88" />
    </div>
  );
};
