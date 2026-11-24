import React from 'react';
import { Building2, ArrowRight, Home, Compass } from 'lucide-react';
import { NavTab } from '../types';

interface NotFoundPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 bg-[#0B0D10] text-gray-100 min-h-[85vh] flex items-center justify-center">
      <div className="px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto text-center space-y-6">
        
        <div className="w-20 h-20 rounded-3xl bg-[#161920] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mx-auto shadow-2xl">
          <Building2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
          404 — Page Not Found
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          This Property Couldn't Be Found.
        </h1>

        <p className="text-base sm:text-lg text-gray-300 font-light max-w-lg mx-auto leading-relaxed">
          The page or property concept you're looking for may have moved, been renamed, or no longer exists.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Back Home</span>
          </button>

          <button
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            <span>Explore Portfolio</span>
          </button>
        </div>

      </div>
    </div>
  );
};
