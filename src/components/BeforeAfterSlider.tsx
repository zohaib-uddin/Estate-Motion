import React, { useState } from 'react';
import { BEFORE_AFTER_PAIRS } from '../data/mockData';
import { Sliders, Sparkles, TrendingUp, Info } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [selectedPairIndex, setSelectedPairIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100

  const currentPair = BEFORE_AFTER_PAIRS[selectedPairIndex];

  return (
    <section className="py-20 bg-[#0B0D10] relative border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sliders className="w-3.5 h-3.5" />
            <span>VISUAL TRANSFORMATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Standard Listing vs. <span className="text-[#D4AF37]">EstateMotion</span> Presentation
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Drag the slider below to see how our AI visual enhancement and virtual staging turn ordinary property photos into captivating listing assets.
          </p>
        </div>

        {/* Tab Controls for Different Comparisons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {BEFORE_AFTER_PAIRS.map((pair, idx) => (
            <button
              key={pair.id}
              onClick={() => {
                setSelectedPairIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedPairIndex === idx
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
                  : 'bg-[#161920] text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {pair.category}: {pair.title.split(' to ')[0]}
            </button>
          ))}
        </div>

        {/* Interactive Before/After Container */}
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-[#161920] border border-white/10 p-2 sm:p-4 shadow-2xl relative">
          
          <div className="relative h-[380px] sm:h-[500px] w-full rounded-2xl overflow-hidden select-none">
            
            {/* After Image (Full width background) */}
            <img
              src={currentPair.afterImage}
              alt={currentPair.afterLabel}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            
            {/* After Badge (Top Right) */}
            <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-black/80 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentPair.afterLabel}</span>
            </div>

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentPair.beforeImage}
                alt={currentPair.beforeLabel}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  width: '100%',
                  maxWidth: 'none',
                  // Ensure the before image matches dimensions exactly
                  minWidth: '100%'
                }}
              />
              {/* Before Badge (Top Left) */}
              <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-black/80 border border-white/20 text-gray-300 text-xs font-bold backdrop-blur-md">
                <span>{currentPair.beforeLabel}</span>
              </div>
            </div>

            {/* Vertical Divider Line */}
            <div
              className="absolute top-0 bottom-0 z-30 w-1 bg-[#D4AF37] shadow-[0_0_15px_#D4AF37] pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Drag Handle Button */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#D4AF37] border-2 border-black flex items-center justify-center text-black shadow-xl">
                <Sliders className="w-4 h-4" />
              </div>
            </div>

            {/* Range Input Slider (Invisible over top for easy drag/touch) */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 z-40 cursor-ew-resize"
              aria-label="Before and after image comparison slider"
            />

          </div>

          {/* Description & Impact Metric */}
          <div className="mt-4 p-4 rounded-xl bg-[#0B0D10]/80 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-white text-base font-bold flex items-center gap-2">
                <span>{currentPair.title}</span>
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                {currentPair.description}
              </p>
            </div>
            
            <div className="shrink-0 px-4 py-2.5 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center gap-2 text-[#D4AF37] text-xs font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>{currentPair.statsNotice}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
