import React from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { Video, Sparkles, Clapperboard, Box, Compass, Smartphone, CheckCircle2, ArrowRight, Clock, Users } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Video':
        return <Video className="w-5 h-5 text-[#D4AF37]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
      case 'Clapperboard':
        return <Clapperboard className="w-5 h-5 text-[#D4AF37]" />;
      case 'Box':
        return <Box className="w-5 h-5 text-[#D4AF37]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#D4AF37]" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Video className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-[#0B0D10] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Agency Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Cinematic Media & <span className="text-[#D4AF37]">AI Property</span> Services
          </h2>
          <p className="mt-4 text-[#9CA3AF] text-base sm:text-lg">
            Purpose-built visual production for residential listings, luxury estates, land acreage, and short-term rentals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-[#13161C] rounded-2xl border border-white/10 hover:border-[#D4AF37]/50 p-6 flex flex-col justify-between transition-all duration-300 relative group"
            >
              <div>
                {service.badge && (
                  <span className="absolute top-5 right-5 px-2.5 py-0.5 rounded bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider">
                    {service.badge}
                  </span>
                )}

                <div className="w-11 h-11 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center mb-5">
                  {getServiceIcon(service.iconName)}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 mb-6 border-t border-white/10 pt-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
                    Included Deliverables
                  </div>
                  {service.deliverables.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#F3F4F6]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {service.turnaround}
                  </span>
                  <span className="flex items-center gap-1.5 text-[#F3F4F6] font-medium">
                    <Users className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    {service.idealFor.split(',')[0]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="w-full py-3 rounded-xl bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Demo</span>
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
