import React, { useState } from 'react';
import { 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Maximize2, 
  Video, 
  Share2, 
  Layers, 
  Award, 
  Tag, 
  Clock, 
  Sparkles,
  ChevronLeft
} from 'lucide-react';
import { NavTab } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { SEOHead } from './SEOHead';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';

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
  const project: PortfolioProject = PORTFOLIO_PROJECTS.find(p => p.slug === slug) || PORTFOLIO_PROJECTS[0];
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const relatedProjects = PORTFOLIO_PROJECTS.filter(p => p.slug !== project.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDesc,
    provider: {
      '@type': 'Organization',
      name: 'EstateMotion',
    },
    image: project.thumbnail,
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      <SEOHead
        title={`${project.title} | EstateMotion Portfolio`}
        description={project.shortDesc}
        canonicalUrl={`https://estatemotion.com/portfolio/${project.slug}`}
        ogImage={project.thumbnail}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'Portfolio', tab: 'portfolio' },
            { label: project.title }
          ]}
          onNavigate={onNavigate}
        />

        {/* Back Link */}
        <button
          onClick={() => onNavigate('portfolio')}
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-[#D4AF37] transition-colors mb-6 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Portfolio Overview</span>
        </button>

        {/* Hero & Media Player Header */}
        <div className="bg-[#12151C] rounded-3xl overflow-hidden border border-white/10 mb-12 shadow-2xl">
          
          <div className="aspect-video relative overflow-hidden bg-black">
            {isPlayingVideo && project.videoUrl ? (
              <iframe
                src={project.videoUrl}
                title={project.title}
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full relative group">
                <img
                  src={project.galleryImages[activeGalleryIndex] || project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-between p-6 sm:p-10">
                  
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider">
                      {project.status} — {project.badgeType}
                    </span>
                    <span className="text-xs text-gray-300 bg-black/60 px-3 py-1 rounded-md backdrop-blur-md">
                      4K Ultra HD Showcase
                    </span>
                  </div>

                  {project.videoUrl && (
                    <div className="text-center my-auto">
                      <button
                        onClick={() => {
                          setIsPlayingVideo(true);
                          trackEvent('portfolio_video_play', { slug: project.slug, title: project.title });
                        }}
                        className="w-20 h-20 rounded-full bg-[#D4AF37] text-black flex items-center justify-center mx-auto shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer group-hover:shadow-[#D4AF37]/30"
                        aria-label="Play Project Video Walkthrough"
                      >
                        <Play className="w-8 h-8 fill-black ml-1" />
                      </button>
                      <span className="block text-white text-sm font-semibold mt-3 tracking-wide drop-shadow-md">
                        Click to Play 4K Video Presentation
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-300">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#D4AF37]" />
                      <span>{project.location || 'United States'}</span>
                      {project.sqft && (
                        <>
                          <span className="text-gray-600">•</span>
                          <span>{project.sqft}</span>
                        </>
                      )}
                    </div>
                    <span className="text-[#D4AF37] font-semibold">{project.serviceUsed}</span>
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* Gallery Thumbnails */}
          {project.galleryImages.length > 1 && (
            <div className="p-4 bg-[#161920] border-t border-white/5 flex items-center gap-3 overflow-x-auto">
              {project.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsPlayingVideo(false);
                    setActiveGalleryIndex(idx);
                  }}
                  className={`w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    activeGalleryIndex === idx && !isPlayingVideo
                      ? 'border-[#D4AF37] scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Description & Approach */}
          <div className="lg:col-span-2 space-y-10">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">Project Case Overview</span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">{project.title}</h1>
              <p className="text-base text-gray-300 font-light leading-relaxed">{project.shortDesc}</p>
            </div>

            <div className="bg-[#12151C] p-8 rounded-3xl border border-white/10 space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span>Creative Strategy & Approach</span>
              </h2>
              <p className="text-sm text-gray-300 font-light leading-relaxed">{project.approach}</p>
            </div>

            {/* Key Highlights */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Key Property Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.highlights.map((h, i) => (
                  <div key={i} className="bg-[#12151C] p-4 rounded-xl border border-white/5 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="text-sm text-gray-200 font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Example Deliverables Scope */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Media Deliverables Scope</h2>
              <div className="bg-[#12151C] p-6 rounded-2xl border border-white/10 space-y-3">
                {project.exampleDeliverables.map((d, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar CTA & Specs */}
          <div className="space-y-6">
            
            <div className="bg-[#12151C] p-8 rounded-3xl border border-[#D4AF37]/30 space-y-6 sticky top-28">
              <div className="border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">Service Format</span>
                <span className="text-lg font-bold text-white">{project.serviceUsed}</span>
              </div>

              <div className="space-y-3 text-xs text-gray-300">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Status</span>
                  <span className="font-semibold text-[#D4AF37]">{project.status}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Category</span>
                  <span className="font-semibold text-white">{project.category}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Location</span>
                  <span className="font-semibold text-white">{project.location || 'US Nationwide'}</span>
                </div>
                {project.sqft && (
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-gray-400">Property Area</span>
                    <span className="font-semibold text-white">{project.sqft}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  onOpenDemoModal(project.serviceUsed);
                  trackEvent('service_cta_click', { source: 'project_detail_sidebar', project: project.title });
                }}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-bold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Want Something Like This?</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-gray-400 text-center">
                Get a custom demo or quote tailored to your property listing.
              </p>
            </div>

          </div>

        </div>

        {/* Related Projects */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-white mb-6">Explore Other Visual Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((p) => (
              <div 
                key={p.id}
                onClick={() => onNavigate('portfolio', p.slug)}
                className="bg-[#12151C] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer group"
              >
                <div className="aspect-video relative overflow-hidden bg-black">
                  <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] text-[#D4AF37] border border-[#D4AF37]/30 font-semibold uppercase">
                    {p.badgeType}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors">{p.title}</h3>
                  <p className="text-xs text-gray-400 line-clamp-2">{p.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
