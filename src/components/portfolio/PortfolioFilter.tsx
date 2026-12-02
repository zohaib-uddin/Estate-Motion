import React from 'react';
import { Search, SlidersHorizontal, Layers } from 'lucide-react';

interface PortfolioFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}

export const PortfolioFilter: React.FC<PortfolioFilterProps> = ({
  searchQuery,
  onSearchChange,
  totalCount,
}) => {
  return (
    <div className="sticky top-16 z-30 bg-[#0B0D10]/95 backdrop-blur-md border-b border-white/10 py-4 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          {/* Unified All-Categories Header */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-[#D4AF37]/20">
              <Layers className="w-4 h-4" />
              <span>All Categories</span>
            </div>
            <span className="text-xs sm:text-sm text-gray-300 hidden sm:inline">
              Luxury Estates, Homes, Rentals, Land, 3D &amp; Virtual Staging
            </span>
          </div>

          {/* Search Input Bar */}
          <div className="w-full md:w-72 relative shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search projects or services..."
              className="w-full pl-10 pr-14 py-2 rounded-full bg-[#161920] border border-white/15 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-center justify-between text-xs text-gray-400 pt-1">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>
              Showing <strong className="text-white">{totalCount}</strong> projects
            </span>
          </div>
          <span className="hidden sm:inline text-gray-500">
            Click Play on any card or Expand for full showcase
          </span>
        </div>
      </div>
    </div>
  );
};
