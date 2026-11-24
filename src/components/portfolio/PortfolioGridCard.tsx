import React from 'react';
import { PortfolioProject } from '../../data/portfolioData';
import { Play, ArrowRight, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

interface PortfolioGridCardProps {
  project: PortfolioProject;
  onViewProject: (project: PortfolioProject) => void;
}

export const PortfolioGridCard: React.FC<PortfolioGridCardProps> = ({
  project,
  onViewProject,
}) => {
  return (
    <div
      onClick={() => onViewProject(project)}
      className="group bg-[#161920] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/15 flex flex-col cursor-pointer"
    >
      
      {/* Thumbnail Header Container */}
      <div className="relative h-60 w-full overflow-hidden bg-black">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-transparent to-black/40" />

        {/* Demo / Status Badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/85 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-bold tracking-wider uppercase backdrop-blur-md flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
          <span>{project.status}</span>
        </div>

        {/* Badge Type (AI, Virtual Staging, 3D) */}
        {project.badgeType && project.badgeType !== 'DEMO PROJECT' && (
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-extrabold uppercase">
            {project.badgeType}
          </div>
        )}

        {/* Play Icon Button Overlay */}
        <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
          <Play className="w-5 h-5 fill-black ml-0.5" />
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span className="text-[#D4AF37] font-semibold">{project.category}</span>
            {project.sqft && <span className="text-gray-400">{project.sqft}</span>}
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug font-serif">
            {project.title}
          </h3>

          <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
            {project.shortDesc}
          </p>
        </div>

        {/* Highlights */}
        <div className="space-y-1 border-t border-white/5 pt-3">
          {project.highlights.slice(0, 2).map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-300">
              <CheckCircle2 className="w-3 h-3 text-[#D4AF37] shrink-0" />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewProject(project);
          }}
          className="w-full py-2.5 rounded-xl bg-white/5 group-hover:bg-[#D4AF37] group-hover:text-black text-gray-200 text-xs font-semibold border border-white/10 group-hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>View Project</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
