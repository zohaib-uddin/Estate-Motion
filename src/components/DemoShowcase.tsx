import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DEMO_PROJECTS } from '../data/mockData';
import { LOCAL_ASSETS } from '../data/assets';
import { VIDEO_LINKS } from '../data/videoConfig';
import { getCachedVideoUrl } from '../utils/videoCache';
import { DemoProject } from '../types';
import { Play, X, MapPin, Check, ArrowRight, Maximize2 } from 'lucide-react';
import { CinematicVideoPlayer } from './CinematicVideoPlayer';

interface DemoShowcaseProps {
  onSelectProjectForDemo: (project: DemoProject) => void;
}

export const DemoShowcase: React.FC<DemoShowcaseProps> = ({ onSelectProjectForDemo }) => {
  const [activeVideoModal, setActiveVideoModal] = useState<DemoProject | null>(null);
  const [aspectMode, setAspectMode] = useState<'16:9' | '9:16'>('16:9');
  const [theaterExpanded, setTheaterExpanded] = useState<boolean>(false);

  const openModal = (project: DemoProject) => {
    setAspectMode('16:9');
    setTheaterExpanded(false);
    setActiveVideoModal(project);
  };

  const getVideoSourceForProject = (project: DemoProject, mode: '16:9' | '9:16') => {
    const entry = VIDEO_LINKS.homeDemos[project.id as keyof typeof VIDEO_LINKS.homeDemos];
    if (!entry) return project.videoUrl || '';
    if (mode === '9:16') {
      return (
        getCachedVideoUrl(entry.id, entry.verticalUrl, true) ||
        getCachedVideoUrl(entry.id, entry.landscapeUrl, false)
      );
    }
    return getCachedVideoUrl(entry.id, entry.landscapeUrl, false);
  };

  return (
    <section
      id="portfolio"
      onContextMenu={(e) => e.preventDefault()}
      className="py-16 sm:py-20 bg-[#0B0D10]/78 border-t border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — Clean Title + Simple Prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 space-y-2"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Property Showcase
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            See What <span className="text-[#D4AF37]">EstateMotion</span> Produces
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Click any property to learn.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEMO_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              onClick={() => openModal(project)}
              onContextMenu={(e) => e.preventDefault()}
              className="group bg-[#13161C]/95 rounded-xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-colors flex flex-col cursor-pointer protected-media"
            >
              {/* Original Video Cover */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13161C] via-transparent to-black/35" />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(project);
                  }}
                  className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#D4AF37] text-[#0B0D10] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform cursor-pointer"
                  aria-label={`Play walkthrough for ${project.title}`}
                >
                  <Play className="w-5 h-5 fill-[#0B0D10] ml-0.5" />
                </button>
              </div>

              {/* Card Body with Expanded Deliverables */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{project.location}</span>
                    {project.sqft && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">{project.sqft}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    {project.propertyType} · {project.serviceUsed}
                  </p>
                </div>

                <ul className="space-y-1.5 border-t border-white/10 pt-3">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(project);
                  }}
                  className="w-full py-2.5 rounded-lg bg-[#0B0D10] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-gray-200 text-xs font-semibold border border-white/10 hover:border-[#D4AF37] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Watch &amp; Expand</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Compact Responsive Video Modal — Strictly Below Navbar & Above Footer */}
      {activeVideoModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center px-3 sm:px-6 pt-20 pb-20 md:pt-24 md:pb-12 bg-[#0B0D10]/92 backdrop-blur-md"
          onClick={() => setActiveVideoModal(null)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className={`relative w-full max-h-full flex flex-col bg-[#13161C] rounded-2xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl transition-all ${
              aspectMode === '9:16'
                ? 'max-w-lg sm:max-w-xl'
                : theaterExpanded
                ? 'max-w-5xl'
                : 'max-w-3xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header — Always Visible & Easy to Close */}
            <div className="shrink-0 px-4 sm:px-5 py-3 bg-[#0B0D10] border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold block truncate">
                  {activeVideoModal.propertyType} · {activeVideoModal.location}
                </span>
                <h3 className="text-white text-sm sm:text-base font-bold truncate">
                  {activeVideoModal.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 bg-[#13161C] p-1 rounded-lg border border-white/10">
                  <button
                    type="button"
                    onClick={() => setAspectMode('16:9')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                      aspectMode === '16:9'
                        ? 'bg-[#D4AF37] text-[#0B0D10]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    16:9
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspectMode('9:16')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                      aspectMode === '9:16'
                        ? 'bg-[#D4AF37] text-[#0B0D10]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    9:16 Reel
                  </button>
                </div>

                {aspectMode === '16:9' && (
                  <button
                    type="button"
                    onClick={() => setTheaterExpanded((prev) => !prev)}
                    className="hidden sm:inline-flex px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-gray-200 cursor-pointer"
                  >
                    {theaterExpanded ? 'Compact' : 'Wide'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveVideoModal(null)}
                  className="p-2 rounded-lg bg-white/10 text-gray-200 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                  aria-label="Close video modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body with Custom Gold Scrollbar */}
            <div className="flex-1 overflow-y-auto em-modal-scroll bg-black">
              <CinematicVideoPlayer
                title={activeVideoModal.title}
                subtitle={activeVideoModal.serviceUsed}
                poster={activeVideoModal.thumbnail}
                videoUrl={getVideoSourceForProject(activeVideoModal, aspectMode)}
                aspectRatio={aspectMode}
                initialMuted={false}
                slides={[
                  activeVideoModal.thumbnail,
                  LOCAL_ASSETS.mansionGrandInterior,
                  LOCAL_ASSETS.mansionPoolSweep,
                  LOCAL_ASSETS.mansionKitchenTerrace,
                ]}
                isExpandedModal
              />
            </div>

            {/* Sticky Footer Action */}
            <div className="shrink-0 px-4 sm:px-5 py-3 bg-[#0B0D10] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-xs text-gray-400">
                <span className="text-white font-semibold">Service:</span>{' '}
                {activeVideoModal.serviceUsed}
                <span className="mx-2 text-white/20">·</span>
                <span>Starting at $200 / property</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  const proj = activeVideoModal;
                  setActiveVideoModal(null);
                  onSelectProjectForDemo(proj);
                }}
                className="w-full sm:w-auto px-5 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>Request Similar Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
