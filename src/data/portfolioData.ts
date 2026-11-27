import { LOCAL_ASSETS } from './assets';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryGroup: 'Homes' | 'Luxury' | 'Airbnb' | 'Land' | 'AI Visuals' | '3D' | 'Virtual Staging' | 'Social Reels';
  serviceUsed: string;
  status: 'DEMO PROJECT' | 'CONCEPT PROJECT' | 'CLIENT PROJECT';
  badgeType: 'AI-ASSISTED' | 'CONCEPT' | 'VIRTUAL STAGING' | '3D CONCEPT' | 'REEL' | 'DEMO PROJECT';
  thumbnail: string;
  videoUrl?: string;
  verticalVideoUrl?: string;
  sqft?: string;
  location?: string;
  shortDesc: string;
  approach: string;
  highlights: string[];
  exampleDeliverables: string[];
  formatOptions: {
    landscape?: string;
    vertical?: string;
    square?: string;
  };
  beforeAfterPair?: {
    beforeLabel: string;
    afterLabel: string;
    beforeImage: string;
    afterImage: string;
  };
  galleryImages: string[];
  tags: string[];
}

export interface DemoWorkflowItem {
  id: string;
  title: string;
  category: string;
  serviceName: string;
  format: string;
  description: string;
  originalInput: string;
  aiProcess: string;
  finalOutput: string;
  thumbnail: string;
  videoUrl?: string;
  potentialUseCases: string[];
}

