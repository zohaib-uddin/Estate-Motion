import React from 'react';
import { Compass, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface LandPortfolioSectionProps {
  onRequestDemo: (serviceName?: string) => void;
}

const LAND_PROJECTS = [
  {
    title: 'Mountain Ridge Acreage',
    badge: 'DEMO PROJECT',
    type: '45 Acres • Aspen, CO',
    desc: 'High-altitude aerial flyover featuring digital boundary line overlays, elevation markers, and nearby view corridors.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Digital boundary lines', 'Elevation profile callouts', 'Road access markers']
  },
  {
    title: 'Desert Parcel & Building Concept',
    badge: 'DEMO PROJECT',
    type: '12 Acres • Scottsdale, AZ',
    desc: 'Aerial showcase outlining potential building footprint zones and desert sunset horizon views for out-of-state land buyers.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    highlights: ['Building footprint visualization', 'Topographical overlays', 'Panoramic horizon view']
  }
];

export const LandPortfolioSection: React.FC<LandPortfolioSectionProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-20 bg-[#0B0D10]/74 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>LAND & ACREAGE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
              Aerial Presentations for Sprawling Acreage
            </h2>
            <p className="mt-3 text-gray-300 text-base max-w-2xl">
              Selling land or ranches requires showing scale, topography, and property lines. We turn flat ground photos into interactive aerial flyover presentations.
            </p>
          </div>

          <button
            onClick={() => onRequestDemo('Land & Acreage Aerial Video Tours')}
            className="px-6 py-3 rounded-full bg-[#D4AF37] text-black font-extrabold text-sm hover:brightness-110 transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Get Land Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Land Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LAND_PROJECTS.map((proj, idx) => (
            <div
              key={idx}
              className="bg-[#161920] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/40 transition group shadow-xl"
            >
              <div className="relative h-64 bg-black overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

                <div className="absolute top-4 left-4 px-3 py-1 rounded bg-black/80 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold tracking-wider uppercase backdrop-blur-md flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{proj.badge}</span>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <span className="text-xs text-[#D4AF37] font-semibold">{proj.type}</span>
                <h3 className="text-2xl font-bold text-white font-serif">{proj.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{proj.desc}</p>

                <div className="pt-2 space-y-1.5 border-t border-white/10">
                  {proj.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
