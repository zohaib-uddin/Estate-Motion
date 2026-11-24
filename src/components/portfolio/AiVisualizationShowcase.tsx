import React from 'react';
import { Sparkles, Cpu, Eye, ShieldCheck, ArrowRight } from 'lucide-react';

interface AiVisualizationShowcaseProps {
  onRequestDemo: (serviceName?: string) => void;
}

const AI_EXAMPLES = [
  {
    title: 'AI Video Synthesis Walkthrough',
    badge: 'AI-ASSISTED',
    desc: 'Generates fluid 4K video camera paths through interior and exterior spaces using neural motion synthesis.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    service: 'AI Property Walkthrough Video'
  },
  {
    title: 'Generative AI Virtual Staging',
    badge: 'VIRTUAL STAGING',
    desc: 'Populates empty rooms with realistic luxury furniture, textiles, and decor while preserving exact structural layout.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    service: 'AI Virtual Staging & Image Enhancement'
  },
  {
    title: 'Virtual Twilight & Sky Replacement',
    badge: 'AI-ASSISTED',
    desc: 'Converts overcast daytime listing photos into glowing golden hour dusk shots with illuminated window glow.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    service: 'Virtual Twilight & Sky Enhancements'
  },
  {
    title: 'Conceptual Architectural Visualization',
    badge: 'CONCEPT',
    desc: 'Generates realistic conceptual exterior and landscaping visuals for properties under renovation or unbuilt land.',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    service: '3D Property & Layout Visualization'
  }
];

export const AiVisualizationShowcase: React.FC<AiVisualizationShowcaseProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI-POWERED PROPERTY VISUALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            AI Innovation with Structural Transparency
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Our AI synthesis tools maintain architectural fidelity while enhancing lighting, sky conditions, motion, and furnishings. Every concept is clearly labeled.
          </p>
        </div>

        {/* AI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AI_EXAMPLES.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#161920] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/40 transition group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 bg-black overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-extrabold uppercase backdrop-blur-md">
                    {item.badge}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-white font-serif group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onRequestDemo(item.service)}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black text-gray-200 text-xs font-bold border border-white/10 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Request AI Demo</span>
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
