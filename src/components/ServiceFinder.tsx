import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, ArrowRight, Sparkles, Filter } from 'lucide-react';

interface ServiceFinderProps {
  onRequestDemo: (serviceName?: string) => void;
}

const PROPERTY_MARKET_OPTIONS = [
  { id: 'home', label: 'Single Family Home' },
  { id: 'luxury', label: 'Luxury Estate ($1M+)' },
  { id: 'airbnb', label: 'Airbnb / Vacation Rental' },
  { id: 'land', label: 'Land & Acreage Parcel' },
  { id: 'rental', label: 'Long-term Rental / Multi-family' },
  { id: 'development', label: 'Unbuilt / New Development' },
  { id: 'multiple', label: 'Multiple Listings Portfolio' },
];

const CONTENT_GOAL_OPTIONS = [
  { id: 'walkthrough', label: 'Cinematic Property Walkthrough' },
  { id: 'ai-video', label: 'Fast AI Video From Photos' },
  { id: 'images', label: 'Twilight & Enhanced Photos' },
  { id: 'staging', label: 'Virtual Furniture Staging' },
  { id: 'social', label: 'Short Vertical Social Reels' },
  { id: '3d', label: '3D Layout & Floor Plan Visualization' },
  { id: 'complete', label: 'Complete Media Package' },
];

// Map of recommendations based on user selections
const RECOMMENDATIONS_MAP: Record<string, { title: string; desc: string; service: string }[]> = {
  home: [
    { title: 'AI Property Walkthrough Video', desc: 'Communicates layout and flow for residential buyers.', service: 'Property Walkthrough Videos' },
    { title: 'Virtual Staging', desc: 'Populates empty or outdated living rooms.', service: 'Virtual Staging' }
  ],
  luxury: [
    { title: 'Property Walkthrough Videos', desc: 'Cinematic 4K storytelling capturing estate prestige.', service: 'Property Walkthrough Videos' },
    { title: 'AI Property Images & Twilight', desc: 'Dusk hero cover shots to drive click-throughs.', service: 'AI Property Images' }
  ],
  airbnb: [
    { title: 'Airbnb Media Kit & Social Reels', desc: 'Showcase amenities (pool, hot tub, outdoor lounge).', service: 'Property Social Reels' },
    { title: 'AI Property Videos', desc: 'Fast motion clips from existing guest photos.', service: 'AI Property Videos' }
  ],
  land: [
    { title: 'Land Tours & Aerial Flyovers', desc: 'Topography and boundary line graphics.', service: 'Land Tours' }
  ],
  rental: [
    { title: 'Walkthrough Videos', desc: 'Fast digital tours reducing unnecessary in-person showings.', service: 'Property Walkthrough Videos' }
  ],
  development: [
    { title: '3D Property Visualization', desc: 'Helps buyers see unbuilt construction concepts.', service: '3D Property Visualization' }
  ],
  multiple: [
    { title: 'Custom Property Media Suite', desc: 'Bespoke combination media package for agencies.', service: 'Custom Property Media' }
  ]
};

export const ServiceFinder: React.FC<ServiceFinderProps> = ({ onRequestDemo }) => {
  const [selectedProperty, setSelectedProperty] = useState<string>('home');
  const [selectedGoal, setSelectedGoal] = useState<string>('walkthrough');

  const activeRecommendations = RECOMMENDATIONS_MAP[selectedProperty] || RECOMMENDATIONS_MAP['home'];

  return (
    <section className="py-10 sm:py-20 bg-[#0B0D10] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>INTERACTIVE FINDER</span>
          </div>
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif leading-tight">
            Not Sure What Your Property Needs?
          </h2>
          <p className="text-gray-300 text-xs sm:text-base lg:text-lg">
            Answer two quick questions below to see our recommended property media solution instantly.
          </p>
        </div>

        {/* Finder Controls Container */}
        <div className="bg-[#0F1115] rounded-xl sm:rounded-3xl border border-white/10 p-3.5 sm:p-8 lg:p-10 space-y-4 sm:space-y-8 shadow-2xl">
          
          {/* Step 1: What are you marketing? */}
          <div className="space-y-2.5 sm:space-y-4">
            <div className="flex items-center gap-2 text-[11px] sm:text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4AF37] text-black flex items-center justify-center text-[10px] sm:text-xs font-extrabold shrink-0">1</span>
              <span>What type of property are you marketing?</span>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2.5">
              {PROPERTY_MARKET_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setSelectedProperty(opt.id)}
                  className={`px-2.5 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-medium leading-tight text-center sm:text-left transition cursor-pointer border last:col-span-2 sm:last:col-span-1 ${
                    selectedProperty === opt.id
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold shadow-lg shadow-[#D4AF37]/10'
                      : 'bg-[#161920] text-gray-300 border-white/10 hover:border-white/30 hover:bg-[#20242f]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: What do you want to create? */}
          <div className="space-y-2.5 sm:space-y-4 pt-3.5 sm:pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-[11px] sm:text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4AF37] text-black flex items-center justify-center text-[10px] sm:text-xs font-extrabold shrink-0">2</span>
              <span>What is your primary visual media goal?</span>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2.5">
              {CONTENT_GOAL_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setSelectedGoal(opt.id)}
                  className={`px-2.5 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-medium leading-tight text-center sm:text-left transition cursor-pointer border last:col-span-2 sm:last:col-span-1 ${
                    selectedGoal === opt.id
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold shadow-lg shadow-[#D4AF37]/10'
                      : 'bg-[#161920] text-gray-300 border-white/10 hover:border-white/30 hover:bg-[#20242f]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results Box */}
          <div className="pt-3.5 sm:pt-6 border-t border-white/10 space-y-3 sm:space-y-4 bg-[#161920]/80 p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-[#D4AF37]/30">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>RECOMMENDED SOLUTION FOR YOUR PROPERTY</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
              {activeRecommendations.map((rec, idx) => (
                <div key={idx} className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 space-y-1.5 sm:space-y-2">
                  <h4 className="text-xs sm:text-sm font-bold text-white font-serif">{rec.title}</h4>
                  <p className="text-[11px] sm:text-xs text-gray-300 leading-relaxed">{rec.desc}</p>
                  <button
                    type="button"
                    onClick={() => onRequestDemo(rec.service)}
                    className="mt-1 sm:mt-2 text-[11px] sm:text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Request {rec.service} Demo</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-1.5 sm:pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4">
              <span className="text-[11px] sm:text-xs text-gray-400">
                Need advice on custom combination packages? We’re happy to review your property details.
              </span>
              <button
                type="button"
                onClick={() => onRequestDemo('Custom Advice')}
                className="w-full sm:w-auto px-5 py-2 sm:px-6 sm:py-2.5 rounded-full bg-[#D4AF37] text-black font-bold text-xs hover:brightness-110 transition shadow cursor-pointer shrink-0"
              >
                Talk to EstateMotion
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
