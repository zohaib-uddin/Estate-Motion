import React from 'react';
import { Play } from 'lucide-react';
import { NavTab } from '../types';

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
    <footer className="bg-[#0B0D10]/95 border-t border-white/10 text-gray-400 pt-14 pb-24 md:pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="w-8 h-8 rounded-lg bg-[#13161C] border border-[#D4AF37]/40 flex items-center justify-center">
                <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37] ml-0.5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                Estate<span className="text-[#D4AF37]">Motion</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-xs">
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

          {/* Pages & Legal */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Pages & Legal
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {pageLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {serviceSubLinks.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/services/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('service-detail', item.slug);
                    }}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Resources */}
          <div className="space-y-3 text-xs">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Direct Contact
            </h4>
            <p>
              <span className="text-gray-500 block">Email</span>
              <a
                href="mailto:contact@estatemotion.com"
                className="text-gray-200 hover:text-[#D4AF37] transition-colors font-medium"
              >
                contact@estatemotion.com
              </a>
            </p>
            <p>
              <span className="text-gray-500 block">Turnaround</span>
              <span className="text-gray-200 font-medium">24–48 Hours Nationwide</span>
            </p>
            <p>
              <span className="text-gray-500 block">XML Sitemap</span>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-[#D4AF37] transition-colors font-medium"
              >
                /sitemap.xml
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>© 2026 EstateMotion. All rights reserved.</div>
          <div>Real Estate Visual Media &amp; AI Property Visualization</div>
        </div>
      </div>
    </footer>
  );
};
