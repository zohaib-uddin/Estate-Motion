import React from 'react';
import { Building2, Home, Compass } from 'lucide-react';
import { NavTab } from '../types';

interface NotFoundPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-[80vh] flex items-center justify-center">
      <div className="px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#13161C] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mx-auto">
          <Building2 className="w-8 h-8" />
        </div>

        <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
          404 — Page Not Found
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          This Property Couldn&apos;t Be Found.
        </h1>

        <p className="text-base text-[#9CA3AF] max-w-lg mx-auto leading-relaxed">
          The page or project route you requested may have moved or been updated.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#13161C] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            <span>Explore Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
};
