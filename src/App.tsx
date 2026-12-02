import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BackgroundTourBackdrop } from './components/BackgroundTourBackdrop';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { DemoShowcase } from './components/DemoShowcase';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorks } from './components/HowItWorks';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { TestimonialSection } from './components/TestimonialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PackageEstimatorModal } from './components/PackageEstimatorModal';
import { ServicesPage } from './components/ServicesPage';
import { ServiceDetailPage, SERVICE_DETAILS_MAP } from './components/ServiceDetailPage';
import { PortfolioPage } from './components/PortfolioPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { PORTFOLIO_PROJECTS } from './data/portfolioData';
import { PricingPage } from './components/PricingPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsPage } from './components/TermsPage';
import { DemoLandingPage } from './components/DemoLandingPage';
import { NotFoundPage } from './components/NotFoundPage';
import { Toast } from './components/Toast';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { SEOHead } from './components/SEOHead';
import { NavTab, DemoProject } from './types';
import { warmAndCacheVideoAssets } from './utils/videoCache';

function resolvePathToRoute(pathname: string): { tab: NavTab; slug?: string } {
  const clean = pathname.replace(/^\/+|\/+$/g, '').trim();
  if (!clean || clean === 'home') {
    return { tab: 'home' };
  }

  const parts = clean.split('/');
  const primary = parts[0];
  const secondary = parts[1];

  if (primary === 'services') {
    if (secondary) {
      return SERVICE_DETAILS_MAP[secondary]
        ? { tab: 'service-detail', slug: secondary }
        : { tab: 'not-found' };
    }
    return { tab: 'services' };
  }

  if (primary === 'portfolio') {
    if (secondary) {
      const match = PORTFOLIO_PROJECTS.find((p) => p.slug === secondary);
      return match ? { tab: 'project-detail', slug: secondary } : { tab: 'not-found' };
    }
    return { tab: 'portfolio' };
  }

  if (primary === 'demos') return { tab: 'demos' };
  if (primary === 'pricing') return { tab: 'pricing' };
  if (primary === 'about') return { tab: 'about' };
  if (primary === 'contact') return { tab: 'contact' };
  if (primary === 'privacy' || primary === 'privacy-policy') return { tab: 'privacy' };
  if (primary === 'terms') return { tab: 'terms' };
  if (primary === 'demo-landing') return { tab: 'demo-landing' };

  return { tab: 'not-found' };
}

