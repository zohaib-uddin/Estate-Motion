import React from 'react';
import { motion } from 'motion/react';
import { SERVICES_DATA } from '../data/mockData';
import { Video, Sparkles, Clapperboard, Box, Compass, Smartphone, CheckCircle2, ArrowRight, Clock, Users } from 'lucide-react';
import { MobilePeekCarousel } from './MobilePeekCarousel';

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
    <section id="services" className="py-12 sm:py-20 lg:py-24 bg-[#0B0D10]/80 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-7 sm:mb-14 space-y-2 sm:space-y-3"
        >
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Agency Solutions
          </span>
          <h2
            className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Cinematic Media &amp; <span className="text-[#D4AF37]">AI Property</span> Services
          </h2>
          <p className="text-gray-300 text-xs sm:text-base lg:text-lg">
            Purpose-built visual production for residential listings, luxury estates, land acreage, and short-term rentals.
          </p>
        </motion.div>

        <MobilePeekCarousel
          initialIndex={2}
          desktopGridClassName="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          itemLabel="Swipe or tap arrows for services"
        >
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#13161C]/95 rounded-2xl border border-white/10 hover:border-[#D4AF37]/50 p-5 sm:p-6 flex flex-col justify-between transition-colors relative group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center shrink-0">
                    {getServiceIcon(service.iconName)}
                  </div>
                  {service.badge && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 mb-5 border-t border-white/10 pt-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Included Deliverables
                  </div>
                  {service.deliverables.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#F3F4F6]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1.5 shrink-0">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {service.turnaround}
                  </span>
                  <span className="flex items-center gap-1.5 text-[#F3F4F6] font-medium truncate">
                    <Users className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">{service.idealFor.split(',')[0]}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="w-full py-3 rounded-xl bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </MobilePeekCarousel>
      </div>
    </section>
  );
};
