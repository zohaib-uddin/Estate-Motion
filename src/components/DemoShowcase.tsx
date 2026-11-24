import React, { useState } from 'react';
import { DEMO_PROJECTS } from '../data/mockData';
import { DemoProject } from '../types';
import { Play, Sparkles, X, MapPin, Building, Check, ArrowRight } from 'lucide-react';

interface DemoShowcaseProps {
  onSelectProjectForDemo: (project: DemoProject) => void;
}

export const DemoShowcase: React.FC<DemoShowcaseProps> = ({ onSelectProjectForDemo }) => {
  const [filter, setFilter] = useState<string>('All');
  const [activeVideoModal, setActiveVideoModal] = useState<DemoProject | null>(null);

  const categories = ['All', 'Luxury Home', 'Airbnb / Short-Term', 'Land & Acreage', 'Condo / Apartment'];

  const filteredProjects = filter === 'All'
    ? DEMO_PROJECTS
    : DEMO_PROJECTS.filter(p => p.propertyType === filter);

  return (
    <section id="portfolio" className="py-24 bg-[#0B0D10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DEMO REEL & PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              See What <span className="text-[#D4AF37]">EstateMotion</span> Can Do
            </h2>
            <p className="mt-3 text-gray-400 text-base max-w-2xl">
              Explore interactive video walkthroughs, aerial land flyovers, and virtual staging samples produced by our AI visual agency.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#D4AF37] text-black shadow-md'
                    : 'bg-[#161920] text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-[#161920] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/10 flex flex-col"
            >
              
              {/* Thumbnail Container */}
              <div className="relative h-60 w-full overflow-hidden bg-black">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

                {/* Demo Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-bold tracking-wider uppercase backdrop-blur-md">
                  Demo Project
                </div>

                {/* Property Type Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#161920]/90 text-gray-300 text-xs font-medium backdrop-blur-md border border-white/10">
                  {project.propertyType}
                </div>

                {/* Play Overlay Button */}
                <button
                  onClick={() => setActiveVideoModal(project)}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#D4AF37]/90 text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 cursor-pointer"
                  aria-label={`Play demo video for ${project.title}`}
                >
                  <Play className="w-6 h-6 fill-black ml-0.5" />
                </button>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                    {project.sqft && <span className="text-gray-500">• {project.sqft}</span>}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <div className="mt-2 text-xs text-gray-400 bg-black/30 px-3 py-1.5 rounded-lg border border-white/5 inline-block">
                    Service: <span className="text-gray-200 font-medium">{project.serviceUsed}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 border-t border-white/5 pt-3">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Card CTA Action */}
                <button
                  onClick={() => setActiveVideoModal(project)}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black text-gray-200 text-xs font-semibold border border-white/10 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Watch Walkthrough Preview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Video Preview Dialog Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#161920] rounded-2xl border border-white/15 overflow-hidden shadow-2xl">
            
            {/* Modal Header */}
            <div className="p-4 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase">
                  Demo Project
                </span>
                <h3 className="text-white text-base font-bold truncate">
                  {activeVideoModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-1.5 rounded-lg bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors"
                aria-label="Close video preview modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video bg-black">
              {activeVideoModal.videoUrl ? (
                <video
                  src={activeVideoModal.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                  poster={activeVideoModal.thumbnail}
                />
              ) : (
                <img
                  src={activeVideoModal.thumbnail}
                  alt={activeVideoModal.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Modal Footer Info */}
            <div className="p-6 bg-[#0B0D10] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <p className="text-xs text-gray-400">
                  <span className="text-white font-semibold">Location:</span> {activeVideoModal.location} • <span className="text-white font-semibold">Service:</span> {activeVideoModal.serviceUsed}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Want a similar video created for your active or upcoming property listing?
                </p>
              </div>

              <button
                onClick={() => {
                  const proj = activeVideoModal;
                  setActiveVideoModal(null);
                  onSelectProjectForDemo(proj);
                }}
                className="w-full md:w-auto px-6 py-3 rounded-xl bg-[#D4AF37] text-black font-bold text-sm hover:bg-[#E5C158] transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Request Similar Demo</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
