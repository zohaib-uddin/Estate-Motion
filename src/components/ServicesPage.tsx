import React, { useState } from 'react';
import { ServicesHero } from './ServicesHero';
import { ServicesCategoryNav } from './ServicesCategoryNav';
import { DetailedServicesList } from './DetailedServicesList';
import { ServiceComparisonTable } from './ServiceComparisonTable';
import { ServiceFinder } from './ServiceFinder';
import { ServiceDeliverables } from './ServiceDeliverables';
import { ServiceWorkflow } from './ServiceWorkflow';
import { ServiceUseCases } from './ServiceUseCases';
import { AudienceShowcases } from './AudienceShowcases';
import { ServicesFaq } from './ServicesFaq';
import { FinalCtaBanner } from './FinalCtaBanner';

interface ServicesPageProps {
  onOpenDemoModal: (preselectedService?: string) => void;
  onNavigateTab: (tabId: any) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenDemoModal,
  onNavigateTab,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('service-walkthroughs');

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const elem = document.getElementById(categoryId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0B0D10] text-white min-h-screen">
      
      {/* 1. Services Hero */}
      <ServicesHero
        onRequestDemo={() => onOpenDemoModal()}
        onViewPortfolio={() => onNavigateTab('portfolio')}
      />

      {/* 2. Sticky Category Bar */}
      <ServicesCategoryNav
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* 3. Detailed Services 01 through 08 */}
      <DetailedServicesList
        onRequestDemo={(serviceName) => onOpenDemoModal(serviceName)}
      />

      {/* 4. Comparison Matrix Table */}
      <ServiceComparisonTable
        onRequestDemo={(serviceName) => onOpenDemoModal(serviceName)}
      />

      {/* 5. Interactive "Which Service Do I Need?" Selector */}
      <ServiceFinder
        onRequestDemo={(serviceName) => onOpenDemoModal(serviceName)}
      />

      {/* 6. Deliverables Breakdown ("WHAT YOU CAN RECEIVE") */}
      <ServiceDeliverables />

      {/* 7. Workflow ("FROM PROPERTY TO PRESENTATION") */}
      <ServiceWorkflow
        onRequestDemo={() => onOpenDemoModal()}
      />

      {/* 8. Use Cases ("WHERE YOUR CONTENT CAN WORK") */}
      <ServiceUseCases />

      {/* 9. Target Audience Solutions (Agent, Airbnb, Land, Luxury) */}
      <AudienceShowcases
        onRequestDemo={(audienceName) => onOpenDemoModal(`Solution for ${audienceName}`)}
      />

      {/* 10. Dedicated Services FAQ */}
      <ServicesFaq
        onRequestDemo={() => onOpenDemoModal()}
      />

      {/* 11. Final High-Impact CTA Banner */}
      <FinalCtaBanner
        onOpenDemoModal={() => onOpenDemoModal()}
      />

    </div>
  );
};