function buildPathForRoute(tab: NavTab, secondarySlug?: string): string {
  if (tab === 'home') return '/';
  if (tab === 'service-detail' && secondarySlug) return `/services/${secondarySlug}`;
  if (tab === 'project-detail' && secondarySlug) return `/portfolio/${secondarySlug}`;
  if (tab === 'privacy') return '/privacy-policy';
  if (secondarySlug) return `/${tab}/${secondarySlug}`;
  return `/${tab}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    if (window.location.hash.startsWith('#/')) {
      const legacyPath = window.location.hash.replace(/^#/, '');
      return resolvePathToRoute(legacyPath).tab;
    }
    return resolvePathToRoute(window.location.pathname).tab;
  });

  const [subSlug, setSubSlug] = useState<string | undefined>(() => {
    if (window.location.hash.startsWith('#/')) {
      const legacyPath = window.location.hash.replace(/^#/, '');
      return resolvePathToRoute(legacyPath).slug;
    }
    return resolvePathToRoute(window.location.pathname).slug;
  });

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    // Normalize any legacy hash URL into a clean SEO path URL
    if (window.location.hash.startsWith('#/')) {
      const cleanLegacyPath = window.location.hash.replace(/^#/, '') || '/';
      window.history.replaceState({}, '', cleanLegacyPath);
    }

    const handlePopState = () => {
      const resolved = resolvePathToRoute(window.location.pathname);
      setActiveTab(resolved.tab);
      setSubSlug(resolved.slug);
    };

    warmAndCacheVideoAssets();

    const handleGlobalMediaProtection = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'VIDEO' || target.tagName === 'IMG' || target.closest('.protected-media'))) {
        e.preventDefault();
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('contextmenu', handleGlobalMediaProtection);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('contextmenu', handleGlobalMediaProtection);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleOpenDemoModal = (service?: string) => {
    setPreselectedService(service);
    setDemoModalOpen(true);
  };

  const handleSelectProjectForDemo = (project: DemoProject) => {
    setPreselectedService(project.serviceUsed);
    setDemoModalOpen(true);
  };

  const handleTabChange = (
    tab: NavTab,
    secondarySlug?: string,
    pkg?: string,
    service?: string
  ) => {
    if (pkg) setPreselectedPackage(pkg);
    if (service) setPreselectedService(service);

    setActiveTab(tab);
    setSubSlug(secondarySlug);

    const nextPath = buildPathForRoute(tab, secondarySlug);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#D4AF37]/30 selection:text-[#FFF8E7] antialiased relative overflow-x-clip">
      {activeTab === 'home' && (
        <SEOHead
          title="EstateMotion | Real Estate Media & AI Property Marketing"
          description="EstateMotion creates 4K property walkthroughs starting at $200 per property, plus AI property videos, 3D floor plans, aerial land tours, and virtual staging."
          canonicalUrl="https://estatemotion.com/"
        />
      )}

      {/* Continuous Ambient Luxury Walkthrough Backdrop while scrolling */}
      <BackgroundTourBackdrop isHome={activeTab === 'home'} />

      <Navbar
        activeTab={
          activeTab === 'service-detail'
            ? 'services'
            : activeTab === 'project-detail'
            ? 'portfolio'
            : activeTab
        }
        setActiveTab={(tab) => handleTabChange(tab)}
        onOpenDemoModal={handleOpenDemoModal}
      />

      <main id="main-content" className="relative z-10">
        {activeTab === 'services' ? (
          <ServicesPage
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
            onNavigateTab={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : activeTab === 'service-detail' && subSlug ? (
          <ServiceDetailPage
            slug={subSlug}
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'portfolio' ? (
          <PortfolioPage
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
            onNavigateTab={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : activeTab === 'project-detail' && subSlug ? (
          <ProjectDetailPage
            slug={subSlug}
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'demos' ? (
          <div className="pt-20">
            <SEOHead
              title="Interactive Property Demos & Video Showcase | EstateMotion"
              description="Watch 4K AI property walkthroughs, aerial land flyovers, and virtual staging samples in our expandable demo gallery."
              canonicalUrl="https://estatemotion.com/demos"
            />
            <DemoShowcase onSelectProjectForDemo={handleSelectProjectForDemo} />
          </div>
        ) : activeTab === 'pricing' ? (
          <PricingPage
            onNavigate={(tab) => handleTabChange(tab)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'about' ? (
          <AboutPage
            onNavigate={(tab) => handleTabChange(tab)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'contact' ? (
          <ContactPage
            onNavigate={(tab) => handleTabChange(tab)}
            preselectedPackage={preselectedPackage}
            preselectedService={preselectedService}
          />
        ) : activeTab === 'privacy' ? (
          <PrivacyPolicyPage onNavigate={(tab) => handleTabChange(tab)} />
        ) : activeTab === 'terms' ? (
          <TermsPage onNavigate={(tab) => handleTabChange(tab)} />
        ) : activeTab === 'demo-landing' ? (
          <DemoLandingPage
            onNavigate={(tab, slug, pkg, service) => handleTabChange(tab, slug, pkg, service)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
            onShowToast={showToast}
          />
        ) : activeTab === 'not-found' ? (
          <NotFoundPage onNavigate={(tab) => handleTabChange(tab)} />
        ) : (
          /* High-Impact Homepage Flow (8 sections with continuous tour backdrop) */
          <>
            <Hero
              onOpenDemoModal={() => handleOpenDemoModal()}
              onExploreWork={() => handleTabChange('portfolio')}
            />
            <BeforeAfterSlider />
            <DemoShowcase onSelectProjectForDemo={handleSelectProjectForDemo} />
            <ServicesSection
              onSelectService={(serviceTitle) => handleOpenDemoModal(serviceTitle)}
            />
            <HowItWorks onRequestDemo={() => handleOpenDemoModal()} />
            <PricingSection
              onSelectPlanForDemo={(planName) => handleOpenDemoModal(planName)}
            />
            <TestimonialSection onRequestDemo={() => handleOpenDemoModal()} />
            <FaqSection />
            <ContactSection />
          </>
        )}
      </main>

      <div className="relative z-10">
        <Footer
          onNavigate={(tab, slug) => handleTabChange(tab, slug)}
          onOpenDemoModal={(service) => handleOpenDemoModal(service)}
        />
      </div>

      <MobileStickyCTA onOpenDemoModal={() => handleOpenDemoModal()} />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <PackageEstimatorModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialService={preselectedService}
      />
    </div>
  );
}
