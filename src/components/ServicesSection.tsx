import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import { Video, Sparkles, Clapperboard, Box, Compass, Award, CheckCircle2, ArrowRight, Clock, Users } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Video': return <Video className="w-6 h-6 text-[#D4AF37]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
      case 'Clapperboard': return <Clapperboard className="w-6 h-6 text-[#D4AF37]" />;
      case 'Box': return <Box className="w-6 h-6 text-[#D4AF37]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#D4AF37]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Video className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#0F1115] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AGENCY SOLUTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Cinematic Media & <span className="text-[#D4AF37]">AI Property</span> Services
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Purpose-built visual media solutions designed to showcase residential listings, luxury estates, land acreage, and Airbnb vacation rentals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-[#161920] rounded-2xl border border-white/10 hover:border-[#D4AF37]/50 p-6 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-300 relative group"
            >
              <div>
                {/* Badge if present */}
                {service.badge && (
                  <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider">
                    {service.badge}
                  </span>
                )}

                {/* Icon Header */}
                <div className="w-12 h-12 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {getServiceIcon(service.iconName)}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                {/* Key Deliverables List */}
                <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Key Deliverables:
                  </div>
                  {service.deliverables.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="border-t border-white/10 pt-4 space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {service.turnaround}
                  </span>
                  <span className="flex items-center gap-1 text-gray-300 font-medium">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    {service.idealFor.split(',')[0]}
                  </span>
                </div>

                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full py-3 rounded-xl bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 group/btn cursor-pointer shadow-lg"
                >
                  <span>Request Demo for {service.title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
