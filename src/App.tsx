import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { DemoShowcase } from './components/DemoShowcase';
import { ServicesSection } from './components/ServicesSection';
import { PropertyTypesSection } from './components/PropertyTypesSection';
import { HowItWorks } from './components/HowItWorks';
import { TargetAudience } from './components/TargetAudience';
import { AiHumanCreative } from './components/AiHumanCreative';
import { SocialMediaReels } from './components/SocialMediaReels';
import { PricingSection } from './components/PricingSection';
import { WhyUsSection } from './components/WhyUsSection';
import { TestimonialSection } from './components/TestimonialSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaBanner } from './components/FinalCtaBanner';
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
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { SEOHead } from './components/SEOHead';
import { NavTab, DemoProject } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [subSlug, setSubSlug] = useState<string | undefined>(undefined);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hash-based client-side routing sync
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
          const match = PORTFOLIO_PROJECTS.find(p => p.slug === secondary);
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

  const handleTabChange = (tab: NavTab, secondarySlug?: string, pkg?: string, service?: string) => {
    if (pkg) setPreselectedPackage(pkg);
    if (service) setPreselectedService(service);

    setActiveTab(tab);
    setSubSlug(secondarySlug);

    // Update Hash for URL deep linking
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

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#D4AF37]/30 selection:text-[#FFF8E7] antialiased relative overflow-x-hidden">
      
      {/* Global Default SEO Meta */}
      {activeTab === 'home' && (
        <SEOHead
          title="EstateMotion | Real Estate Visual Media & AI Property Marketing"
          description="EstateMotion provides cinematic property walkthroughs, AI real estate videos, 3D visualization, land tours, and virtual staging for realtors, hosts, and property sellers."
          canonicalUrl="https://estatemotion.com/"
        />
      )}

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab === 'service-detail' ? 'services' : activeTab === 'project-detail' ? 'portfolio' : activeTab}
        setActiveTab={(tab) => handleTabChange(tab)}
        onOpenDemoModal={handleOpenDemoModal}
      />

      {/* Main Content Area */}
      <main id="main-content">
        {activeTab === 'services' ? (
          /* Dedicated Services Overview Page */
          <ServicesPage
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
            onNavigateTab={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : activeTab === 'service-detail' && subSlug ? (
          /* Sub-route for Individual Services (/services/[service-slug]) */
          <ServiceDetailPage
            slug={subSlug}
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'portfolio' ? (
          /* Dedicated Portfolio Page */
          <PortfolioPage
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
            onNavigateTab={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : activeTab === 'project-detail' && subSlug ? (
          /* Sub-route for Individual Portfolio Projects (/portfolio/[project-slug]) */
          <ProjectDetailPage
            slug={subSlug}
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'demos' ? (
          /* Dedicated Demo Reel Showcase Page */
          <div className="pt-20">
            <SEOHead
              title="Interactive Property Demos & Video Showcase | EstateMotion"
              description="Watch 4K AI property walkthroughs, aerial land flyovers, and virtual staging samples in our interactive demo gallery."
              canonicalUrl="https://estatemotion.com/demos"
            />
            <DemoShowcase onSelectProjectForDemo={handleSelectProjectForDemo} />
          </div>
        ) : activeTab === 'pricing' ? (
          /* Dedicated Pricing Page */
          <PricingPage
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'about' ? (
          /* Dedicated About Page */
          <AboutPage
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
          />
        ) : activeTab === 'contact' ? (
          /* Dedicated Contact & Inquiry Page */
          <ContactPage
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
            preselectedPackage={preselectedPackage}
            preselectedService={preselectedService}
          />
        ) : activeTab === 'privacy' ? (
          /* Dedicated Privacy Policy Page */
          <PrivacyPolicyPage
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : activeTab === 'terms' ? (
          /* Dedicated Terms of Service Page */
          <TermsPage
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : activeTab === 'demo-landing' ? (
          /* Dedicated Cold Outreach Landing Page */
          <DemoLandingPage
            onNavigate={(tab, slug, pkg, service) => handleTabChange(tab, slug, pkg, service)}
            onOpenDemoModal={(service) => handleOpenDemoModal(service)}
            onShowToast={showToast}
          />
        ) : activeTab === 'not-found' ? (
          /* Custom 404 Page */
          <NotFoundPage
            onNavigate={(tab, slug) => handleTabChange(tab, slug)}
          />
        ) : (
          /* Main Homepage Flow */
          <>
            {/* Hero Section */}
            <Hero
              onOpenDemoModal={() => handleOpenDemoModal()}
              onExploreWork={() => {
                handleTabChange('portfolio');
              }}
            />

            {/* Intro Section - Why EstateMotion & Core Value */}
            <IntroSection
              onRequestDemo={() => handleOpenDemoModal()}
              onExploreServices={() => handleTabChange('services')}
            />

            {/* Visual Transformation Before/After Comparison */}
            <BeforeAfterSlider />

            {/* Interactive Demo Showcase ("See What EstateMotion Can Do") */}
            <DemoShowcase
              onSelectProjectForDemo={handleSelectProjectForDemo}
            />

            {/* Selected Work Portfolio Section */}
            <SelectedWorkSection
              onViewFullPortfolio={() => handleTabChange('portfolio')}
              onSelectProject={(projectSlug) => handleTabChange('project-detail', projectSlug)}
            />

            {/* Agency Services Overview */}
            <ServicesSection
              onSelectService={(serviceTitle) => handleOpenDemoModal(serviceTitle)}
            />

            {/* Tailored Solutions per Property Type */}
            <PropertyTypesSection
              onRequestDemoWithContext={(propertyType) => handleOpenDemoModal(propertyType)}
            />

            {/* Streamlined 4-Step Workflow */}
            <HowItWorks
              onRequestDemo={() => handleOpenDemoModal()}
            />

            {/* Tailored Audience Personas */}
            <TargetAudience
              onOpenDemoModal={(role) => handleOpenDemoModal(role)}
            />

            {/* AI Powered + Human Creative Direction */}
            <AiHumanCreative
              onRequestDemo={() => handleOpenDemoModal()}
            />

            {/* Short-Form Vertical Social Reels (9:16) */}
            <SocialMediaReels
              onRequestDemo={() => handleOpenDemoModal()}
            />

            {/* Transparent Pricing & Custom Packages */}
            <PricingSection
              onSelectPlanForDemo={(planName) => handleOpenDemoModal(planName)}
            />

            {/* Proven Benefits - Why Choose EstateMotion */}
            <WhyUsSection
              onRequestDemo={() => handleOpenDemoModal()}
            />

            {/* Verified Feedback & Satisfaction Guarantee */}
            <TestimonialSection
              onRequestDemo={() => handleOpenDemoModal()}
            />

            {/* About EstateMotion & Philosophy */}
            <AboutSection />

            {/* FAQ Accordion */}
            <FaqSection />

            {/* Pre-Footer High-Impact CTA Banner */}
            <FinalCtaBanner
              onRequestDemo={() => handleOpenDemoModal()}
              onContactClick={() => {
                handleTabChange('contact');
              }}
            />

            {/* Direct Contact & Inquiry Form */}
            <ContactSection />
          </>
        )}
      </main>

      {/* Agency Footer */}
      <Footer
        onNavigate={(tab, slug) => handleTabChange(tab, slug)}
        onOpenDemoModal={(service) => handleOpenDemoModal(service)}
      />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />

      {/* Mobile Sticky CTA Bar */}
      <MobileStickyCTA
        onOpenDemoModal={() => handleOpenDemoModal()}
      />

      {/* Global Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Interactive Demo Request & Estimate Builder Modal */}
      <PackageEstimatorModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialService={preselectedService}
      />

    </div>
  );
}
