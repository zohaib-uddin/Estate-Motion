import React, { useState } from 'react';
import { PortfolioProject, PORTFOLIO_PROJECTS } from '../../data/portfolioData';
import { X, Play, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, Layers, Sliders, Smartphone, Video, Maximize2, Volume2, VolumeX } from 'lucide-react';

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
  if (!project) return null;

  const [activeFormat, setActiveFormat] = useState<'landscape' | 'vertical' | 'square'>('landscape');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [sliderPos, setSliderPos] = useState<number>(50);

  // Related projects in same category or category group
  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.id !== project.id && (p.categoryGroup === project.categoryGroup || p.category === project.category)
  ).slice(0, 3);

  const fallbackRelated = relatedProjects.length > 0 ? relatedProjects : PORTFOLIO_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md animate-fade-in flex items-start justify-center p-2 sm:p-4 md:p-6">
      
      {/* Container Card */}
      <div className="relative w-full max-w-5xl bg-[#161920] rounded-3xl border border-white/15 overflow-hidden shadow-2xl my-8 text-white">
        
        {/* Sticky Close Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-black border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{project.status}</span>
            </span>
            <span className="text-gray-400 text-xs font-medium hidden sm:inline">• {project.category}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition cursor-pointer"
            aria-label="Close project detail modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 1. PROJECT HERO / FULL-SCREEN VIDEO SHOWCASE */}
        <div className="relative aspect-video bg-black overflow-hidden group">
          {isPlaying && project.videoUrl ? (
            <video
              src={activeFormat === 'vertical' && project.verticalVideoUrl ? project.verticalVideoUrl : project.videoUrl}
              controls
              autoPlay
              muted={isMuted}
              className="w-full h-full object-contain bg-black"
              poster={project.thumbnail}
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-black/30 to-black/60" />

              {/* Central Big Play Button */}
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black flex items-center justify-center shadow-2xl shadow-[#D4AF37]/50 hover:scale-110 transition-transform cursor-pointer"
              >
                <Play className="w-8 h-8 fill-black ml-1" />
              </button>

              {/* Title Overlay inside Hero */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest">{project.category}</span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-serif mt-1">
                  {project.title}
                </h1>
              </div>
            </div>
          )}
        </div>

        {/* 2. PROJECT INTRODUCTION & METADATA GRID */}
        <div className="p-6 sm:p-10 space-y-8">
          
          {/* Metadata Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#0B0D10] border border-white/10">
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">PROJECT TYPE</span>
              <span className="text-sm font-bold text-white mt-1 block">{project.categoryGroup}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">SERVICE</span>
              <span className="text-sm font-bold text-[#D4AF37] mt-1 block">{project.serviceUsed}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">FORMAT</span>
              <span className="text-sm font-bold text-white mt-1 block">Landscape + Vertical</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">STATUS</span>
              <span className="text-sm font-bold text-[#D4AF37] mt-1 block">{project.status}</span>
            </div>
          </div>

          {/* Project Summary */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white font-serif flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Project Summary</span>
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {project.shortDesc}
            </p>
          </div>

          {/* 3. VIDEO FORMAT SHOWCASE SELECTOR */}
          {project.videoUrl && (
            <div className="p-6 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold text-white font-serif">Format Versions Available</h4>
                  <p className="text-xs text-gray-400">Switch formats to preview 16:9 Landscape and 9:16 Vertical presentations.</p>
                </div>

                <div className="flex items-center gap-2 bg-[#161920] p-1.5 rounded-full border border-white/10">
                  <button
                    onClick={() => setActiveFormat('landscape')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${activeFormat === 'landscape' ? 'bg-[#D4AF37] text-black' : 'text-gray-300 hover:text-white'}`}
                  >
                    16:9 Landscape
                  </button>
                  <button
                    onClick={() => setActiveFormat('vertical')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${activeFormat === 'vertical' ? 'bg-[#D4AF37] text-black' : 'text-gray-300 hover:text-white'}`}
                  >
                    9:16 Vertical
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 4. BEFORE & AFTER TRANSFORMATION SLIDER (IF AVAILABLE) */}
          {project.beforeAfterPair && (
            <div className="p-6 rounded-2xl bg-[#0B0D10] border border-[#D4AF37]/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">THE TRANSFORMATION</span>
                  <h4 className="text-xl font-bold text-white font-serif">Original vs EstateMotion Concept</h4>
                </div>
                <span className="text-xs text-gray-400 hidden sm:inline">Drag slider to compare</span>
              </div>

              <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden border border-white/10 select-none">
                {/* After Image */}
                <img
                  src={project.beforeAfterPair.afterImage}
                  alt={project.beforeAfterPair.afterLabel}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/80 px-3 py-1 rounded text-xs font-bold text-[#D4AF37] border border-[#D4AF37]/30 backdrop-blur-md">
                  {project.beforeAfterPair.afterLabel}
                </div>

                {/* Before Image (Clipped) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={project.beforeAfterPair.beforeImage}
                    alt={project.beforeAfterPair.beforeLabel}
                    className="absolute top-0 left-0 h-full max-w-none object-cover"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <div className="absolute top-4 left-4 bg-black/80 px-3 py-1 rounded text-xs font-bold text-gray-300 border border-white/20 backdrop-blur-md">
                    {project.beforeAfterPair.beforeLabel}
                  </div>
                </div>

                {/* Slider Control Line */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] cursor-ew-resize shadow-2xl"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-bold text-xs shadow-xl">
                    ↔
                  </div>
                </div>

                {/* Range Input Overlay */}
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

          {/* 5. THE APPROACH STORYTELLING */}
          <div className="space-y-3 p-6 rounded-2xl bg-[#0B0D10] border border-white/10">
            <h4 className="text-base font-bold text-white font-serif uppercase tracking-wider text-[#D4AF37]">
              THE APPROACH
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              {project.approach}
            </p>
          </div>

          {/* 6. CONTENT DELIVERABLES & PROPERTY HIGHLIGHTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Deliverables */}
            <div className="p-6 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
              <h4 className="text-sm font-bold text-white font-serif uppercase tracking-wider text-[#D4AF37]">
                EXAMPLE DELIVERABLES
              </h4>
              <ul className="space-y-2">
                {project.exampleDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Property Highlights */}
            <div className="p-6 rounded-2xl bg-[#0B0D10] border border-white/10 space-y-3">
              <h4 className="text-sm font-bold text-white font-serif uppercase tracking-wider text-[#D4AF37]">
                PROPERTY HIGHLIGHTS
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.highlights.map((h, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-[#161920] border border-white/10 text-gray-300 text-xs font-semibold">
                    {h}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* 7. PROJECT CTA BANNER */}
          <div className="p-8 rounded-2xl bg-gradient-to-r from-[#161920] via-[#0B0D10] to-[#161920] border border-[#D4AF37]/40 text-center space-y-4 shadow-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>ELEVATE YOUR PROPERTY LISTING</span>
            </div>
            <h3 className="text-2xl font-bold text-white font-serif">
              Want Your Property Presented Like This?
            </h3>
            <p className="text-sm text-gray-300 max-w-xl mx-auto">
              Send us your property details and let's discuss what EstateMotion can create for your upcoming active listing.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  onClose();
                  onRequestDemo(project.serviceUsed);
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-sm hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Get a Property Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 8. RELATED PROJECTS ("MORE WORK") */}
          {fallbackRelated.length > 0 && (
            <div className="pt-6 border-t border-white/10 space-y-4">
              <h4 className="text-lg font-bold text-white font-serif">MORE WORK</h4>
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
                    <h5 className="text-xs font-bold text-white truncate group-hover:text-[#D4AF37] transition">{rel.title}</h5>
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
