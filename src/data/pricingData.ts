export interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  recommendedFor: string;
  exampleDeliverables: string;
  pricePlaceholder: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
}

export interface ComparisonRow {
  feature: string;
  starter: string;
  pro: string;
  studio: string;
  custom: string;
}

export interface PricingFAQItem {
  id: string;
  question: string;
  answer: string;
}

export const MAIN_PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    name: 'Starter',
    recommendedFor: 'Individual Property / Smaller Content Needs',
    exampleDeliverables: '5 Videos',
    pricePlaceholder: '$499 / ref.',
    features: [
      'Up to 5 property video assets',
      'Property-focused visual presentation',
      'Social-friendly formats where applicable',
      'Professional editing / AI-assisted workflow',
      'Standard delivery',
      'Project consultation'
    ],
    ctaText: 'Request Starter Package'
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'MOST POPULAR',
    popular: true,
    recommendedFor: 'Agents & Active Property Marketing',
    exampleDeliverables: '10 Videos',
    pricePlaceholder: '$899 / ref.',
    features: [
      'Up to 10 video assets',
      'Multiple property content variations',
      'Social media formats (16:9 & 9:16)',
      'AI-assisted visual content where appropriate',
      'Property-specific creative direction',
      'Standard revisions',
      'Priority project handling where applicable'
    ],
    ctaText: 'Request Pro Package'
  },
  {
    id: 'studio',
    name: 'Studio',
    recommendedFor: 'High-Volume Property Marketing',
    exampleDeliverables: '15 Videos',
    pricePlaceholder: '$1,499 / ref.',
    features: [
      'Up to 15 video assets',
      'Multiple content formats',
      'Social media content suite',
      'AI-assisted property visuals',
      'Custom creative direction',
      'Multiple content variations',
      'Priority workflow where applicable'
    ],
    ctaText: 'Request Studio Package'
  }
];

export const COMPARISON_TABLE_DATA: ComparisonRow[] = [
  {
    feature: 'Video Content Assets',
    starter: 'Up to 5 Videos',
    pro: 'Up to 10 Videos',
    studio: 'Up to 15 Videos',
    custom: 'Custom Quantity'
  },
  {
    feature: 'AI-Assisted Visuals',
    starter: 'Standard',
    pro: 'Included',
    studio: 'Advanced Suite',
    custom: 'Custom Scope'
  },
  {
    feature: 'Social Formats (9:16 & 16:9)',
    starter: 'Standard',
    pro: 'Multi-Format',
    studio: 'Full Social Suite',
    custom: 'Tailored'
  },
  {
    feature: 'Property Images',
    starter: 'Available',
    pro: 'Included',
    studio: 'Premium Set',
    custom: 'Custom Count'
  },
  {
    feature: 'Virtual Staging',
    starter: 'Available',
    pro: 'Available',
    studio: 'Included',
    custom: 'Available'
  },
  {
    feature: '3D Visualization',
    starter: 'Available',
    pro: 'Available',
    studio: 'Available',
    custom: 'Available'
  },
  {
    feature: 'Revision Rounds',
    starter: 'Standard',
    pro: 'Standard',
    studio: 'Priority',
    custom: 'Tailored'
  },
  {
    feature: 'Multiple Properties',
    starter: 'Single Property',
    pro: 'Available',
    studio: 'Available',
    custom: 'Multi-Listing'
  },
  {
    feature: 'Custom Creative Direction',
    starter: 'Standard',
    pro: 'Included',
    studio: 'Priority',
    custom: 'Dedicated'
  },
  {
    feature: 'Priority Handling',
    starter: '—',
    pro: 'Priority',
    studio: 'Priority',
    custom: 'VIP Queue'
  }
];

export const PRICING_FAQS: PricingFAQItem[] = [
  {
    id: 'pfaq-1',
    question: 'Can I customize a package?',
    answer: 'Yes. Custom packages are available. We can combine walkthrough videos, AI visuals, virtual staging, 3D layouts, and aerial land flyovers based on your specific listing requirements.'
  },
  {
    id: 'pfaq-2',
    question: 'Can I order multiple properties?',
    answer: 'Yes. EstateMotion creates tailored multi-property and agent retainer packages for high-producing agents, brokerages, and property managers handling ongoing listing volume.'
  },
  {
    id: 'pfaq-3',
    question: 'Can I purchase directly online?',
    answer: 'No. The website is for viewing services, portfolio, and pricing references. To ensure complete alignment, final project scope, deliverables, and payment arrangements are confirmed directly with EstateMotion before production begins.'
  },
  {
    id: 'pfaq-4',
    question: 'Are prices fixed?',
    answer: 'Displayed prices represent starting or reference pricing. Final project pricing depends on your exact property scale, requested video deliverables, AI requirements, and turnaround speed.'
  },
  {
    id: 'pfaq-5',
    question: 'Do you offer ongoing content?',
    answer: 'Yes. Custom or recurring content arrangements can be discussed for active real estate agents, Airbnb property managers, and land brokerages needing steady monthly video content.'
  },
  {
    id: 'pfaq-6',
    question: 'How do I get started?',
    answer: 'Request a package demo or contact EstateMotion with your property details. We will review your listing and recommend the ideal content workflow.'
  }
];
