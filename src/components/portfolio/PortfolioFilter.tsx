import React from 'react';
import { Search, SlidersHorizontal, Check } from 'lucide-react';

interface PortfolioFilterProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}

export const PortfolioFilter: React.FC<PortfolioFilterProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalCount,
}) => {
  return (
    <div className="sticky top-16 z-30 bg-[#0B0D10]/95 backdrop-blur-md border-b border-white/10 py-4 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Mobile & Desktop Filter Buttons - Scrollable */}
          <div className="w-full md:w-auto overflow-x-auto scrollbar-none pb-1 flex items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black shadow-lg shadow-[#D4AF37]/20 scale-105'
                      : 'bg-[#161920] text-gray-300 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {isActive && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input Bar */}
          <div className="w-full md:w-72 relative shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search projects or services..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#161920] border border-white/15 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Counter & Active Filter Badge Indicator */}
        <div className="flex items-center justify-between text-xs text-gray-400 pt-1">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Showing <strong className="text-white">{totalCount}</strong> projects</span>
            {activeCategory !== 'All' && (
              <span className="bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] px-2 py-0.5 rounded text-[11px] font-semibold">
                Category: {activeCategory}
              </span>
            )}
          </div>
          <span className="hidden sm:inline text-gray-500">All work labeled as DEMO / CONCEPT or CLIENT project</span>
        </div>

      </div>
    </div>
  );
};
