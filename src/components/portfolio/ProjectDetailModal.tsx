import React, { useState, useEffect } from 'react';
import { PortfolioProject, PORTFOLIO_PROJECTS } from '../../data/portfolioData';
import { getCachedVideoUrl } from '../../utils/videoCache';
import { X, ShieldCheck, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { CinematicVideoPlayer } from '../CinematicVideoPlayer';
import { ProjectCoverMedia } from './ProjectCoverMedia';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestDemo: (serviceName?: string) => void;
  onSelectRelatedProject: (project: PortfolioProject) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onRequestDemo,
  onSelectRelatedProject,
}) => {
  const [activeFormat, setActiveFormat] = useState<'16:9' | '9:16'>('16:9');

  useEffect(() => {
    setActiveFormat('16:9');
  }, [project?.id]);

  if (!project) return null;

  // Always play the project's own video URL across both 16:9 and 9:16 views
  const resolvedVideoUrl =
    project.videoSourceType === 'local-import'
      ? project.videoUrl || ''
      : getCachedVideoUrl(project.id, project.videoUrl, false);

  const fallbackRelated = PORTFOLIO_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-6"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className={`relative w-full max-h-full flex flex-col bg-[#13161C] rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl text-white transition-all ${
          activeFormat === '9:16'
            ? 'max-w-lg sm:max-w-xl md:max-w-2xl'
            : 'max-w-4xl lg:max-w-5xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar — Always Below Navbar, Close Button Always Accessible */}
        <div className="shrink-0 px-3.5 sm:px-6 py-3 bg-[#0B0D10] border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-[#13161C] border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 shrink-0">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37]" />
              <span>{project.status}</span>
            </span>
            <span className="text-gray-200 text-xs sm:text-sm font-semibold truncate">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 bg-[#13161C] p-1 rounded-lg border border-white/10">
              <button
                type="button"
                onClick={() => setActiveFormat('16:9')}
                className={`px-2 sm:px-2.5 py-1 rounded text-[11px] sm:text-xs font-semibold cursor-pointer ${
                  activeFormat === '16:9'
                    ? 'bg-[#D4AF37] text-[#0B0D10]'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                16:9
              </button>
              <button
                type="button"
                onClick={() => setActiveFormat('9:16')}
                className={`px-2 sm:px-2.5 py-1 rounded text-[11px] sm:text-xs font-semibold cursor-pointer ${
                  activeFormat === '9:16'
                    ? 'bg-[#D4AF37] text-[#0B0D10]'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                9:16
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl bg-white/10 text-[#F3F4F6] hover:bg-[#D4AF37] hover:text-[#0B0D10] transition cursor-pointer"
              aria-label="Close project detail modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body — Video fits cleanly in initial viewport; project specs scroll below */}
        <div className="flex-1 overflow-y-auto em-modal-scroll">
          {/* Expandable Video Player */}
          <div className="bg-[#0B0D10] border-b border-white/10 p-1.5 sm:p-3 flex items-center justify-center">
            <CinematicVideoPlayer
              title={project.title}
              subtitle={project.serviceUsed}
              poster={project.thumbnail}
              videoUrl={resolvedVideoUrl}
              aspectRatio={activeFormat}
              slides={project.galleryImages}
              autoPlay
              initialMuted={false}
              isExpandedModal
            />
          </div>

          {/* Content Details */}
          <div className="p-4 sm:p-8 space-y-6 sm:space-y-7">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#0B0D10] border border-white/10">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">
                  Category
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-1 block break-words">
                  {project.category}
                </span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">
                  Service
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#D4AF37] mt-1 block break-words">
                  {project.serviceUsed}
                </span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">
                  Location
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-1 block break-words">
                  {project.location || 'Remote Delivery'}
                </span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">
                  Scale
                </span>
                <span className="text-xs sm:text-sm font-bold text-white mt-1 block break-words">
                  {project.sqft || '4K Package'}
                </span>
              </div>
              {project.propertyType && (
                <div className="min-w-0 col-span-2 sm:col-span-4 pt-2 border-t border-white/5">
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">
                    Property Type
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white mt-1 block break-words">
                    {project.propertyType}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h2 className="text-lg sm:text-2xl font-bold text-white">{project.title}</h2>
              <p className="text-[#9CA3AF] text-xs sm:text-base leading-relaxed">
                {project.fullDesc || project.shortDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Deliverables Included
                </h4>
                <ul className="space-y-2">
                  {project.exampleDeliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#F3F4F6]">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                {project.specifications && project.specifications.length > 0 && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                      Specifications
                    </h4>
                    <ul className="space-y-2">
                      {project.specifications.map((spec, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#F3F4F6]">
                          <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                    Production Approach
                  </h4>
                  <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                    {project.approach}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#0B0D10] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm sm:text-lg font-bold text-white">
                  Want This Style for Your Property?
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  Packages start at $200 per property with 12–15h delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDemo(project.serviceUsed);
                }}
                className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book Similar Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {fallbackRelated.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  More Projects
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {fallbackRelated.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => onSelectRelatedProject(rel)}
                      className="p-3 bg-[#0B0D10] rounded-xl border border-white/10 hover:border-[#D4AF37]/40 transition cursor-pointer group"
                    >
                      <div className="aspect-video rounded-lg overflow-hidden mb-2 bg-black">
                        <ProjectCoverMedia
                          thumbnail={rel.thumbnail}
                          videoUrl={rel.videoUrl}
                          videoSourceType={rel.videoSourceType}
                          alt={rel.title}
                          className="group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="text-[10px] text-[#D4AF37] font-semibold uppercase">
                        {rel.category}
                      </span>
                      <h5 className="text-xs font-bold text-white truncate group-hover:text-[#D4AF37] transition">
                        {rel.title}
                      </h5>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
