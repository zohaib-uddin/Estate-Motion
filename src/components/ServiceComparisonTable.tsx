import React from 'react';
import { Check, ArrowRight, Table } from 'lucide-react';

interface ServiceComparisonTableProps {
  onRequestDemo: (serviceName: string) => void;
}

const COMPARISON_DATA = [
  {
    service: 'Walkthrough Videos',
    bestFor: 'Communicating layout, room flow, atmosphere & scale before visits',
    format: '16:9 Landscape & 9:16 Vertical HD/4K',
    idealProperty: 'Residential Listings, Luxury Homes, Model Homes',
  },
  {
    service: 'AI Property Videos',
    bestFor: 'Transforming photos into engaging motion stories quickly',
    format: 'Video file (MP4, 1080p / 4K)',
    idealProperty: 'Airbnb, Listings with photos, Promotions',
  },
  {
    service: 'Land Tours',
    bestFor: 'Showing terrain, property line overlays & acreage scale',
    format: 'Aerial Flyover Video & Boundary Graphics',
    idealProperty: 'Acreage, Vacant Land, Ranches, Lots',
  },
  {
    service: '3D Visualization',
    bestFor: 'Visualizing unbuilt spaces, concepts & new construction',
    format: '3D Isometric Renderings & Interactive Views',
    idealProperty: 'New Construction, Renovations, Investment Concepts',
  },
  {
    service: 'AI Property Images',
    bestFor: 'Lighting balance, sky enhancement & hero cover photos',
    format: 'High-Res JPG / PNG',
    idealProperty: 'MLS Hero Cover Photos, Socials, Marketing',
  },
  {
    service: 'Virtual Staging',
    bestFor: 'Informing buyers by populating empty vacant rooms with style',
    format: 'High-Res Staged Images',
    idealProperty: 'Vacant Listings, Fixer-Uppers, Model Residences',
  },
  {
    service: 'Property Social Reels',
    bestFor: 'Fast-paced, high-engagement 15–30s social media content',
    format: '9:16 Vertical Video (Instagram, TikTok)',
    idealProperty: 'All Listings, Agent Branding, Short-term Rentals',
  },
  {
    service: 'Custom Property Media',
    bestFor: 'Tailored multi-service media campaigns & multi-listing portfolios',
    format: 'Custom Combination Deliverables',
    idealProperty: 'Agencies, Boutique Rentals, Luxury Estates',
  },
];

export const ServiceComparisonTable: React.FC<ServiceComparisonTableProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-10 sm:py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Table className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>SERVICE MATRIX</span>
          </div>
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
            Service Comparison Overview
          </h2>
          <p className="text-gray-300 text-xs sm:text-lg">
            Compare all EstateMotion property media services side-by-side to choose the best visual format for your property.
          </p>
        </div>

        {/* Mobile Stacked Cards (< 768px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:hidden">
          {COMPARISON_DATA.map((row, idx) => (
            <div
              key={idx}
              className="bg-[#0B0D10]/90 rounded-xl sm:rounded-2xl border border-white/10 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1.5 sm:space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white font-serif">{row.service}</h3>
                <p className="text-[11px] sm:text-xs text-gray-300 leading-relaxed">{row.bestFor}</p>
                <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] sm:text-xs">
                  <div>
                    <span className="text-gray-400">Format: </span>
                    <span className="font-mono text-[#D4AF37]">{row.format}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Ideal For: </span>
                    <span className="text-gray-200">{row.idealProperty}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRequestDemo(row.service)}
                className="w-full py-2 rounded-lg sm:rounded-xl bg-[#161920] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition cursor-pointer"
              >
                Request Demo
              </button>
            </div>
          ))}
        </div>

        {/* Desktop Comparison Table (>= 768px) */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/10 shadow-2xl bg-[#0B0D10]/90">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="bg-[#161920] border-b border-white/10 text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                <th className="py-4 px-5 lg:px-6">Service</th>
                <th className="py-4 px-5 lg:px-6">Best For</th>
                <th className="py-4 px-5 lg:px-6">Primary Format</th>
                <th className="py-4 px-5 lg:px-6">Ideal Property Type</th>
                <th className="py-4 px-5 lg:px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm text-gray-300">
              {COMPARISON_DATA.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-[#161920]/60 transition-colors group"
                >
                  <td className="py-4 px-5 lg:px-6 font-bold text-white font-serif group-hover:text-[#D4AF37] transition-colors">
                    {row.service}
                  </td>
                  <td className="py-4 px-5 lg:px-6 text-xs text-gray-300 leading-relaxed max-w-xs">
                    {row.bestFor}
                  </td>
                  <td className="py-4 px-5 lg:px-6 text-xs font-mono text-[#D4AF37]">
                    {row.format}
                  </td>
                  <td className="py-4 px-5 lg:px-6 text-xs text-gray-300">
                    {row.idealProperty}
                  </td>
                  <td className="py-4 px-5 lg:px-6 text-right">
                    <button
                      type="button"
                      onClick={() => onRequestDemo(row.service)}
                      className="px-4 py-2 rounded-full bg-[#161920] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition cursor-pointer whitespace-nowrap shadow"
                    >
                      Request Demo
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};
