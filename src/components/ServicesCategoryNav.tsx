import React, { useState, useEffect } from 'react';
import { Video, Sparkles, Compass, Box, Image, Layers, Smartphone, Sliders } from 'lucide-react';

interface CategoryNavProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CATEGORIES = [
  { id: 'service-walkthroughs', label: 'Walkthrough Videos', icon: Video },
  { id: 'service-ai-videos', label: 'AI Property Videos', icon: Sparkles },
  { id: 'service-land-tours', label: 'Land Tours', icon: Compass },
  { id: 'service-3d-visualization', label: '3D Visualization', icon: Box },
  { id: 'service-ai-images', label: 'AI Property Images', icon: Image },
  { id: 'service-virtual-staging', label: 'Virtual Staging', icon: Layers },
  { id: 'service-social-reels', label: 'Social Media Reels', icon: Smartphone },
  { id: 'service-custom-media', label: 'Custom Media', icon: Sliders },
];

export const ServicesCategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div className="sticky top-[64px] z-40 bg-[#0B0D10]/95 backdrop-blur-xl border-y border-white/10 py-3 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Horizontal scrollable category nav bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider whitespace-nowrap pr-2 hidden lg:inline-block">
            Jump to:
          </span>

          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 border ${
                  isActive
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 font-bold'
                    : 'bg-[#161920]/80 text-gray-300 hover:text-white border-white/10 hover:border-white/30 hover:bg-[#20242f]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black fill-black' : 'text-[#D4AF37]'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
