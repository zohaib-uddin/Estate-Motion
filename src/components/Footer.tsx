import React from 'react';
import { NavTab } from '../types';
import { EstateMotionLogo } from './EstateMotionLogo';

interface FooterProps {
  onNavigate: (tab: NavTab, subSlug?: string) => void;
  onOpenDemoModal: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemoModal }) => {
  const pageLinks: { id: NavTab; label: string; href: string }[] = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
    { id: 'pricing', label: 'Pricing', href: '/pricing' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
    { id: 'privacy', label: 'Privacy Policy', href: '/privacy-policy' },
    { id: 'terms', label: 'Terms & Conditions', href: '/terms' },
  ];

  const serviceSubLinks = [
    { label: 'Property Walkthroughs', slug: 'property-walkthroughs' },
    { label: 'AI Property Videos', slug: 'ai-property-videos' },
    { label: 'Land & Acreage Tours', slug: 'land-tours' },
    { label: '3D Visualization', slug: '3d-visualization' },
    { label: 'Virtual Staging', slug: 'virtual-staging' },
    { label: 'Social Media Reels', slug: 'social-media-content' },
  ];

  return (
    <footer className="bg-[#0B0D10]/95 border-t border-white/10 text-gray-400 pt-10 pb-16 md:pt-14 md:pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 pb-7 md:pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center"
            >
              <EstateMotionLogo variant="footer" />
            </a>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Cinematic 4K property walkthroughs, AI virtual staging, and aerial tours starting at $200 per property.
            </p>

            <button
              type="button"
              onClick={() => onOpenDemoModal()}
              className="px-4 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] text-xs font-bold transition-colors cursor-pointer"
            >
              Get a Property Demo
            </button>
          </div>

          {/* Pages & Legal (Left) + Services (Right) side-by-side on all screens */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5 sm:gap-8">
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
                Pages &amp; Legal
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                {pageLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="hover:text-[#D4AF37] transition-colors cursor-pointer inline-block py-0.5"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
                Services
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                {serviceSubLinks.map((item) => (
                  <li key={item.slug}>
                    <a
                      href={`/services/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('service-detail', item.slug);
                      }}
                      className="hover:text-[#D4AF37] transition-colors cursor-pointer text-left inline-block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Contact — Centered flex-wrap row on mobile, stacked column on desktop */}
          <div className="lg:col-span-3 pt-4 border-t border-white/10 lg:border-t-0 lg:pt-0 text-xs">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4 text-center lg:text-left">
              Direct Contact
            </h4>
            <div className="flex flex-wrap items-start justify-center lg:flex-col lg:items-start gap-x-6 gap-y-3 text-center lg:text-left">
              <div>
                <span className="text-gray-500 block">Email</span>
                <a
                  href="mailto:contact@estatemotion.com"
                  className="text-gray-200 hover:text-[#D4AF37] transition-colors font-medium break-all"
                >
                  contact@estatemotion.com
                </a>
              </div>
              <div>
                <span className="text-gray-500 block">Turnaround</span>
                <span className="text-gray-200 font-medium">24–48 Hours Nationwide</span>
              </div>
              <div>
                <span className="text-gray-500 block">XML Sitemap</span>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-200 hover:text-[#D4AF37] transition-colors font-medium"
                >
                  /sitemap.xml
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-[11px] sm:text-xs text-gray-500 text-center sm:text-left">
          <div>© 2026 EstateMotion. All rights reserved.</div>
          <div>Real Estate Visual Media &amp; AI Property Visualization</div>
        </div>
      </div>
    </footer>
  );
};
