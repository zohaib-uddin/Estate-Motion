import React, { useState, useMemo } from 'react';
import { PORTFOLIO_PROJECTS, PORTFOLIO_FEATURED_PROJECT, PortfolioProject } from '../data/portfolioData';
import { PortfolioHero } from './portfolio/PortfolioHero';
import { PortfolioFilter } from './portfolio/PortfolioFilter';
import { FeaturedProjectCard } from './portfolio/FeaturedProjectCard';
import { PortfolioGridCard } from './portfolio/PortfolioGridCard';
import { ProjectDetailModal } from './portfolio/ProjectDetailModal';
import { BeforeAfterShowcaseSection } from './portfolio/BeforeAfterShowcaseSection';
import { AiVisualizationShowcase } from './portfolio/AiVisualizationShowcase';
import { LandPortfolioSection } from './portfolio/LandPortfolioSection';
import { AirbnbPortfolioSection } from './portfolio/AirbnbPortfolioSection';
import { LuxuryPortfolioSection } from './portfolio/LuxuryPortfolioSection';
import { SocialReelsShowcase } from './portfolio/SocialReelsShowcase';
import { ThreeDVisualizationShowcase } from './portfolio/ThreeDVisualizationShowcase';
import { DemoLibrarySection } from './portfolio/DemoLibrarySection';
import { FinalPortfolioCta } from './portfolio/FinalPortfolioCta';

interface PortfolioPageProps {
  onOpenDemoModal: (serviceName?: string) => void;
  onNavigateTab: (tabId: string) => void;
}

const CATEGORIES = [
  'All',
  'Homes',
  'Luxury',
  'Airbnb',
  'Land',
  'AI Visuals',
  '3D',
  'Virtual Staging',
  'Social Reels'
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenDemoModal,
  onNavigateTab,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  // Filter projects by activeCategory and searchQuery
  const filteredProjects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((proj) => {
      // Category filter
      const matchesCategory =
        activeCategory === 'All' ||
        proj.categoryGroup === activeCategory ||
        proj.category.toLowerCase().includes(activeCategory.toLowerCase());

      // Search query filter
      const matchesSearch =
        !searchQuery ||
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.serviceUsed.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-[#0B0D10] text-white min-h-screen">
      
      {/* 1. Portfolio Hero */}
      <PortfolioHero
        onRequestDemo={() => onOpenDemoModal()}
        onViewServices={() => onNavigateTab('services')}
      />

      {/* 2. Featured Project Card */}
      <FeaturedProjectCard
        project={PORTFOLIO_FEATURED_PROJECT}
        onViewProject={(proj) => setSelectedProject(proj)}
      />

      {/* 3. Sticky Filter & Search Bar */}
      <PortfolioFilter
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        totalCount={filteredProjects.length}
      />

      {/* 4. Filtered Portfolio Grid */}
      <section className="py-12 bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <PortfolioGridCard
                  key={project.id}
                  project={project}
                  onViewProject={(proj) => setSelectedProject(proj)}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-[#161920] rounded-2xl border border-white/10 space-y-3">
              <p className="text-gray-400 text-base">
                No projects matched your filter query "<strong className="text-white">{searchQuery || activeCategory}</strong>".
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-full bg-[#D4AF37] text-black text-xs font-bold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Before & After Transformation Section */}
      <BeforeAfterShowcaseSection
        onRequestDemo={() => onOpenDemoModal()}
      />

      {/* 6. AI-Powered Visuals Showcase */}
      <AiVisualizationShowcase
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 7. Land & Acreage Showcase */}
      <LandPortfolioSection
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 8. Airbnb & Vacation Rental Showcase */}
      <AirbnbPortfolioSection
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 9. Luxury Collection Showcase */}
      <LuxuryPortfolioSection
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 10. Short-Form Vertical Social Reels (9:16) */}
      <SocialReelsShowcase
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 11. 3D Property & Layout Visualization */}
      <ThreeDVisualizationShowcase
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 12. Demo Library & Production Workflow Process */}
      <DemoLibrarySection
        onRequestDemo={(service) => onOpenDemoModal(service)}
      />

      {/* 13. Final Bottom CTA Banner */}
      <FinalPortfolioCta
        onRequestDemo={() => onOpenDemoModal()}
        onViewServices={() => onNavigateTab('services')}
      />

      {/* Reusable Project Detail Modal Template */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestDemo={(service) => onOpenDemoModal(service)}
        onSelectRelatedProject={(proj) => setSelectedProject(proj)}
      />

    </div>
  );
};
