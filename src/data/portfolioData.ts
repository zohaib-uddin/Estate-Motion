import { LOCAL_ASSETS } from './assets';
import { VIDEO_LINKS } from './videoConfig';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryGroup:
    | 'Homes'
    | 'Luxury'
    | 'Airbnb'
    | 'Land'
    | 'AI Visuals'
    | '3D'
    | 'Virtual Staging'
    | 'Social Reels';
  serviceUsed: string;
  status: 'OUR PROJECT';
  badgeType: 'AI-ASSISTED' | 'VIRTUAL STAGING' | '3D CONCEPT' | 'REEL' | 'OUR PROJECT';
  thumbnail: string;
  videoUrl?: string;
  verticalVideoUrl?: string;
  videoSourceType: 'cloudinary' | 'local-import';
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
  status: 'OUR PROJECT',
  badgeType: 'OUR PROJECT',
  thumbnail: VIDEO_LINKS.portfolioProjects['featured-1'].coverImage,
  videoUrl: VIDEO_LINKS.portfolioProjects['featured-1'].landscapeUrl,
  verticalVideoUrl: VIDEO_LINKS.portfolioProjects['featured-1'].verticalUrl,
  videoSourceType: 'cloudinary',
  sqft: '6,400 sq ft',
  location: 'Bellevue, WA',
  shortDesc:
    'A full-motion 4K presentation crafted to showcase architectural lines, warm twilight illumination, and outdoor infinity pool living.',
  approach:
    'Focuses on natural dusk balance, smooth spatial flow from interior living pavilions to outdoor terraces, licensed acoustic scoring, and crisp color grading.',
  highlights: [
    'Open-plan living transitions',
    'Twilight window glow',
    'Infinity pool terrace sweep',
    'Contemporary architecture',
  ],
  exampleDeliverables: [
    '1x 4K Cinematic Walkthrough (16:9)',
    '1x 9:16 Vertical Social Reel',
    '2x Short Feature Highlight Clips',
    'Licensed Cinematic Sound & Music Score',
    'Custom Agent Lower-Thirds & Intro/Outro',
    'Branded & Unbranded MLS Exports',
    'Mobile, Tablet & Desktop Optimized Streams',
  ],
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
    category: 'Aerial Land Tour',
    categoryGroup: 'Land',
    serviceUsed: 'Land & Acreage Aerial Video',
    status: 'OUR PROJECT',
    badgeType: 'OUR PROJECT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-2'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-2'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-2'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '45 Acres',
    location: 'Aspen, CO',
    shortDesc:
      'An aerial land video presentation showcasing parcel scale, mountain ridge corridors, road access, and animated digital boundary overlays.',
    approach:
      'High-altitude drone sweep combined with clean vector boundary graphics and ambient audio to give remote buyers instant clarity on acreage scale.',
    highlights: [
      'Digital boundary overlays',
      'Terrain & elevation callouts',
      'Mountain view corridors',
      'Access road highlighting',
    ],
    exampleDeliverables: [
      '1x 4K Aerial Boundary Video (16:9)',
      '1x 9:16 Vertical Land Reel',
      'Animated Lot Line & Elevation Overlays',
      'Licensed Atmospheric Soundtrack',
      'Road & Utility Access Callout Graphics',
      'MLS & LandBroker Ready Files',
    ],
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
    status: 'OUR PROJECT',
    badgeType: 'OUR PROJECT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-3'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-3'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-3'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '3,800 sq ft',
    location: 'Malibu, CA',
    shortDesc:
      'Short-term rental video showcase engineered to highlight resort pool amenities, ocean sunsets, and outdoor dining.',
    approach:
      'Emphasizes hospitality warmth, golden hour pool reflections, beat-synced audio cuts, and quick-cut vertical reels for direct booking conversion.',
    highlights: [
      'Resort infinity pool sweep',
      'Oceanfront patio reveal',
      'Sunset string lighting',
      'Guest amenity focus',
    ],
    exampleDeliverables: [
      '1x 4K Overview Walkthrough Video (16:9)',
      '2x Airbnb Feature Reels (9:16)',
      'Licensed Upbeat Resort Soundtrack',
      'Animated Amenity Callout Titles',
      'Color-Graded Twilight & Pool Clips',
      'Cross-Device Web & Social Exports',
    ],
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
    category: 'Virtual Staging Video',
    categoryGroup: 'Virtual Staging',
    serviceUsed: 'AI Virtual Staging & Motion Tour',
    status: 'OUR PROJECT',
    badgeType: 'VIRTUAL STAGING',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-4'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-4'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-4'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '1,800 sq ft',
    location: 'Tribeca, NY',
    shortDesc:
      'Generative AI spatial staging brought to life with smooth interior camera motion, sculptural furniture, and warm architectural lighting.',
    approach:
      'Maintains exact structural walls and window proportions while introducing natural oak and travertine textures inside a fluid video walkthrough.',
    highlights: [
      'Vacant room motion staging',
      'Warm minimalist aesthetic',
      'Accurate floor shadows',
      'Architectural fidelity',
    ],
    exampleDeliverables: [
      '1x Virtually Staged Walkthrough Video (16:9)',
      '1x 9:16 Before-to-Staged Transition Reel',
      'Licensed Ambient Piano Soundtrack',
      '4x High-Res Staged Room Keyframes',
      'Smooth Steadicam Panning Animations',
      'Branded & Unbranded MLS Versions',
    ],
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
    category: 'Twilight Video Production',
    categoryGroup: 'AI Visuals',
    serviceUsed: 'Virtual Twilight & Motion Enhancement',
    status: 'OUR PROJECT',
    badgeType: 'AI-ASSISTED',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-5'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-5'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-5'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '5,200 sq ft',
    location: 'Paradise Valley, AZ',
    shortDesc:
      'Day-to-dusk twilight motion conversion transforming an overcast daytime capture into a glowing golden-hour 4K property film.',
    approach:
      'Balances dusk sky color temperature, adds realistic warm interior window illumination, deepens pool reflections, and scores with cinematic audio.',
    highlights: [
      'Day-to-Dusk video conversion',
      'Window glow illumination',
      'Dynamic sky grading',
      'HDR contrast balance',
    ],
    exampleDeliverables: [
      '1x 4K Golden-Hour Property Video (16:9)',
      '1x 9:16 Vertical Twilight Teaser',
      'Licensed Orchestral Audio Track',
      'Animated Property Spec Lower Thirds',
      'Day-to-Dusk Transition Reveal Clip',
      'Multi-Device Streaming Master Files',
    ],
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
    category: '3D Visualization Video',
    categoryGroup: '3D',
    serviceUsed: '3D Property & Layout Visualization',
    status: 'OUR PROJECT',
    badgeType: '3D CONCEPT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-6'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-6'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-6'].verticalUrl,
    videoSourceType: 'local-import',
    sqft: 'Architectural Render',
    location: 'Austin, TX',
    shortDesc:
      '3D spatial floor plan and interior layout flythrough communicating room flow and scale before physical walkthroughs.',
    approach:
      'Provides remote buyers with immediate comprehension of room proportions, sightlines, and window orientation via high-bitrate local 4K video.',
    highlights: [
      '3D spatial perspective flythrough',
      'Dimensioned layout callouts',
      'Material finish preview',
      'Interactive tour ready',
    ],
    exampleDeliverables: [
      '1x Full 4K 3D Architectural Flythrough (16:9)',
      '1x 9:16 Vertical Spatial Tour Reel',
      '1x Isometric 3D Floorplan Animation',
      'Licensed Spatial Sound Design',
      'Dimension & Room Flow Callout Graphics',
      'High-Bitrate Master + Web Optimized Exports',
      'Full Commercial & MLS Usage Rights',
    ],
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
    title: 'Residential 4K Walkthrough Production',
    category: 'Residential Walkthrough',
    serviceName: 'AI Property Walkthrough Video',
    format: '16:9 4K Video + 9:16 Reel',
    description:
      'Transforms standard property photography into a continuous 4K cinematic walkthrough with licensed sound.',
    originalInput: 'Raw property photos & layout notes',
    aiProcess: 'Spatial motion synthesis, camera path generation & color grading',
    finalOutput: 'Fluid 4K video tour with ambient soundtrack & agent branding',
    thumbnail: VIDEO_LINKS.portfolioWorkflows['demo-wf-1'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioWorkflows['demo-wf-1'].landscapeUrl,
    potentialUseCases: ['MLS Listing Embeds', 'Zillow Walkthrough', 'YouTube & Email Pitch'],
  },
  {
    id: 'demo-wf-2',
    title: 'Architectural Twilight & Staging Motion',
    category: 'Virtual Staging & Dusk',
    serviceName: 'AI Virtual Staging & Sky Enhancement',
    format: '4K Motion + Hero Visuals',
    description:
      'Turns vacant rooms and overcast exteriors into warmly furnished, dusk-illuminated motion sequences.',
    originalInput: 'Vacant room or overcast daylight photo',
    aiProcess: 'Generative interior furnishing, window glow & twilight sky synthesis',
    finalOutput: 'Editorial motion showcase & glowing dusk presentation',
    thumbnail: VIDEO_LINKS.portfolioWorkflows['demo-wf-2'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioWorkflows['demo-wf-2'].landscapeUrl,
    potentialUseCases: ['MLS Feature Video', 'Social Carousel', 'Listing Presentations'],
  },
  {
    id: 'demo-wf-3',
    title: 'Aerial Acreage & Boundary Production',
    category: 'Land & Ranch',
    serviceName: 'Land & Acreage Aerial Video Tours',
    format: '4K Aerial + Boundary Graphics',
    description:
      'Enhances raw aerial captures with animated digital boundary lines and elevation callouts.',
    originalInput: 'Raw drone clips or parcel boundaries',
    aiProcess: 'Vector boundary mapping, elevation callouts & stabilization',
    finalOutput: '4K aerial land flyover with clear parcel boundaries',
    thumbnail: VIDEO_LINKS.portfolioWorkflows['demo-wf-3'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioWorkflows['demo-wf-3'].landscapeUrl,
    potentialUseCases: ['LandBroker MLS', 'Remote Buyer Pitches', 'Ranch Presentations'],
  },
];
