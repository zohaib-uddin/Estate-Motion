import React from 'react';

interface EstateMotionLogoProps {
  variant?: 'navbar' | 'footer' | 'watermark' | 'endcard';
  aspectRatio?: '16:9' | '9:16';
  compact?: boolean;
  className?: string;
}

export const EstateMotionLogo: React.FC<EstateMotionLogoProps> = ({
  variant = 'navbar',
  compact = false,
  className = '',
}) => {
  if (variant === 'watermark') {
    return (
      <span
        className={`pointer-events-none select-none inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-lg bg-[#0B0D10]/45 backdrop-blur-[2px] border border-white/15 shadow-lg ${className}`}
      >
        <svg viewBox="0 0 36 36" className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="emGoldWatermark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#AA820A" />
            </linearGradient>
          </defs>
          <path
            d="M5 16.5L18 6L31 16.5V29C31 29.5523 30.5523 30 30 30H6C5.44772 30 5 29.5523 5 29V16.5Z"
            stroke="url(#emGoldWatermark)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 18L18 12L25.5 18"
            stroke="#FFFFFF"
            strokeOpacity="0.9"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 18.5L22.5 22.5L15.5 26.5V18.5Z" fill="url(#emGoldWatermark)" />
        </svg>
        <span className="text-[11px] sm:text-xs font-bold tracking-tight text-white/95 whitespace-nowrap">
          Estate<span className="text-[#D4AF37]">Motion</span>
        </span>
      </span>
    );
  }

  if (variant === 'endcard') {
    return (
      <div
        className={`pointer-events-none select-none flex flex-col items-center justify-center text-center px-4 ${className}`}
      >
        <div className="relative flex flex-col items-center gap-2.5">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-[#D4AF37]/20 blur-xl" />
            <svg
              viewBox="0 0 64 64"
              className={`relative ${compact ? 'w-11 h-11' : 'w-14 h-14'}`}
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

          <div
            className={`font-extrabold tracking-[0.08em] text-white ${
              compact ? 'text-lg sm:text-xl' : 'text-2xl'
            }`}
          >
            Estate<span className="text-[#D4AF37]">Motion</span>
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
