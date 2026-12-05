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
  walkthrough: string;
  cinematic: string;
  estate: string;
  custom: string;
}

export interface PricingFAQItem {
  id: string;
  question: string;
  answer: string;
}

export const MAIN_PACKAGES: PackageItem[] = [
  {
    id: 'walkthrough',
    name: 'Walkthrough',
    recommendedFor: 'Single Listing · Standard Property Walkthrough',
    exampleDeliverables: '1 Video + 1 Reel',
    pricePlaceholder: '$200 / property',
    features: [
      '1x 60s 4K Property Walkthrough Video (16:9)',
      '1x Vertical Social Reel (9:16) for Instagram/TikTok',
      'Sky replacement & color grading polish',
      'Licensed cinematic background soundtrack',
      'Branded & unbranded MLS delivery (12–15h)',
    ],
    ctaText: 'Book Walkthrough ($200)',
  },
  {
    id: 'cinematic-pro',
    name: 'Cinematic Pro',
    badge: 'Most Popular',
    popular: true,
    recommendedFor: 'Active Realtors · Luxury Homes & Airbnb Hosts',
    exampleDeliverables: '2m Film + 5 Staged',
    pricePlaceholder: '$350 / property',
    features: [
      '1x 2-Min 4K Cinematic Property Film (16:9)',
      '2x Vertical Social Media Reels (9:16)',
      'Up to 5x AI Virtually Staged / Enhanced Images',
      '1x Day-to-Dusk Twilight Exterior Conversion',
      '3D Isometric Floor Plan Render',
      '12–15h priority delivery + 2 revision rounds',
    ],
    ctaText: 'Book Cinematic Pro ($350)',
  },
  {
    id: 'estate-suite',
    name: 'Full Estate',
    recommendedFor: 'Estates, Ranches, Multi-Acreage & Developments',
    exampleDeliverables: 'Full Media Suite',
    pricePlaceholder: '$550 / property',
    features: [
      '1x Full Feature 4K Property Film (2–3 mins)',
      '4x Tailored Vertical Reels (Instagram/TikTok/Shorts)',
      'Up to 10x AI Virtually Staged Rooms',
      'Aerial Land Boundary & Topo Overlay Video',
      'Full Day-to-Dusk Twilight Image Set',
      'Custom Voiceover & Dedicated Producer',
    ],
    ctaText: 'Book Full Estate ($550)',
  },
];

export const COMPARISON_TABLE_DATA: ComparisonRow[] = [
  {
    feature: 'Price per Property',
    walkthrough: '$200',
    cinematic: '$350',
    estate: '$550',
    custom: 'Custom Quote',
  },
  {
    feature: '4K Walkthrough / Film',
    walkthrough: '60s Walkthrough',
    cinematic: '2-Min Cinematic Film',
    estate: '2–3 Min Feature Film',
    custom: 'Tailored Length',
  },
  {
    feature: 'Vertical Social Reels (9:16)',
    walkthrough: '1 Reel',
    cinematic: '2 Reels',
    estate: '4 Reels',
    custom: 'Multi-Channel',
  },
  {
    feature: 'AI Virtual Staging & Dusk',
    walkthrough: 'Color & Sky Polish',
    cinematic: '5 Staged + 1 Twilight',
    estate: '10 Staged + Full Dusk',
    custom: 'Unlimited Scope',
  },
  {
    feature: '3D Floorplan / Land Overlay',
    walkthrough: 'Add-on',
    cinematic: '3D Floorplan Included',
    estate: '3D + Aerial Boundary',
    custom: 'Included',
  },
  {
    feature: 'Turnaround Time',
    walkthrough: '12–15 Hours',
    cinematic: '12–15 Hours',
    estate: '12–15 Hours',
    custom: 'Express Available',
  },
];

export const PRICING_FAQS: PricingFAQItem[] = [
  {
    id: 'pfaq-1',
    question: 'Is pricing charged per property or as a monthly subscription?',
    answer: 'All packages are billed transparently per property—starting at $200 per property for our Walkthrough package—with zero recurring monthly subscriptions.',
  },
  {
    id: 'pfaq-2',
    question: 'Can I customize deliverables or combine multiple properties?',
    answer: 'Yes. You can book individual properties or request a multi-listing custom quote for brokerages, developers, and Airbnb property portfolios.',
  },
  {
    id: 'pfaq-3',
    question: 'Do I pay directly online on this website?',
    answer: 'No online checkout happens here. Submit your property details, receive your tailored visual demo or scope confirmation, and confirm production before billing.',
  },
  {
    id: 'pfaq-4',
    question: 'What is included in the $200 Property Walkthrough package?',
    answer: 'You receive a 60-second 4K widescreen walkthrough (16:9), a 9:16 vertical reel for social media, sky/color polish, licensed music, and both branded and unbranded MLS versions within 12 to 15 hours.',
  },
];
