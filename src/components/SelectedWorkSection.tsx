import React from 'react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { Sparkles, Play, ArrowRight, ShieldCheck } from 'lucide-react';

interface SelectedWorkSectionProps {
  onViewFullPortfolio: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onViewFullPortfolio,
  onSelectProject,
}) => {
  // Show first 6 cards
  const homepageProjects = PORTFOLIO_PROJECTS.slice(0, 6);

  return (
    <section id="selected-work" className="py-24 bg-[#0B0D10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SELECTED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
              Selected Work & Property Visuals
            </h2>
            <p className="mt-3 text-gray-400 text-base max-w-2xl">
              A few examples of how EstateMotion can transform property visuals into marketing-ready content.
            </p>
          </div>

          <button
            onClick={onViewFullPortfolio}
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-xs sm:text-sm hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homepageProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                onViewFullPortfolio();
              }}
              className="group bg-[#161920] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/15 flex flex-col cursor-pointer"
            >
              {/* Thumbnail Header Container */}
              <div className="relative h-56 w-full overflow-hidden bg-black">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

                {/* Status Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/85 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-bold tracking-wider uppercase backdrop-blur-md flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                  <span>{project.status}</span>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-5 h-5 fill-black ml-0.5" />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#D4AF37] font-semibold mb-1">
                    <span>{project.category}</span>
                    <span className="text-gray-400 text-[11px]">{project.categoryGroup}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug font-serif">
                    {project.title}
                  </h3>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-gray-300">
                  <span>{project.serviceUsed}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Portfolio Link CTA */}
        <div className="text-center pt-4">
          <button
            onClick={onViewFullPortfolio}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#161920] text-gray-200 hover:text-white font-bold text-sm border border-white/15 hover:border-[#D4AF37] transition cursor-pointer"
          >
            <span>Explore All Work in Portfolio</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>

      </div>
    </section>
  );
};
