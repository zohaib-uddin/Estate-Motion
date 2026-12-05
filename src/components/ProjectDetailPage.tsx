import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  ChevronLeft,
  X,
} from 'lucide-react';
import { NavTab } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { SEOHead } from './SEOHead';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { CinematicVideoPlayer } from './CinematicVideoPlayer';
import { ProjectCoverMedia } from './portfolio/ProjectCoverMedia';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (tab: NavTab, subSlug?: string) => void;
  onOpenDemoModal: (serviceName?: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenDemoModal,
}) => {
  const project: PortfolioProject =
    PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || PORTFOLIO_PROJECTS[0];
  const [activeFormat, setActiveFormat] = useState<'16:9' | '9:16'>('16:9');
  const [theaterOpen, setTheaterOpen] = useState(false);

  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDesc,
    provider: {
      '@type': 'Organization',
      name: 'EstateMotion',
    },
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title={`${project.title} | EstateMotion Portfolio`}
        description={project.shortDesc}
        canonicalUrl={`https://estatemotion.com/portfolio/${project.slug}`}
        ogImage={project.thumbnail}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: 'Portfolio', tab: 'portfolio' }, { label: project.title }]}
          onNavigate={onNavigate}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2 bg-[#13161C] p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => setActiveFormat('16:9')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                activeFormat === '16:9' ? 'bg-[#D4AF37] text-[#0B0D10]' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              16:9 Widescreen
            </button>
            <button
              type="button"
              onClick={() => setActiveFormat('9:16')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                activeFormat === '9:16' ? 'bg-[#D4AF37] text-[#0B0D10]' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              9:16 Reel
            </button>
          </div>
        </div>

        {/* Main Video Showcase */}
        <div className="bg-[#13161C] rounded-3xl overflow-hidden border border-white/10 mb-12 shadow-2xl p-2 sm:p-4">
          <CinematicVideoPlayer
            title={project.title}
            subtitle={project.serviceUsed}
            poster={project.thumbnail}
            videoUrl={project.videoUrl}
            aspectRatio={activeFormat}
            slides={project.galleryImages}
            autoPlay
            initialMuted
            onExpandClick={() => setTheaterOpen(true)}
          />
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                {project.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">{project.title}</h1>
              <p className="text-base text-[#9CA3AF] leading-relaxed">{project.shortDesc}</p>
            </div>

            <div className="bg-[#13161C] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span>Creative Strategy</span>
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">{project.approach}</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Highlights & Deliverables</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[...project.highlights, ...project.exampleDeliverables].map((h, i) => (
                  <div
                    key={i}
                    className="bg-[#13161C] p-4 rounded-xl border border-white/10 flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#F3F4F6]">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-[#13161C] p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 space-y-6 sticky top-28">
              <div className="border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                  Service Used
                </span>
                <span className="text-lg font-bold text-white">{project.serviceUsed}</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1.5 border-b border-white/10">
                  <span className="text-[#9CA3AF]">Location</span>
                  <span className="font-semibold text-white flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {project.location || 'Remote Delivery'}
                  </span>
                </div>
                {project.sqft && (
                  <div className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-[#9CA3AF]">Scale</span>
                    <span className="font-semibold text-white">{project.sqft}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpenDemoModal(project.serviceUsed)}
                className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Similar ($200+)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">More Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((p) => (
              <div
                key={p.id}
                onClick={() => onNavigate('portfolio', p.slug)}
                className="bg-[#13161C] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer group"
              >
                <div className="aspect-video relative overflow-hidden bg-black">
                  <ProjectCoverMedia
                    thumbnail={p.thumbnail}
                    videoUrl={p.videoUrl}
                    videoSourceType={p.videoSourceType}
                    alt={p.title}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold text-[#D4AF37] uppercase">{p.category}</span>
                  <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Large Theater Modal */}
      {theaterOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-6"
          onClick={() => setTheaterOpen(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className={`w-full max-h-full flex flex-col bg-[#13161C] rounded-2xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl ${
              activeFormat === '9:16' ? 'max-w-md sm:max-w-lg' : 'max-w-4xl lg:max-w-5xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-4 sm:px-5 py-3 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-white truncate">{project.title}</span>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 text-gray-200 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <div
              className={`flex-1 min-h-0 p-1.5 sm:p-3 bg-[#0B0D10] ${
                activeFormat === '9:16'
                  ? 'overflow-hidden flex items-center justify-center'
                  : 'overflow-y-auto em-modal-scroll'
              }`}
            >
              <CinematicVideoPlayer
                title={project.title}
                poster={project.thumbnail}
                videoUrl={project.videoUrl}
                aspectRatio={activeFormat}
                slides={project.galleryImages}
                autoPlay
                initialMuted={false}
                isExpandedModal
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
