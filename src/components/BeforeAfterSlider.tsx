import React, { useState } from 'react';
import { BEFORE_AFTER_PAIRS } from '../data/mockData';
import { Sliders, TrendingUp } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [selectedPairIndex, setSelectedPairIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const currentPair = BEFORE_AFTER_PAIRS[selectedPairIndex];

  return (
    <section className="py-20 bg-[#0B0D10] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
              Visual Transformation
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Raw Photo vs. <span className="text-[#D4AF37]">EstateMotion</span> Finish
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl">
              Drag the slider to compare vacant or midday photos against our AI virtual staging and twilight conversions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#13161C] p-1 rounded-lg border border-white/10">
            {BEFORE_AFTER_PAIRS.map((pair, idx) => (
              <button
                type="button"
                key={pair.id}
                onClick={() => {
                  setSelectedPairIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedPairIndex === idx
                    ? 'bg-[#D4AF37] text-[#0B0D10] font-semibold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {pair.category}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden bg-[#13161C] border border-white/10 p-3 sm:p-4">
          <div className="relative h-[300px] sm:h-[460px] lg:h-[520px] w-full rounded-xl overflow-hidden select-none bg-[#0B0D10]">
            {/* After Image */}
            <img
              src={currentPair.afterImage}
              alt={currentPair.afterLabel}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded bg-[#0B0D10]/85 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold">
              {currentPair.afterLabel}
            </div>

            {/* Before Image */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentPair.beforeImage}
                alt={currentPair.beforeLabel}
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ minWidth: '100%' }}
              />
              <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded bg-[#0B0D10]/85 border border-white/15 text-gray-200 text-xs font-semibold">
                {currentPair.beforeLabel}
              </div>
            </div>

            {/* Divider */}
            <div
              className="absolute top-0 bottom-0 z-30 w-0.5 bg-[#D4AF37] pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#D4AF37] border-2 border-[#0B0D10] flex items-center justify-center text-[#0B0D10] shadow-lg">
                <Sliders className="w-4 h-4" />
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 z-40 cursor-ew-resize"
              aria-label="Before and after comparison slider"
            />
          </div>

          <div className="mt-4 pt-3 flex flex-col md:flex-row md:items-center justify-between gap-3 px-1">
            <div>
              <h3 className="text-white text-sm sm:text-base font-bold">
                {currentPair.title}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                {currentPair.description}
              </p>
            </div>

            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold shrink-0 tabular-nums">
              <TrendingUp className="w-4 h-4" />
              <span>{currentPair.statsNotice}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
