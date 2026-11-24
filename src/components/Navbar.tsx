import React, { useState, useEffect } from 'react';
import { Play, Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { NavTab } from '../types';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenDemoModal: (preselectedService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenDemoModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tabId: NavTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-[#0B0D10]/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#B89225] to-[#735706] p-[1px] shadow-lg shadow-[#D4AF37]/10 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0B0D10] rounded-[11px] flex items-center justify-center relative overflow-hidden">
                <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37] ml-0.5" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
                Estate<span className="text-[#D4AF37]">Motion</span>
              </span>
              <span className="block text-[10px] tracking-widest text-gray-400 uppercase -mt-1 font-medium">
                Real Estate Media & AI
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#161920]/80 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === link.id
                    ? 'bg-[#D4AF37] text-black shadow-md font-semibold'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('portfolio')}
              className="text-sm font-medium text-gray-300 hover:text-white px-3 py-2 transition-colors"
            >
              View Our Work
            </button>
            <button
              onClick={() => onOpenDemoModal()}
              className="relative group overflow-hidden rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] p-[1px] font-medium text-sm transition-transform active:scale-95 shadow-lg shadow-[#D4AF37]/15"
            >
              <div className="px-5 py-2 rounded-full bg-[#0B0D10] group-hover:bg-transparent transition-colors duration-300 flex items-center gap-2 text-white group-hover:text-black">
                <Sparkles className="w-4 h-4 text-[#D4AF37] group-hover:text-black transition-colors" />
                <span>Get a Property Demo</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => onOpenDemoModal()}
              className="px-3 py-1.5 rounded-full bg-[#D4AF37] text-black text-xs font-semibold"
            >
              Get Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#161920] border border-white/10 text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0D10]/98 border-b border-white/10 px-4 pt-4 pb-6 mt-3 space-y-3 backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                  activeTab === link.id
                    ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30'
                    : 'bg-[#161920] text-gray-300 hover:text-white border border-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20"
            >
              <Sparkles className="w-4 h-4 fill-black" />
              <span>Get a Property Demo</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
