import React from 'react';
import { PortfolioProject } from '../../data/portfolioData';
import { Play, Sparkles, ArrowRight, ShieldCheck, Film, CheckCircle2 } from 'lucide-react';

interface FeaturedProjectCardProps {
  project: PortfolioProject;
  onViewProject: (project: PortfolioProject) => void;
}

export const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
  onViewProject,
}) => {
  return (
    <section className="py-8 bg-[#0B0D10]/72">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Featured Section Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>FEATURED DEMO SHOWCASE</span>
          </div>
          <span className="text-xs text-gray-400">Cinematic Masterpiece</span>
        </div>

        {/* Featured Card Box */}
        <div className="bg-[#161920] rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl hover:border-[#D4AF37]/60 transition-all duration-300 group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Visual Preview / Video Thumbnail Column (7 cols) */}
            <div className="lg:col-span-7 relative bg-black min-h-[320px] lg:min-h-[460px] overflow-hidden">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/50" />

              {/* Status Badge */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-black/80 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold tracking-wider uppercase backdrop-blur-md flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{project.status}</span>
              </div>

              {/* Category Pill */}
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-[#161920]/90 border border-white/10 text-white text-xs font-semibold backdrop-blur-md">
                {project.category}
              </div>

              {/* Central Play Button */}
              <button
                onClick={() => onViewProject(project)}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black flex items-center justify-center shadow-2xl shadow-[#D4AF37]/40 group-hover:scale-110 transition-transform duration-300 cursor-pointer"
                aria-label={`Play feature video for ${project.title}`}
              >
                <Play className="w-8 h-8 fill-black ml-1" />
              </button>

              <div className="absolute bottom-4 left-4 text-xs text-white/80 font-medium bg-black/60 px-3 py-1 rounded-md backdrop-blur-sm">
                4K Ultra HD • Cinematic Motion
              </div>
            </div>

            {/* Content Details Column (5 cols) */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6 bg-gradient-to-b from-[#161920] to-[#0F1115]">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold tracking-wide">
                  <Film className="w-4 h-4" />
                  <span>{project.serviceUsed}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif leading-tight">
                  {project.title}
                </h2>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {project.shortDesc}
                </p>

                {/* Highlights List */}
                <div className="pt-2 space-y-2 border-t border-white/10">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Key Presentation Highlights:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => onViewProject(project)}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-sm hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>View Full Project Showcase</span>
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
