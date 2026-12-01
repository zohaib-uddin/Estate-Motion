import React, { useState, useMemo } from 'react';
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_FEATURED_PROJECT,
  PortfolioProject,
} from '../data/portfolioData';
import { PortfolioHero } from './portfolio/PortfolioHero';
import { PortfolioFilter } from './portfolio/PortfolioFilter';
import { FeaturedProjectCard } from './portfolio/FeaturedProjectCard';
import { PortfolioGridCard } from './portfolio/PortfolioGridCard';
import { ProjectDetailModal } from './portfolio/ProjectDetailModal';
import { SocialReelsShowcase } from './portfolio/SocialReelsShowcase';
import { DemoLibrarySection } from './portfolio/DemoLibrarySection';
import { FinalPortfolioCta } from './portfolio/FinalPortfolioCta';
import { SEOHead } from './SEOHead';
import { NavTab } from '../types';

interface PortfolioPageProps {
  onOpenDemoModal: (serviceName?: string) => void;
  onNavigateTab: (tabId: NavTab, subSlug?: string) => void;
}

const CATEGORIES = [
  'All',
  'Luxury',
  'Airbnb',
  'Land',
  'AI Visuals',
  '3D',
  'Virtual Staging',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenDemoModal,
  onNavigateTab,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((proj) => {
      const matchesCategory =
        activeCategory === 'All' ||
        proj.categoryGroup === activeCategory ||
        proj.category.toLowerCase().includes(activeCategory.toLowerCase());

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
    <div className="bg-[#0B0D10]/78 text-white min-h-screen">
      <SEOHead
        title="Real Estate Video & AI Portfolio | EstateMotion"
        description="Explore EstateMotion 4K property walkthroughs, AI virtual staging, aerial land boundary videos, and 3D property layouts."
        canonicalUrl="https://estatemotion.com/portfolio"
      />

      <PortfolioHero
        onRequestDemo={() => onOpenDemoModal()}
        onViewServices={() => onNavigateTab('services')}
      />

      <FeaturedProjectCard
        project={PORTFOLIO_FEATURED_PROJECT}
        onViewProject={(proj) => setSelectedProject(proj)}
      />

      <PortfolioFilter
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        totalCount={filteredProjects.length}
      />

      <section className="py-12 bg-[#0B0D10]/70">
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
            <div className="py-16 text-center bg-[#13161C] rounded-2xl border border-white/10 space-y-3">
              <p className="text-[#9CA3AF] text-base">
                No projects matched "<strong className="text-white">{searchQuery || activeCategory}</strong>".
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B0D10] text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <SocialReelsShowcase onRequestDemo={(service) => onOpenDemoModal(service)} />

      <DemoLibrarySection onRequestDemo={(service) => onOpenDemoModal(service)} />

      <FinalPortfolioCta
        onRequestDemo={() => onOpenDemoModal()}
        onViewServices={() => onNavigateTab('services')}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestDemo={(service) => onOpenDemoModal(service)}
        onSelectRelatedProject={(proj) => setSelectedProject(proj)}
      />
    </div>
  );
};
