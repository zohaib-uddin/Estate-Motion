import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { DemoShowcase } from './components/DemoShowcase';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorks } from './components/HowItWorks';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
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
import { ScrollToTop } from './components/ScrollToTop';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { SEOHead } from './components/SEOHead';
import { NavTab, DemoProject } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [subSlug, setSubSlug] = useState<string | undefined>(undefined);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').trim();
      if (!hash || hash === 'home') {
        setActiveTab('home');
        setSubSlug(undefined);
        return;
      }

      const parts = hash.split('/');
      const primary = parts[0];
      const secondary = parts[1];

      if (primary === 'services') {
        if (secondary) {
          if (SERVICE_DETAILS_MAP[secondary]) {
            setActiveTab('service-detail');
            setSubSlug(secondary);
          } else {
            setActiveTab('not-found');
          }
        } else {
          setActiveTab('services');
          setSubSlug(undefined);
        }
      } else if (primary === 'portfolio') {
        if (secondary) {
          const match = PORTFOLIO_PROJECTS.find((p) => p.slug === secondary);
          if (match) {
            setActiveTab('project-detail');
            setSubSlug(secondary);
          } else {
            setActiveTab('not-found');
          }
        } else {
          setActiveTab('portfolio');
          setSubSlug(undefined);
        }
      } else if (primary === 'demos') {
        setActiveTab('demos');
        setSubSlug(undefined);
      } else if (primary === 'pricing') {
        setActiveTab('pricing');
        setSubSlug(undefined);
      } else if (primary === 'about') {
        setActiveTab('about');
        setSubSlug(undefined);
      } else if (primary === 'contact') {
        setActiveTab('contact');
        setSubSlug(undefined);
      } else if (primary === 'privacy' || primary === 'privacy-policy') {
        setActiveTab('privacy');
        setSubSlug(undefined);
      } else if (primary === 'terms') {
        setActiveTab('terms');
        setSubSlug(undefined);
      } else if (primary === 'demo-landing') {
        setActiveTab('demo-landing');
        setSubSlug(undefined);
      } else {
        setActiveTab('not-found');
        setSubSlug(undefined);
      }
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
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

    if (tab === 'home') {
      window.location.hash = '';
    } else if (tab === 'service-detail' && secondarySlug) {
      window.location.hash = `#/services/${secondarySlug}`;
    } else if (tab === 'project-detail' && secondarySlug) {
      window.location.hash = `#/portfolio/${secondarySlug}`;
    } else if (tab === 'privacy') {
      window.location.hash = '#/privacy-policy';
    } else if (secondarySlug) {
      window.location.hash = `#/${tab}/${secondarySlug}`;
    } else {
      window.location.hash = `#/${tab}`;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#D4AF37]/30 selection:text-[#FFF8E7] antialiased relative overflow-x-clip">
      {activeTab === 'home' && (
        <SEOHead
          title="EstateMotion | Real Estate Visual Media & AI Property Marketing"
          description="EstateMotion creates 4K property walkthroughs starting at $200 per property, plus AI property videos, 3D floor plans, aerial land tours, and virtual staging."
          canonicalUrl="https://estatemotion.com/"
        />
      )}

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

      <main id="main-content">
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
          /* Concise, High-Impact Homepage Flow (8 sections) */
          <>
            {/* 1. Scroll-Pinned 3D Architectural Estate & Drone Hero */}
            <Hero
              onOpenDemoModal={() => handleOpenDemoModal()}
              onExploreWork={() => handleTabChange('portfolio')}
            />

            {/* 2. Interactive Virtual Staging & Day-to-Dusk Transformation */}
            <BeforeAfterSlider />

            {/* 3. Interactive Expandable Video Demo Showcase */}
            <DemoShowcase onSelectProjectForDemo={handleSelectProjectForDemo} />

            {/* 4. Core Real Estate Media & AI Services */}
            <ServicesSection
              onSelectService={(serviceTitle) => handleOpenDemoModal(serviceTitle)}
            />

            {/* 5. 4-Step Production Workflow & Proof Metrics */}
            <HowItWorks onRequestDemo={() => handleOpenDemoModal()} />

            {/* 6. Transparent Per-Property Pricing ($200 Base) */}
            <PricingSection
              onSelectPlanForDemo={(planName) => handleOpenDemoModal(planName)}
            />

            {/* 7. FAQ Accordion */}
            <FaqSection />

            {/* 8. Direct Inquiry Form */}
            <ContactSection />
          </>
        )}
      </main>

      <Footer
        onNavigate={(tab, slug) => handleTabChange(tab, slug)}
        onOpenDemoModal={(service) => handleOpenDemoModal(service)}
      />

      <ScrollToTop />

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
