import React, { useState } from 'react';
import { PortfolioProject, PORTFOLIO_PROJECTS } from '../../data/portfolioData';
import { X, ShieldCheck, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { CinematicVideoPlayer } from '../CinematicVideoPlayer';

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
  const [sliderPos, setSliderPos] = useState<number>(50);

  if (!project) return null;

  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.id !== project.id && (p.categoryGroup === project.categoryGroup || p.category === project.category)
  ).slice(0, 3);

  const fallbackRelated =
    relatedProjects.length > 0
      ? relatedProjects
      : PORTFOLIO_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-md flex items-start justify-center p-2 sm:p-4 md:p-6">
      <div className="relative w-full max-w-5xl bg-[#13161C] rounded-3xl border border-white/15 overflow-hidden shadow-2xl my-6 text-white">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 px-5 sm:px-6 py-4 bg-[#0B0D10]/95 backdrop-blur-md border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-[#13161C] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{project.status}</span>
            </span>
            <span className="text-[#9CA3AF] text-xs font-medium hidden sm:inline">
              • {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#13161C] p-1 rounded-lg border border-white/10">
              <button
                type="button"
                onClick={() => setActiveFormat('16:9')}
                className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                  activeFormat === '16:9' ? 'bg-[#D4AF37] text-[#0B0D10]' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                16:9
              </button>
              <button
                type="button"
                onClick={() => setActiveFormat('9:16')}
                className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                  activeFormat === '9:16' ? 'bg-[#D4AF37] text-[#0B0D10]' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                9:16
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 text-[#F3F4F6] hover:text-white hover:bg-white/20 transition cursor-pointer"
              aria-label="Close project detail modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Expandable Video Player */}
        <div className="bg-[#0B0D10] border-b border-white/10 p-2 sm:p-4">
          <CinematicVideoPlayer
            title={project.title}
            subtitle={project.serviceUsed}
            poster={project.thumbnail}
            videoUrl={activeFormat === '9:16' ? project.verticalVideoUrl || project.videoUrl : project.videoUrl}
            aspectRatio={activeFormat}
            slides={project.galleryImages}
            highlights={project.highlights}
            autoPlay
            allowCustomVideoInput
            isExpandedModal
          />
        </div>

        {/* Content Details */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#0B0D10] border border-white/10">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">Type</span>
              <span className="text-sm font-bold text-white mt-1 block">{project.categoryGroup}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">Service</span>
              <span className="text-sm font-bold text-[#D4AF37] mt-1 block">{project.serviceUsed}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">Location</span>
              <span className="text-sm font-bold text-white mt-1 block">{project.location || 'US Nationwide'}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider block">Scale</span>
              <span className="text-sm font-bold text-white mt-1 block">{project.sqft || '4K Package'}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">{project.shortDesc}</p>
          </div>

          {project.beforeAfterPair && (
            <div className="p-5 rounded-2xl bg-[#0B0D10] border border-[#D4AF37]/30 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-white">Before & After Comparison</h4>
                <span className="text-xs text-[#9CA3AF]">Drag slider</span>
              </div>

              <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden border border-white/10 select-none">
                <img
                  src={project.beforeAfterPair.afterImage}
                  alt={project.beforeAfterPair.afterLabel}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-black/80 px-2.5 py-1 rounded text-xs font-bold text-[#D4AF37] border border-[#D4AF37]/30">
                  {project.beforeAfterPair.afterLabel}
                </div>

                <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
                  <img
                    src={project.beforeAfterPair.beforeImage}
                    alt={project.beforeAfterPair.beforeLabel}
                    className="absolute top-0 left-0 h-full w-full object-cover max-w-none"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 rounded text-xs font-bold text-[#F3F4F6] border border-white/20">
                    {project.beforeAfterPair.beforeLabel}
                  </div>
                </div>

                <div
                  className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] cursor-ew-resize"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#D4AF37] text-[#0B0D10] flex items-center justify-center font-bold text-xs">
                    ↔
                  </div>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  aria-label="Before and after transformation slider"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                Deliverables Included
              </h4>
              <ul className="space-y-2">
                {project.exampleDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-[#F3F4F6]">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                Production Approach
              </h4>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">{project.approach}</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0B0D10] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Want This Style for Your Property?</h3>
              <p className="text-xs text-[#9CA3AF]">Packages start at $200 per property with 24–48h delivery.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestDemo(project.serviceUsed);
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Similar Package</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {fallbackRelated.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">More Projects</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {fallbackRelated.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelatedProject(rel)}
                    className="p-3 bg-[#0B0D10] rounded-xl border border-white/10 hover:border-[#D4AF37]/40 transition cursor-pointer group"
                  >
                    <div className="aspect-video rounded-lg overflow-hidden mb-2 bg-black">
                      <img
                        src={rel.thumbnail}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[10px] text-[#D4AF37] font-semibold uppercase">{rel.category}</span>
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
  );
};
