import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NavTab } from '../types';
import { EstateMotionLogo } from './EstateMotionLogo';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenDemoModal,
}) => {
  const [hasSolidBg, setHasSolidBg] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateNavbarState = () => {
      if (activeTab === 'home') {
        const comparisonEl = document.getElementById('comparison-section');
        if (comparisonEl) {
          const rect = comparisonEl.getBoundingClientRect();
          setHasSolidBg(rect.top <= 72);
          return;
        }
      }
      setHasSolidBg(window.scrollY > 20);
    };

    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });
    window.addEventListener('resize', updateNavbarState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavbarState);
      window.removeEventListener('resize', updateNavbarState);
    };
  }, [activeTab]);

  const navLinks: { id: NavTab; label: string; href: string }[] = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
    { id: 'pricing', label: 'Pricing', href: '/pricing' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (tabId: NavTab, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const showBlackBar = hasSolidBg || mobileMenuOpen;

  return (
    <>
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          onTouchStart={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 md:hidden bg-black/45"
          aria-hidden="true"
        />
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showBlackBar
            ? 'bg-[#0B0D10]/96 border-b border-white/10 py-3.5 backdrop-blur-md'
            : activeTab === 'home'
            ? 'bg-transparent border-b border-transparent py-4'
            : 'bg-[#0B0D10]/85 border-b border-white/10 py-3.5 backdrop-blur-md'
        }`}
      >
      <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
        {/* Zone 1: Brand Wordmark pinned at far-left corner */}
        <a
          href="/"
          onClick={(e) => handleNavClick('home', e)}
          className="justify-self-start flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg"
        >
          <EstateMotionLogo variant="navbar" />
        </a>

        {/* Zone 2: Exact Horizontal Center Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center justify-self-center gap-5 lg:gap-7"
        >
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(link.id, e)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#D4AF37]' : 'text-gray-200 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D4AF37]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA pinned at far-right corner */}
        <div className="hidden md:flex justify-self-end items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenDemoModal()}
            className="px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-semibold text-sm transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get a Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden shrink-0">
          {!mobileMenuOpen && (
            <button
              type="button"
              onClick={() => onOpenDemoModal()}
              className="px-3.5 py-2 rounded-lg bg-[#D4AF37] text-[#0B0D10] text-xs font-bold whitespace-nowrap cursor-pointer min-h-[40px]"
            >
              Get Demo
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2.5 rounded-lg bg-[#13161C] border border-white/10 text-gray-200 hover:text-white cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0D10]/98 border-b border-white/10 px-4 pt-3 pb-5 mt-2 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(link.id, e)}
                className={`px-4 py-3 rounded-lg text-left text-sm font-medium transition-colors ${
                  activeTab === link.id
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/40'
                    : 'bg-[#13161C] text-gray-300 hover:text-white border border-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDemoModal();
            }}
            className="w-full py-3 rounded-lg bg-[#D4AF37] text-[#0B0D10] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Request a Property Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
      </header>
    </>
  );
};
