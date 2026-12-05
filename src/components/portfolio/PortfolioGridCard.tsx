import React, { useState } from 'react';
import { PortfolioProject } from '../../data/portfolioData';
import { getCachedVideoUrl } from '../../utils/videoCache';
import { CinematicVideoPlayer } from '../CinematicVideoPlayer';
import { EstateMotionLogo } from '../EstateMotionLogo';
import { ProjectCoverMedia } from './ProjectCoverMedia';
import { Play, ArrowRight, ShieldCheck, CheckCircle2, Maximize2 } from 'lucide-react';

interface PortfolioGridCardProps {
  project: PortfolioProject;
  onViewProject: (project: PortfolioProject) => void;
}

export const PortfolioGridCard: React.FC<PortfolioGridCardProps> = ({
  project,
  onViewProject,
}) => {
  const [inlinePlaying, setInlinePlaying] = useState(false);

  const resolvedVideoUrl =
    project.videoSourceType === 'local-import'
      ? project.videoUrl || ''
      : getCachedVideoUrl(project.id, project.videoUrl, false);

  const handleOpenModal = () => {
    setInlinePlaying(false);
    onViewProject(project);
  };

  const cardDeliverables = project.cardDeliverables || project.exampleDeliverables.slice(0, 4);

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="group bg-[#161920] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/15 flex flex-col protected-media"
    >
      {/* Inline Video Player / Cover Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        {inlinePlaying ? (
          <CinematicVideoPlayer
            title={project.title}
            poster={project.thumbnail}
            videoUrl={resolvedVideoUrl}
            aspectRatio="16:9"
            slides={project.galleryImages}
            autoPlay
            initialMuted={false}
            compactCardMode
            onExpandClick={handleOpenModal}
          />
        ) : (
          <div
            onClick={() => setInlinePlaying(true)}
            className="relative w-full h-full cursor-pointer"
          >
            <div className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-300">
              <ProjectCoverMedia
                thumbnail={project.thumbnail}
                videoUrl={resolvedVideoUrl}
                videoSourceType={project.videoSourceType}
                alt={project.title}
                className="group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

            {/* Our Project Badge */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/85 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-bold tracking-wider uppercase backdrop-blur-md flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
              <span>{project.status}</span>
            </div>

            {/* Persistent Centered Brand Watermark over Cover Thumbnail */}
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
              <EstateMotionLogo variant="watermark" aspectRatio="16:9" compact />
            </div>

            {/* Central Play Icon Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setInlinePlaying(true);
              }}
              className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 cursor-pointer"
              aria-label={`Play ${project.title} inline`}
            >
              <Play className="w-5 h-5 fill-black ml-0.5" />
            </button>
          </div>
        )}
      </div>

      {/* Card Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-gray-400 mb-1">
            <span className="text-[#D4AF37] font-semibold truncate">{project.category}</span>
            {project.sqft && <span className="text-gray-400 shrink-0">{project.sqft}</span>}
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug font-serif">
            {project.title}
          </h3>

          <p className="text-xs text-gray-300 mt-2 leading-relaxed">
            {project.shortDesc}
          </p>
        </div>

        {/* Expanded Deliverables List on Card */}
        <div className="space-y-1.5 border-t border-white/5 pt-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
            Deliverables Included
          </span>
          {cardDeliverables.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-300 min-w-0">
              <CheckCircle2 className="w-3 h-3 text-[#D4AF37] shrink-0" />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleOpenModal}
            className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black text-gray-200 text-xs font-semibold border border-white/10 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Expand &amp; View Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
