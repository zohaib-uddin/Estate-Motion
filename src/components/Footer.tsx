import React from 'react';
import { Play, Sparkles, ArrowUp } from 'lucide-react';
import { NavTab } from '../types';

interface FooterProps {
  onNavigate: (tab: NavTab, subSlug?: string) => void;
  onOpenDemoModal: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemoModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serviceSubLinks = [
    { label: 'Property Walkthroughs', slug: 'property-walkthroughs' },
    { label: 'AI Property Videos', slug: 'ai-property-videos' },
    { label: 'Land Tours', slug: 'land-tours' },
    { label: '3D Visualization', slug: '3d-visualization' },
    { label: 'Virtual Staging', slug: 'virtual-staging' },
    { label: 'Property Images', slug: 'property-images' },
    { label: 'Social Media Content', slug: 'social-media-content' },
  ];

  return (
    <footer className="bg-[#0B0D10] border-t border-white/10 text-gray-400 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Call to Action Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#161920] via-[#1F232D] to-[#161920] border border-[#D4AF37]/30 mb-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>READY TO ELEVATE YOUR LISTING?</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Have a Property to Showcase?
            </h3>
            <p className="text-gray-300 text-sm max-w-xl">
              Turn your residential property, luxury estate, land parcel, or Airbnb listing into a high-converting cinematic visual experience.
            </p>
          </div>

          <button
            onClick={() => onOpenDemoModal()}
            className="px-8 py-4 rounded-full bg-[#D4AF37] hover:bg-[#E5C158] text-black font-extrabold text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#D4AF37]/20 shrink-0 cursor-pointer"
          >
            Get a Property Demo
          </button>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#735706] p-[1px]">
                <div className="w-full h-full bg-[#0B0D10] rounded-[11px] flex items-center justify-center">
                  <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37] ml-0.5" />
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Estate<span className="text-[#D4AF37]">Motion</span>
              </span>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Cinematic real estate visuals, AI-powered property content and modern marketing solutions for properties that deserve to stand out.
            </p>

            <div className="text-xs text-gray-500 pt-2">
              Serving Agents, Owners, Airbnb Hosts & Property Professionals across North America.
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'pricing', label: 'Pricing' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
                { id: 'demo-landing', label: 'Sample Outreach Concept' },
                { id: 'privacy', label: 'Privacy Policy' },
                { id: 'terms', label: 'Terms of Service' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id as NavTab)}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {serviceSubLinks.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate('service-detail', item.slug)}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Marketing Promise */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
              Property Focus
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>• Residential Homes</li>
              <li>• Luxury Estates ($1M+)</li>
              <li>• Airbnb & Vacation Stays</li>
              <li>• Land & Acreage Parcels</li>
              <li>• Model Home Communities</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © 2026 EstateMotion. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Built for Real Estate Marketing</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-[#161920] border border-white/10 hover:border-[#D4AF37] text-gray-300 hover:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1 text-[11px]"
              aria-label="Scroll to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
