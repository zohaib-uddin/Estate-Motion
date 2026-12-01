import React, { useState } from 'react';
import { BEFORE_AFTER_PAIRS } from '../../data/mockData';
import { Sliders, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

interface BeforeAfterShowcaseSectionProps {
  onRequestDemo: () => void;
}

export const BeforeAfterShowcaseSection: React.FC<BeforeAfterShowcaseSectionProps> = ({ onRequestDemo }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(50);

  const activePair = BEFORE_AFTER_PAIRS[activeTab];

  return (
    <section className="py-20 bg-[#0B0D10]/74 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5" />
            <span>THE TRANSFORMATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            Original vs. EstateMotion Concept
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Drag the slider to see how AI virtual staging, day-to-dusk twilight conversions, and aerial boundary overlays turn standard property imagery into high-impact listing visuals.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {BEFORE_AFTER_PAIRS.map((pair, idx) => (
            <button
              key={pair.id}
              onClick={() => {
                setActiveTab(idx);
                setSliderPos(50);
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20 scale-105'
                  : 'bg-[#161920] text-gray-300 hover:text-white border border-white/10'
              }`}
            >
              {pair.category}: {pair.title.split(' to ')[0]}
            </button>
          ))}
        </div>

        {/* Interactive Draggable Slider Canvas */}
        <div className="bg-[#161920] rounded-3xl p-4 sm:p-6 border border-[#D4AF37]/30 shadow-2xl max-w-5xl mx-auto">
          
          <div className="relative h-80 sm:h-[480px] rounded-2xl overflow-hidden border border-white/10 select-none">
            
            {/* After Image (Background) */}
            <img
              src={activePair.afterImage}
              alt={activePair.afterLabel}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-black/85 px-3 py-1.5 rounded-lg text-xs font-bold text-[#D4AF37] border border-[#D4AF37]/40 backdrop-blur-md flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>ESTATEMOTION CONCEPT</span>
            </div>

            {/* Before Image (Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={activePair.beforeImage}
                alt={activePair.beforeLabel}
                className="absolute top-0 left-0 h-full max-w-none object-cover"
                style={{ width: '100%', height: '100%' }}
              />
              <div className="absolute top-4 left-4 bg-black/85 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-300 border border-white/20 backdrop-blur-md">
                ORIGINAL PHOTO
              </div>
            </div>

            {/* Draggable Divider Bar */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] cursor-ew-resize shadow-2xl z-10"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-extrabold text-sm shadow-2xl border-2 border-black">
                ↔
              </div>
            </div>

            {/* Hidden Input Range for Touch & Mouse Control */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              aria-label="Before and after slider"
            />

          </div>

          {/* Pair Details & Stats Notice */}
          <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0B0D10] border border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white font-serif">{activePair.title}</h3>
              <p className="text-xs text-gray-400 mt-1">{activePair.description}</p>
            </div>

            <button
              onClick={onRequestDemo}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-extrabold text-xs hover:brightness-110 transition flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Get Similar Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
