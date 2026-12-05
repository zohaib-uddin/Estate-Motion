export type NavTab = 'home' | 'services' | 'portfolio' | 'demos' | 'pricing' | 'about' | 'contact' | 'privacy' | 'terms' | 'demo-landing' | 'service-detail' | 'project-detail' | 'not-found';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  deliverables: string[];
  idealFor: string;
  turnaround: string;
  image: string;
  badge?: string;
}

export interface DemoProject {
  id: string;
  title: string;
  location: string;
  propertyType: 'Luxury Home' | 'Airbnb / Short-Term' | 'Land & Acreage' | 'Condo / Apartment' | 'Condo' | 'Commercial';
  serviceUsed: string;
  thumbnail: string;
  videoUrl?: string;
  isBeforeAfter?: boolean;
  beforeImage?: string;
  afterImage?: string;
  sqft?: string;
  highlights: string[];
  isDemoBadge: boolean; // Always true per instructions ("Demo Project")
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  statsNotice: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  turnaround: string;
  popular?: boolean;
  features: string[];
  notIncluded?: string[];
  ctaText: string;
}

export interface TargetPersona {
  id: string;
  title: string;
  role: string;
  challenge: string;
  solution: string;
  benefits: string[];
  image: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Services' | 'AI Technology' | 'Process & Delivery' | 'Pricing';
}

export interface PropertyTypeItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  recommendedDeliverables: string[];
  iconName: string;
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  actionText: string;
  iconName: string;
}

export interface WhyChooseBenefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlightStat?: string;
}

export interface SocialReelItem {
  id: string;
  title: string;
  duration: string;
  format: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  badge: string;
}

export interface DemoRequestState {
  name: string;
  email: string;
  phone: string;
  role: string;
  propertyType: string;
  propertyAddress: string;
  listingUrl: string;
  sqft: string;
  selectedServices: string[];
  timeline: string;
  notes: string;
}
