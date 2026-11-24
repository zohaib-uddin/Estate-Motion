import React from 'react';
import { Video, Image, Box, Smartphone, CheckCircle2, PackageCheck } from 'lucide-react';

export const ServiceDeliverables: React.FC = () => {
  const DELIVERABLES_CATEGORIES = [
    {
      title: 'Video Content',
      icon: Video,
      items: ['4K Ultra HD Walkthroughs', '16:9 Landscape Property Films', 'Drone Aerial Flyovers', 'Licensed Cinematic Music Tracks']
    },
    {
      title: 'Image Content',
      icon: Image,
      items: ['High-Res Enhanced Photos', 'Virtual Twilight Conversions', 'Virtually Staged Images', 'HDR Sky Replacement Assets']
    },
    {
      title: '3D Content',
      icon: Box,
      items: ['3D Isometric Floor Plans', '2D Dimensioned Layouts', 'Concept Room Renders', 'Interactive 3D View Links']
    },
    {
      title: 'Social Content',
      icon: Smartphone,
      items: ['9:16 Vertical Video Reels', '15s / 30s TikTok & Instagram Cuts', 'Animated Subtitles', 'Agent Bio & Contact Endscreens']
    }
  ];

  return (
    <section className="py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <PackageCheck className="w-3.5 h-3.5" />
            <span>DELIVERABLE SPECIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            WHAT YOU CAN RECEIVE
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            High-resolution assets formatted specifically for MLS feeds, Airbnb listings, social media algorithms, and client presentations.
          </p>
        </div>

        {/* Deliverable Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DELIVERABLES_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="bg-[#161920] p-6 rounded-2xl border border-white/10 space-y-4 hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg font-bold text-white font-serif">{cat.title}</h3>

                <ul className="space-y-2 text-xs text-gray-300">
                  {cat.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="text-center text-xs text-gray-400 font-medium">
          * Specific deliverables available depending on selected package and project requirements.
        </div>

      </div>
    </section>
  );
};
