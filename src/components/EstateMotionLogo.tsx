import React from 'react';

interface EstateMotionLogoProps {
  variant?: 'navbar' | 'footer' | 'watermark' | 'endcard';
  aspectRatio?: '16:9' | '9:16';
  className?: string;
}

export const EstateMotionLogo: React.FC<EstateMotionLogoProps> = ({
  variant = 'navbar',
  aspectRatio = '16:9',
  className = '',
}) => {
  if (variant === 'watermark') {
    const isPortrait = aspectRatio === '9:16';
    return (
      <div
        className={`pointer-events-none select-none flex flex-col items-center justify-center ${className}`}
        style={{
          filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.72))',
        }}
        aria-hidden="true"
      >
        <div
          className={`flex items-center gap-2 ${
            isPortrait ? 'scale-90' : 'scale-100'
          }`}
        >
          <svg
            viewBox="0 0 44 44"
            className={`${isPortrait ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'} shrink-0 opacity-85`}
            fill="none"
          >
            <defs>
              <linearGradient id="emGoldWm" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#9E7B16" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {/* Outer architectural frame */}
            <path
              d="M6 20L22 7L38 20V36C38 37.1046 37.1046 38 36 38H8C6.89543 38 6 37.1046 6 36V20Z"
              stroke="url(#emGoldWm)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Inner roof chevron */}
            <path
              d="M12.5 22.5L22 14.5L31.5 22.5"
              stroke="white"
              strokeOpacity="0.82"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Motion play prism */}
            <path
              d="M19 22.5L27 27L19 31.5V22.5Z"
              fill="url(#emGoldWm)"
            />
          </svg>

          <div className="flex flex-col leading-none">
            <span
              className={`font-bold tracking-[0.06em] text-white/85 ${
                isPortrait ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
              }`}
            >
              Estate<span className="text-[#E5C158]">Motion</span>
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.26em] text-white/60 mt-0.5">
              Walkthrough Studio
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'endcard') {
    const isPortrait = aspectRatio === '9:16';
    return (
      <div
        className={`pointer-events-none select-none flex flex-col items-center justify-center text-center px-6 ${className}`}
      >
        <div className="relative flex flex-col items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-[#D4AF37]/20 blur-xl" />
            <svg
              viewBox="0 0 64 64"
              className={`relative ${isPortrait ? 'w-12 h-12' : 'w-14 h-14 sm:w-16 sm:h-16'}`}
              fill="none"
            >
              <defs>
                <linearGradient id="emGoldEnd" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF3C4" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#AA820A" />
                </linearGradient>
              </defs>
              <rect
                x="3"
                y="3"
                width="58"
                height="58"
                rx="16"
                fill="#0B0D10"
                fillOpacity="0.88"
                stroke="url(#emGoldEnd)"
                strokeWidth="2"
              />
              <path
                d="M14 29L32 14L50 29V48C50 49.1046 49.1046 50 48 50H16C14.8954 50 14 49.1046 14 48V29Z"
                stroke="url(#emGoldEnd)"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M21 31L32 22L43 31"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M27.5 32.5L38.5 38.5L27.5 44.5V32.5Z" fill="url(#emGoldEnd)" />
            </svg>
          </div>

          <div className="space-y-1">
            <div
              className={`font-extrabold tracking-[0.08em] text-white ${
                isPortrait ? 'text-xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              Estate<span className="text-[#D4AF37]">Motion</span>
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF37]/90 font-semibold">
              4K Property Walkthroughs &amp; Staging
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Navbar & Footer crisp mark
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="w-9 h-9 rounded-xl bg-[#13161C] border border-[#D4AF37]/45 flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(212,175,55,0.14)]">
        <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="emGoldBrand" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#AA820A" />
            </linearGradient>
          </defs>
          <path
            d="M5 16.5L18 6L31 16.5V29C31 29.5523 30.5523 30 30 30H6C5.44772 30 5 29.5523 5 29V16.5Z"
            stroke="url(#emGoldBrand)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 18L18 12L25.5 18"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 18.5L22.5 22.5L15.5 26.5V18.5Z" fill="url(#emGoldBrand)" />
        </svg>
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
          Estate<span className="text-[#D4AF37]">Motion</span>
        </span>
        {variant === 'footer' && (
          <span className="text-[9px] uppercase tracking-[0.22em] text-gray-400 mt-0.5">
            Real Estate Media Studio
          </span>
        )}
      </span>
    </span>
  );
};