export const PORTFOLIO_FEATURED_PROJECT: PortfolioProject = {
  id: 'featured-1',
  slug: 'modern-luxury-residence',
  title: 'Modern Luxury Residence',
  category: 'Cinematic Walkthrough',
  categoryGroup: 'Luxury',
  serviceUsed: 'Cinematic Property Feature Film',
  status: 'DEMO PROJECT',
  badgeType: 'DEMO PROJECT',
  thumbnail: LOCAL_ASSETS.luxuryVillaTwilight,
  sqft: '6,400 sq ft',
  location: 'Bellevue, WA',
  shortDesc: 'A cinematic presentation concept designed to showcase architectural lines, warm twilight illumination, and outdoor infinity pool living.',
  approach: 'Focuses on natural dusk balance, smooth spatial flow from interior living pavilions to outdoor terraces, and crisp color grading.',
  highlights: ['Open-plan living', 'Twilight window glow', 'Infinity pool terrace', 'Contemporary architecture'],
  exampleDeliverables: ['1x 4K Cinematic Walkthrough (16:9)', '2x Short Feature Clips', '5x High-Res Property Images', '1x 9:16 Vertical Reel'],
  formatOptions: {
    landscape: LOCAL_ASSETS.luxuryVillaTwilight,
    vertical: LOCAL_ASSETS.luxuryVillaTwilight,
    square: LOCAL_ASSETS.luxuryVillaTwilight,
  },
  galleryImages: [
    LOCAL_ASSETS.luxuryVillaTwilight,
    LOCAL_ASSETS.modernLivingStaged,
    LOCAL_ASSETS.coastalAirbnbPool,
  ],
  tags: ['Luxury', 'Walkthrough', '4K Video', 'Modern'],
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  PORTFOLIO_FEATURED_PROJECT,
  {
    id: 'proj-2',
    slug: 'desert-land-concept',
    title: 'Mountain Ridge Acreage',
    category: 'Land Tour Concept',
    categoryGroup: 'Land',
    serviceUsed: 'Land & Acreage Aerial Video',
    status: 'DEMO PROJECT',
    badgeType: 'CONCEPT',
    thumbnail: LOCAL_ASSETS.aerialRanchLand,
    sqft: '45 Acres',
    location: 'Aspen, CO',
    shortDesc: 'An aerial land presentation showcasing parcel scale, mountain ridge corridors, road access, and digital boundary overlays.',
    approach: 'High-altitude drone sweep combined with clear boundary graphics to give remote buyers instant clarity on acreage scale.',
    highlights: ['Digital boundary overlays', 'Terrain & elevation callouts', 'Mountain view corridors', 'Access road highlighting'],
    exampleDeliverables: ['1x Aerial Boundary Video', '3x High-Altitude Stills', '1x Topo Overlay Graphics Pack'],
    formatOptions: {
      landscape: LOCAL_ASSETS.aerialRanchLand,
      vertical: LOCAL_ASSETS.aerialRanchLand,
    },
    galleryImages: [LOCAL_ASSETS.aerialRanchLand, LOCAL_ASSETS.daylightVillaBefore],
    tags: ['Land', 'Acreage', 'Drone', 'Boundary Overlays'],
  },
  {
    id: 'proj-3',
    slug: 'coastal-vacation-home',
    title: 'Coastal Oceanfront Villa',
    category: 'Airbnb Media Kit',
    categoryGroup: 'Airbnb',
    serviceUsed: 'Airbnb & Short-Term Rental Media Kit',
    status: 'DEMO PROJECT',
    badgeType: 'DEMO PROJECT',
    thumbnail: LOCAL_ASSETS.coastalAirbnbPool,
    sqft: '3,800 sq ft',
    location: 'Malibu, CA',
    shortDesc: 'Short-term rental visual showcase engineered to highlight resort pool amenities, ocean sunsets, and outdoor dining.',
    approach: 'Emphasizes hospitality warmth, golden hour pool reflections, and quick-cut vertical reels for direct booking conversion.',
    highlights: ['Resort infinity pool', 'Oceanfront patio', 'Sunset string lighting', 'Guest amenity focus'],
    exampleDeliverables: ['1x Airbnb Feature Reel (9:16)', '1x 16:9 Overview Video', '10x Optimized Cover Imagery'],
    formatOptions: {
      landscape: LOCAL_ASSETS.coastalAirbnbPool,
      vertical: LOCAL_ASSETS.coastalAirbnbPool,
    },
    galleryImages: [LOCAL_ASSETS.coastalAirbnbPool, LOCAL_ASSETS.luxuryVillaTwilight],
    tags: ['Airbnb', 'Vacation Rental', 'Coastal', 'Pool'],
  },
  {
    id: 'proj-4',
    slug: 'virtual-staging-modern-room',
    title: 'Empty Modern Residence',
    category: 'Virtual Staging',
    categoryGroup: 'Virtual Staging',
    serviceUsed: 'AI Virtual Staging & Image Enhancement',
    status: 'DEMO PROJECT',
    badgeType: 'VIRTUAL STAGING',
    thumbnail: LOCAL_ASSETS.modernLivingStaged,
    sqft: '1,800 sq ft',
    location: 'Tribeca, NY',
    shortDesc: 'Generative AI spatial fill populating a vacant hardwood living space with sculptural furniture and warm architectural light.',
    approach: 'Maintains exact structural walls and window proportions while introducing natural oak and travertine textures.',
    highlights: ['Vacant room transformation', 'Warm minimalist aesthetic', 'Accurate floor shadows', 'Architectural fidelity'],
    exampleDeliverables: ['4x High-Res Virtually Staged Images', '1x Before/After Comparison Clip'],
    beforeAfterPair: {
      beforeLabel: 'Vacant Room Photo',
      afterLabel: 'EstateMotion Virtual Staging',
      beforeImage: LOCAL_ASSETS.vacantLivingBefore,
      afterImage: LOCAL_ASSETS.modernLivingStaged,
    },
    formatOptions: {
      landscape: LOCAL_ASSETS.modernLivingStaged,
    },
    galleryImages: [LOCAL_ASSETS.modernLivingStaged, LOCAL_ASSETS.vacantLivingBefore],
    tags: ['Virtual Staging', 'Interior', 'Condo', 'AI Fill'],
  },
  {
    id: 'proj-5',
    slug: 'contemporary-villa-ai',
    title: 'Day-to-Dusk Contemporary Villa',
    category: 'AI Property Images',
    categoryGroup: 'AI Visuals',
    serviceUsed: 'Virtual Twilight & Sky Enhancement',
    status: 'DEMO PROJECT',
    badgeType: 'AI-ASSISTED',
    thumbnail: LOCAL_ASSETS.luxuryVillaTwilight,
    sqft: '5,200 sq ft',
    location: 'Paradise Valley, AZ',
    shortDesc: 'Day-to-dusk virtual twilight conversion transforming an overcast daytime capture into a glowing golden hour hero image.',
    approach: 'Balances dusk sky color temperature, adds realistic warm interior illumination, and deepens pool reflections.',
    highlights: ['Day-to-Dusk conversion', 'Window glow illumination', 'Sky enhancement', 'HDR contrast balance'],
    exampleDeliverables: ['3x Hero Twilight Conversions', '1x Day vs Dusk Slider Card'],
    beforeAfterPair: {
      beforeLabel: 'Standard Daylight Photo',
      afterLabel: 'EstateMotion Twilight Render',
      beforeImage: LOCAL_ASSETS.daylightVillaBefore,
      afterImage: LOCAL_ASSETS.luxuryVillaTwilight,
    },
    formatOptions: {
      landscape: LOCAL_ASSETS.luxuryVillaTwilight,
    },
    galleryImages: [LOCAL_ASSETS.luxuryVillaTwilight, LOCAL_ASSETS.daylightVillaBefore],
    tags: ['AI Visuals', 'Twilight', 'Day to Dusk', 'Sky Replacement'],
  },
  {
    id: 'proj-6',
    slug: 'new-development-3d',
    title: 'Architectural 3D Layout Concept',
    category: '3D Visualization',
    categoryGroup: '3D',
    serviceUsed: '3D Property & Layout Visualization',
    status: 'CONCEPT PROJECT',
    badgeType: '3D CONCEPT',
    thumbnail: LOCAL_ASSETS.modernLivingStaged,
    sqft: 'Architectural Render',
    location: 'Austin, TX',
    shortDesc: '3D spatial floor plan and interior layout visualization communicating flow and scale before physical walkthroughs.',
    approach: 'Provides remote buyers with immediate comprehension of room proportions, sightlines, and window orientation.',
    highlights: ['3D spatial perspective', 'Dimensioned layout callouts', 'Material finish preview', 'Interactive tour ready'],
    exampleDeliverables: ['1x 3D Floorplan Model Render', '1x Isometric High-Res Layout Graphic'],
    formatOptions: {
      landscape: LOCAL_ASSETS.modernLivingStaged,
    },
    galleryImages: [LOCAL_ASSETS.modernLivingStaged, LOCAL_ASSETS.luxuryVillaTwilight],
    tags: ['3D', 'Architectural Render', 'Floorplan', 'Development'],
  },
];

