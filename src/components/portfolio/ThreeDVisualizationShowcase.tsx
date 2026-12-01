import React from 'react';
import { Box, ShieldCheck, ArrowRight } from 'lucide-react';

interface ThreeDVisualizationShowcaseProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const ThreeDVisualizationShowcase: React.FC<ThreeDVisualizationShowcaseProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-20 bg-[#0B0D10]/74 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3">
              <Box className="w-3.5 h-3.5" />
              <span>3D PROPERTY VISUALIZATION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
              3D Layouts & Architectural Renders
            </h2>
            <p className="mt-3 text-gray-300 text-base max-w-2xl">
              Help buyers understand the flow, dimensions, and spatial arrangement of unbuilt developments or complex residential layouts with crystal-clear 3D perspective models.
            </p>
          </div>

          <button
            onClick={() => onRequestDemo('3D Property & Layout Visualization')}
            className="px-6 py-3 rounded-full bg-[#D4AF37] text-black font-extrabold text-sm hover:brightness-110 transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Get 3D Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Showcase Card */}
        <div className="bg-[#161920] rounded-3xl p-8 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="lg:col-span-7 relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-black border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
              alt="3D Visualization Concept"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 px-3 py-1 rounded bg-black/80 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase backdrop-blur-md flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>3D CONCEPT • PROPOSED DESIGN</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider">3D ISOMETRIC LAYOUT MODEL</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
              Unbuilt & Complex Layout Clarity
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Clearly communicate room connections, furniture arrangement, and spatial proportions for out-of-state buyers and pre-construction listing prospects.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onRequestDemo('3D Property & Layout Visualization')}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#D4AF37] text-black font-extrabold text-xs hover:brightness-110 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request 3D Model Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
