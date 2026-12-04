import React from 'react';
import { PortfolioProject } from '../../data/portfolioData';
import { getCachedVideoUrl } from '../../utils/videoCache';
import { CinematicVideoPlayer } from '../CinematicVideoPlayer';
import { Sparkles, ArrowRight, ShieldCheck, Film, CheckCircle2 } from 'lucide-react';

interface FeaturedProjectCardProps {
  project: PortfolioProject;
  onViewProject: (project: PortfolioProject) => void;
}

export const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
  onViewProject,
}) => {
  const resolvedVideoUrl = getCachedVideoUrl(project.id, project.videoUrl, false);

  return (
    <section
      onContextMenu={(e) => e.preventDefault()}
      className="py-8 bg-[#0B0D10]/72"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Section Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Featured Production Showcase</span>
          </div>
          <span className="text-xs text-gray-400">4K Property Walkthrough</span>
        </div>

        {/* Featured Card Box */}
        <div className="bg-[#161920] rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl hover:border-[#D4AF37]/60 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            {/* Left Video Player Column (7 cols) — Plays inline with sound & Expand button */}
            <div className="lg:col-span-7 relative bg-black flex items-center justify-center overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <CinematicVideoPlayer
                  title={project.title}
                  poster={project.thumbnail}
                  videoUrl={resolvedVideoUrl}
                  aspectRatio="16:9"
                  slides={project.galleryImages}
                  autoPlay={false}
                  initialMuted={false}
                  compactCardMode={false}
                  onExpandClick={() => onViewProject(project)}
                />
              </div>
            </div>

            {/* Right Content Details Column (5 cols) */}
            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5 sm:space-y-6 bg-gradient-to-b from-[#161920] to-[#0F1115]">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold tracking-wide min-w-0">
                    <Film className="w-4 h-4 shrink-0" />
                    <span className="truncate">{project.serviceUsed}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-black/60 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    {project.status}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-serif leading-tight">
                  {project.title}
                </h2>

                <p className="text-gray-300 text-xs sm:text-base leading-relaxed">
                  {project.shortDesc}
                </p>

                {/* Deliverables & Highlights List */}
                <div className="pt-3 space-y-2 border-t border-white/10">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                    Deliverables Included:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {project.exampleDeliverables.slice(0, 5).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-200 min-w-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewProject(project)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-sm hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Expand Full Showcase</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