export const DEMO_WORKFLOW_LIBRARY: DemoWorkflowItem[] = [
  {
    id: 'demo-wf-1',
    title: 'Home Walkthrough Demo',
    category: 'Residential Walkthrough',
    serviceName: 'AI Property Walkthrough Video',
    format: '16:9 4K Video + 9:16 Reel',
    description: 'Transforms standard property photography into a continuous 4K video walkthrough.',
    originalInput: 'Raw property photos & layout notes',
    aiProcess: 'Spatial motion synthesis, camera path generation & color grading',
    finalOutput: 'Fluid 4K video tour with ambient sound & agent lower-thirds',
    thumbnail: LOCAL_ASSETS.luxuryVillaTwilight,
    potentialUseCases: ['MLS Listing Embeds', 'Zillow Walkthrough', 'YouTube & Email Pitch'],
  },
  {
    id: 'demo-wf-2',
    title: 'Virtual Staging & Twilight Demo',
    category: 'Virtual Staging',
    serviceName: 'AI Virtual Staging & Sky Enhancement',
    format: 'High-Res Hero Images',
    description: 'Turns vacant rooms and overcast exteriors into furnished, dusk-illuminated visuals.',
    originalInput: 'Vacant room or overcast daylight photo',
    aiProcess: 'Generative interior furnishing, window glow & twilight sky synthesis',
    finalOutput: 'Editorial interior & glowing dusk hero photography',
    thumbnail: LOCAL_ASSETS.modernLivingStaged,
    potentialUseCases: ['MLS Cover Photo', 'Social Carousel', 'Listing Brochures'],
  },
  {
    id: 'demo-wf-3',
    title: 'Land Tour & Acreage Demo',
    category: 'Land & Ranch',
    serviceName: 'Land & Acreage Aerial Video Tours',
    format: '4K Aerial + Boundary Graphics',
    description: 'Enhances raw aerial views with digital boundary lines and elevation callouts.',
    originalInput: 'Raw drone clips or parcel boundaries',
    aiProcess: 'Vector boundary mapping, elevation callouts & stabilization',
    finalOutput: '4K aerial land flyover with clear parcel boundaries',
    thumbnail: LOCAL_ASSETS.aerialRanchLand,
    potentialUseCases: ['LandBroker MLS', 'Remote Buyer Pitches', 'Ranch Presentations'],
  },
];
