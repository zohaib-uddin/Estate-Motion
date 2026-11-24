import React from 'react';
import { Home, ShieldCheck, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

interface AirbnbPortfolioSectionProps {
  onRequestDemo: (serviceName?: string) => void;
}

const AIRBNB_PROJECTS = [
  {
    title: 'Malibu Oceanfront Villa',
    badge: 'DEMO PROJECT',
    location: 'Malibu, CA',
    desc: 'High-conversion short-term rental showcase focusing on infinity pool views, master suite layout, and outdoor patio entertaining.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Resort Pool', 'Ocean Panorama', 'Outdoor Firepit', 'Luxury Master Bath']
  },
  {
    title: 'Modern Desert Retreat',
    badge: 'DEMO PROJECT',
    location: 'Joshua Tree, CA',
    desc: 'Bespoke vacation rental video tour emphasizing starry night hot tub relaxation, boho interior styling, and desert solitude.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Stargazing Deck', 'Custom Cedar Sauna', 'Open-plan Living', 'Hammock Garden']
  }
];

export const AirbnbPortfolioSection: React.FC<AirbnbPortfolioSectionProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3">
              <Home className="w-3.5 h-3.5" />
              <span>VACATION & AIRBNB</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
              Visual Content Built for Booking Algorithms
            </h2>
            <p className="mt-3 text-gray-300 text-base max-w-2xl">
              Short-term rental guests buy the lifestyle experience. Our Airbnb media kits optimize cover imagery and amenity clips to command higher nightly rates.
            </p>
          </div>

          <button
            onClick={() => onRequestDemo('Airbnb & Short-Term Rental Media Kits')}
            className="px-6 py-3 rounded-full bg-[#D4AF37] text-black font-extrabold text-sm hover:brightness-110 transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Get Airbnb Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AIRBNB_PROJECTS.map((proj, idx) => (
            <div
              key={idx}
              className="bg-[#161920] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/40 transition group shadow-xl flex flex-col justify-between"
            >
              <div>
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
                  <span className="text-xs text-[#D4AF37] font-semibold">{proj.location}</span>
                  <h3 className="text-2xl font-bold text-white font-serif">{proj.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{proj.desc}</p>

                  <div className="pt-2 space-y-2 border-t border-white/10">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Featured Property Amenities:</span>
                    <div className="flex flex-wrap gap-2">
                      {proj.amenities.map((a, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-[#0B0D10] border border-white/10 text-gray-200 text-xs font-semibold">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0">
                <button
                  onClick={() => onRequestDemo('Airbnb & Short-Term Rental Media Kits')}
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black text-gray-200 text-xs font-bold border border-white/10 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Airbnb Package Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
