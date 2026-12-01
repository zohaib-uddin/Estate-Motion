import React from 'react';
import { ServicesHero } from './ServicesHero';
import { ServicesSection } from './ServicesSection';
import { ServiceComparisonTable } from './ServiceComparisonTable';
import { ServiceFinder } from './ServiceFinder';
import { ServicesFaq } from './ServicesFaq';
import { SEOHead } from './SEOHead';
import { NavTab } from '../types';

interface ServicesPageProps {
  onOpenDemoModal: (preselectedService?: string) => void;
  onNavigateTab: (tabId: NavTab, subSlug?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenDemoModal,
  onNavigateTab,
}) => {
  return (
    <div className="bg-[#0B0D10]/78 text-white min-h-screen">
      <SEOHead
        title="Real Estate Video, Virtual Staging & 3D Services | EstateMotion"
        description="Explore EstateMotion real estate media services: 4K walkthrough videos from $200/property, virtual staging, 3D floor plans, aerial land tours, and social reels."
        canonicalUrl="https://estatemotion.com/services"
      />

      {/* 1. Services Hero */}
      <ServicesHero
        onRequestDemo={() => onOpenDemoModal()}
        onViewPortfolio={() => onNavigateTab('portfolio')}
      />

      {/* 2. Core Services Grid */}
      <ServicesSection
        onSelectService={(serviceName) => onOpenDemoModal(serviceName)}
      />

      {/* 3. Comparison Matrix Table */}
      <ServiceComparisonTable
        onRequestDemo={(serviceName) => onOpenDemoModal(serviceName)}
      />

      {/* 4. Interactive Service Finder */}
      <ServiceFinder
        onRequestDemo={(serviceName) => onOpenDemoModal(serviceName)}
      />

      {/* 5. Dedicated Services FAQ */}
      <ServicesFaq
        onRequestDemo={() => onOpenDemoModal()}
      />
    </div>
  );
};
