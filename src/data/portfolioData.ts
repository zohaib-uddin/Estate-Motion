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
  videoSourceType: 'cloudinary' | 'bunny' | 'local-import';
  sqft?: string;
  location?: string;
  propertyType?: string;
  shortDesc: string;
  fullDesc?: string;
  specifications?: string[];
  approach: string;
  highlights: string[];
  cardDeliverables?: string[];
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
  slug: 'magnolia-craftsman-residence',
  title: 'Magnolia Craftsman Residence',
  category: 'Cinematic Walkthrough',
  categoryGroup: 'Luxury',
  serviceUsed: 'Cinematic Property Walkthrough',
  status: 'OUR PROJECT',
  badgeType: 'OUR PROJECT',
  thumbnail: VIDEO_LINKS.portfolioProjects['featured-1'].coverImage,
  videoUrl: VIDEO_LINKS.portfolioProjects['featured-1'].landscapeUrl,
  verticalVideoUrl: VIDEO_LINKS.portfolioProjects['featured-1'].verticalUrl,
  videoSourceType: 'cloudinary',
  sqft: '3,080 sq ft',
  location: 'Seattle, WA',
  propertyType: 'Single Family Residence',
  shortDesc:
    "A smooth cinematic walkthrough showcasing a Craftsman home's warm interiors, updated kitchen, primary suite, and private rear deck in Seattle.",
  fullDesc:
    'Cinematic walkthrough of a 4-bed, 4-bath Craftsman residence in Magnolia, Seattle, flowing from the covered front porch through light-filled living spaces, kitchen and dining areas to the primary suite and rear deck.',
  specifications: [
    '4 Beds, 4 Baths',
    '3,080 sq ft Interior, 5,998 sq ft Lot',
    'Craftsman Style, Built in 1994',
    'Video: 1080p Full HD (16:9), 0:59',
  ],
  approach:
    'Filmed with smooth gimbal movement and clean split-screen detail cuts to highlight finishes, natural light, and room-to-room flow. Warm interior lighting and steady exterior framing present the home as bright, staged, and move-in ready.',
  highlights: [
    'Opening exterior title shot',
    'Living, kitchen & dining flow',
    'Split-screen architectural details',
    'Rear deck & outdoor living',
  ],
  cardDeliverables: [
    '1x Full HD Cinematic Walkthrough Video (16:9)',
    'Exterior, Living, Kitchen & Dining Tour',
    'Primary Suite & Bathroom Showcase',
    'Rear Deck & Outdoor Living Coverage',
  ],
  exampleDeliverables: [
    '1x 1080p Cinematic Walkthrough Video (16:9, 0:59)',
    'Opening Exterior Title Shot with Address Overlay',
    'Interior Walkthrough: Living Room, Kitchen, Dining Room',
    'Split-Screen Detail Shots: Kitchen, Staircase & Lighting',
    'Primary Bedroom & Spa Bathroom Tour',
    'Rear Deck & Front Exterior Closing Shots',
    'Background Music Track',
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
  tags: ['Walkthrough', 'Seattle', 'Craftsman', '1080p Video'],
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  PORTFOLIO_FEATURED_PROJECT,
  {
    id: 'proj-2',
    slug: 'woodridge-north-residence',
    title: 'Woodridge North Residence',
    category: 'Cinematic Walkthrough',
    categoryGroup: 'Homes',
    serviceUsed: 'Cinematic Property Walkthrough',
    status: 'OUR PROJECT',
    badgeType: 'OUR PROJECT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-2'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-2'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-2'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '2,609 sq ft',
    location: 'Bothell, WA',
    propertyType: 'Single Family Residence',
    shortDesc:
      'A light-filled cinematic walkthrough of a three-level Bothell home with hardwood floors, an updated kitchen, flexible loft space, and a private fenced patio.',
    fullDesc:
      'Cinematic walkthrough of a 3-bed, 3-bath three-level home in Woodridge North, Bothell, moving from the covered front porch through formal living and dining spaces, an updated kitchen and family room, to the primary suite and private backyard patio.',
    specifications: [
      '3 Beds, 3 Baths',
      '2,609 sq ft Interior, 3,345 sq ft Lot',
      'Three Levels, Built in 2007',
      'Video: 1080p Full HD (16:9), 1:40',
    ],
    approach:
      "Smooth room-to-room camera movement with bright, natural-light framing to show flexible living space, hardwood floors, and indoor-outdoor flow. Clean exterior opening and closing shots anchor the tour to the home's street presence and private outdoor areas.",
    highlights: [
      'Three-level spatial tour',
      'Granite kitchen & stainless details',
      'Upper-level loft & primary suite',
      'Private fenced backyard patio',
    ],
    cardDeliverables: [
      '1x Full HD Cinematic Walkthrough Video (16:9)',
      'Exterior, Living, Dining & Kitchen Tour',
      'Primary Suite & Loft Showcase',
      'Private Patio & Outdoor Coverage',
    ],
    exampleDeliverables: [
      '1x 1080p Cinematic Walkthrough Video (16:9, 1:40)',
      'Opening Exterior Title Shot with Address Overlay',
      'Interior Walkthrough: Living Room, Dining Room, Kitchen, Family Room',
      'Kitchen Island, Granite Counters & Stainless Appliance Details',
      'Upper-Level Loft & Primary Suite Tour',
      'Private Fenced Patio & Front Exterior Closing Shots',
      'Background Music Track',
    ],
    formatOptions: {
      landscape: LOCAL_ASSETS.aerialRanchLand,
      vertical: LOCAL_ASSETS.aerialRanchLand,
    },
    galleryImages: [LOCAL_ASSETS.aerialRanchLand, LOCAL_ASSETS.daylightVillaBefore],
    tags: ['Walkthrough', 'Bothell', 'Three Levels', '1080p Video'],
  },
  {
    id: 'proj-3',
    slug: 'shoreline-wooded-rambler',
    title: 'Shoreline Wooded Rambler',
    category: 'Cinematic Walkthrough',
    categoryGroup: 'Homes',
    serviceUsed: 'Cinematic Property Walkthrough',
    status: 'OUR PROJECT',
    badgeType: 'OUR PROJECT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-3'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-3'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-3'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '1,400 sq ft',
    location: 'Shoreline, WA',
    propertyType: 'Single Family Residence',
    shortDesc:
      'A calm cinematic walkthrough of a single-level Shoreline rambler surrounded by mature trees, featuring a skylit living room, garden-view kitchen, and private wooded yard.',
    fullDesc:
      'Cinematic walkthrough of a 3-bed, 2-bath single-level home in Shoreline, flowing from a tree-lined driveway into a vaulted, skylit living room with fireplace, a garden-facing kitchen, and quiet bedrooms opening to a private wooded backyard.',
    specifications: [
      '3 Beds, 2 Baths',
      '1,400 sq ft Interior, 9,774 sq ft Lot',
      'Single Level, Built in 1973',
      'Video: 1080p Full HD (16:9), 0:58',
    ],
    approach:
      "Gentle, steady camera movement with natural light emphasized through skylights and large garden-facing windows. Interior detail cuts and slow exterior framing highlight privacy, mature trees, and the home's quiet single-level flow.",
    highlights: [
      'Vaulted skylit living room',
      'Garden-facing kitchen close-ups',
      'Single-level bedroom flow',
      'Private wooded rear yard',
    ],
    cardDeliverables: [
      '1x Full HD Cinematic Walkthrough Video (16:9)',
      'Exterior, Living & Kitchen Tour',
      'Bedroom & Home Office Showcase',
      'Wooded Rear Yard Coverage',
    ],
    exampleDeliverables: [
      '1x 1080p Cinematic Walkthrough Video (16:9, 0:58)',
      'Opening Exterior Title Shot with Address Overlay',
      'Interior Walkthrough: Living Room, Kitchen, Bedrooms',
      'Skylight, Vaulted Ceiling & Fireplace Detail Shots',
      'Kitchen Counter & Garden View Close-Ups',
      'Rear Yard & Rear Exterior Closing Shots',
      'Background Music Track',
    ],
    formatOptions: {
      landscape: LOCAL_ASSETS.coastalAirbnbPool,
      vertical: LOCAL_ASSETS.coastalAirbnbPool,
    },
    galleryImages: [LOCAL_ASSETS.coastalAirbnbPool, LOCAL_ASSETS.luxuryVillaTwilight],
    tags: ['Walkthrough', 'Shoreline', 'Single Level', 'Wooded Lot'],
  },
  {
    id: 'proj-4',
    slug: 'lake-stevens-tri-level-home',
    title: 'Lake Stevens Tri-Level Home',
    category: 'Cinematic Walkthrough',
    categoryGroup: 'Homes',
    serviceUsed: 'Cinematic Property Walkthrough',
    status: 'OUR PROJECT',
    badgeType: 'OUR PROJECT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-4'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-4'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-4'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: '1,829 sq ft',
    location: 'Lake Stevens, WA',
    propertyType: 'Single Family Residence',
    shortDesc:
      'A full-length cinematic walkthrough of a classic Lake Stevens tri-level with light-filled living spaces, a granite kitchen, flexible lower level, and mature green surroundings.',
    fullDesc:
      'Full cinematic walkthrough of a 3-bed, 3-bath tri-level home in Lake Stevens, touring bright living and dining areas, a granite-counter kitchen with breakfast bar, comfortable bedrooms, a lower-level flex space, and everyday utility areas.',
    specifications: [
      '3 Beds, 3 Baths',
      '1,829 sq ft Interior, 7,405 sq ft Lot',
      'Tri-Level Layout, Built in 1990',
      'Video: 1080p Full HD (16:9), 2:12',
    ],
    approach:
      'Extended, smooth walkthrough pacing that covers every level in sequence, so viewers understand the tri-level layout without cuts that hide transitions. Bright interior framing and detailed kitchen and utility coverage present the home as practical, complete, and move-in ready.',
    highlights: [
      'Extended full-level walkthrough',
      'Granite & mosaic kitchen details',
      'Lower-level flex space',
      'Garage & green surroundings',
    ],
    cardDeliverables: [
      '1x Full HD Cinematic Walkthrough Video (16:9)',
      'Full Interior Tour Across All Levels',
      'Kitchen, Bedrooms & Laundry Showcase',
      'Exterior & Garage Coverage',
    ],
    exampleDeliverables: [
      '1x 1080p Cinematic Walkthrough Video (16:9, 2:12)',
      'Opening Exterior Title Shot with Address Overlay',
      'Complete Interior Walkthrough: Living, Dining, Kitchen',
      'Granite Counter, Mosaic Backsplash & Appliance Details',
      'Bedrooms, Bathrooms & Lower-Level Flex Space Tour',
      'Laundry Room & Utility Area Coverage',
      'Front Exterior, Garage & Closing Shots',
      'Background Music Track',
    ],
    formatOptions: {
      landscape: LOCAL_ASSETS.modernLivingStaged,
    },
    galleryImages: [LOCAL_ASSETS.modernLivingStaged, LOCAL_ASSETS.vacantLivingBefore],
    tags: ['Walkthrough', 'Lake Stevens', 'Tri-Level', '1080p Video'],
  },
  {
    id: 'proj-5',
    slug: 'modern-interior-color-grading',
    title: 'Modern Interior Color Grading',
    category: 'Color Grading',
    categoryGroup: 'AI Visuals',
    serviceUsed: 'Professional Color Grading & Enhancement',
    status: 'OUR PROJECT',
    badgeType: 'AI-ASSISTED',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-5'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-5'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-5'].verticalUrl,
    videoSourceType: 'cloudinary',
    sqft: 'Before / After Demo',
    location: 'King County, WA',
    propertyType: 'Modern Interior (Demo Space)',
    shortDesc:
      'A before-and-after color grading demo transforming flat, washed-out interior footage into warm, rich, cinematic tones with deeper wood, contrast, and natural light.',
    fullDesc:
      'Before-and-after color grading demonstration on a modern open-plan interior, showing how flat, desaturated footage is graded into warm, vibrant, cinematic color with richer wood tones, cleaner whites, and balanced natural light.',
    specifications: [
      'Before / After Comparison in One Continuous Shot',
      'Video: 1080p Full HD (16:9), 0:12',
      'Location: County-Level Only (Dummy)',
      'No Exact Address, No Sq Ft for This Demo',
    ],
    approach:
      'The same interior shot is shown first in flat, low-contrast color and then in a finished warm grade, so the transformation is visible without changing camera movement. Grading lifts warmth in wood and flooring, restores contrast and depth, and keeps whites and daylight clean and natural.',
    highlights: [
      'Before / after continuous pass',
      'Warm wood & floor tone lift',
      'Contrast & white-balance polish',
      'Clean on-screen labels',
    ],
    cardDeliverables: [
      '1x Before / After Color Grading Demo (16:9)',
      'Flat Log Footage to Cinematic Grade',
      'Warm Tone, Contrast & Skin-Tone Balance',
      'Interior Light & Wood-Tone Enhancement',
    ],
    exampleDeliverables: [
      '1x 1080p Before / After Color Grading Demo (16:9, 0:12)',
      '"Before" Flat / Log Color Pass',
      '"After" Warm Cinematic Color Grade',
      'Contrast, Saturation & White-Balance Correction',
      'Wood, Floor & Interior Tone Enhancement',
      'Clean On-Screen Before / After Labels',
    ],
    formatOptions: {
      landscape: LOCAL_ASSETS.luxuryVillaTwilight,
    },
    galleryImages: [LOCAL_ASSETS.luxuryVillaTwilight, LOCAL_ASSETS.daylightVillaBefore],
    tags: ['Color Grading', 'Before & After', 'Interior', 'Enhancement'],
  },
  {
    id: 'proj-6',
    slug: 'upper-preston-riverfront-residence',
    title: 'Upper Preston Riverfront Residence',
    category: 'Cinematic Walkthrough & Drone Tour',
    categoryGroup: 'Luxury',
    serviceUsed: 'Cinematic Property Walkthrough',
    status: 'OUR PROJECT',
    badgeType: 'OUR PROJECT',
    thumbnail: VIDEO_LINKS.portfolioProjects['proj-6'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioProjects['proj-6'].landscapeUrl,
    verticalVideoUrl: VIDEO_LINKS.portfolioProjects['proj-6'].verticalUrl,
    videoSourceType: 'bunny',
    sqft: '3,890 sq ft',
    location: 'Issaquah, WA',
    propertyType: 'Single Family Residence',
    shortDesc:
      "A film-style AI walkthrough with drone aerials showcasing a custom Issaquah riverfront retreat with vaulted living spaces, a chef's kitchen, and 2.7 acres of private Pacific Northwest setting.",
    fullDesc:
      "Film-style AI walkthrough with drone aerials of a 4-bed, 3-bath custom residence in Upper Preston, Issaquah, flowing from aerial views of the 2.7-acre riverfront setting through vaulted living spaces, a chef's kitchen and dining areas, to the primary suite, finished lower level, and outdoor deck and patio.",
    specifications: [
      '4 Beds, 3 Baths',
      '3,890 sq ft Interior, 2.7 Acres Lot',
      '1 Story with Finished Daylight Basement, Built in 2008',
      'Video: Duration and resolution to be confirmed from the final video file',
    ],
    approach:
      'AI-generated cinematic camera movement combined with sweeping drone aerials for a complete film-type property presentation. Aerial opening shots establish the 2.7-acre riverfront setting, followed by smooth interior walkthrough scenes highlighting vaulted ceilings, natural light, and indoor-outdoor flow to the deck and patio.',
    highlights: [
      'Aerial drone riverfront sweep',
      'Vaulted ceilings & skylights',
      "Chef's kitchen & formal dining flow",
      '2.7 acres deck & patio coverage',
    ],
    cardDeliverables: [
      '1x AI Cinematic Walkthrough Video (16:9)',
      'Aerial Drone Exterior & Lot Tour',
      'Interior Living, Kitchen & Dining Tour',
      'Riverfront Deck & Outdoor Coverage',
    ],
    exampleDeliverables: [
      '1x AI Cinematic Walkthrough Video (16:9)',
      'Aerial Drone Shots: Exterior, Lot & Riverfront Setting',
      'Interior Walkthrough: Living Room, Kitchen, Dining Room',
      'Primary Suite & Bathroom Tour',
      'Finished Lower Level & Entertaining Spaces',
      'Deck, Patio & Mountain / River View Shots',
      'Background Music Track',
    ],
    formatOptions: {
      landscape: LOCAL_ASSETS.modernLivingStaged,
    },
    galleryImages: [LOCAL_ASSETS.modernLivingStaged, LOCAL_ASSETS.luxuryVillaTwilight],
    tags: ['Walkthrough', 'Drone Tour', 'Issaquah', 'Riverfront'],
  },
];

export const DEMO_WORKFLOW_LIBRARY: DemoWorkflowItem[] = [
  {
    id: 'demo-wf-1',
    title: 'Residential Walkthrough Production',
    category: 'RESIDENTIAL WALKTHROUGH',
    serviceName: 'Residential Walkthrough Production',
    format: '16:9 1080p HD Video',
    description:
      'Transforms raw exterior and interior property photos into a smooth walkthrough tour with soundtrack and title overlay.',
    originalInput: 'Raw exterior & interior property photos',
    aiProcess: 'Camera path generation, spatial motion & color grading',
    finalOutput: 'Smooth walkthrough tour with soundtrack & title overlay',
    thumbnail: VIDEO_LINKS.portfolioWorkflows['demo-wf-1'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioWorkflows['demo-wf-1'].landscapeUrl,
    potentialUseCases: ['MLS Listing Embeds', 'Zillow Walkthrough', 'YouTube & Email Pitch'],
  },
  {
    id: 'demo-wf-2',
    title: 'Professional Color Grading Production',
    category: 'COLOR GRADING',
    serviceName: 'Professional Color Grading Production',
    format: '16:9 1080p HD Video',
    description:
      'Transforms flat, desaturated raw interior footage into a rich cinematic grade with before / after preview.',
    originalInput: 'Flat, desaturated raw interior footage',
    aiProcess: 'Warm tone mapping, contrast & white-balance correction',
    finalOutput: 'Rich cinematic grade with before / after preview',
    thumbnail: VIDEO_LINKS.portfolioWorkflows['demo-wf-2'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioWorkflows['demo-wf-2'].landscapeUrl,
    potentialUseCases: ['Color Restoration', 'Interior Lighting Polish', 'Listing Presentations'],
  },
  {
    id: 'demo-wf-3',
    title: 'Split-Screen Detail Showcase Production',
    category: 'SPLIT-SCREEN EDITING',
    serviceName: 'Split-Screen Detail Showcase Production',
    format: '16:9 1080p HD Video',
    description:
      'Synchronizes multiple interior detail clips and room views into a dual-view detail video highlighting finishes and layout.',
    originalInput: 'Multiple interior detail clips & room views',
    aiProcess: 'Synchronized split-screen layout, pacing & color matching',
    finalOutput: 'Dual-view detail video highlighting finishes & layout',
    thumbnail: VIDEO_LINKS.portfolioWorkflows['demo-wf-3'].coverImage,
    videoUrl: VIDEO_LINKS.portfolioWorkflows['demo-wf-3'].landscapeUrl,
    potentialUseCases: ['Feature Callouts', 'Kitchen & Bath Highlights', 'Social Video Cuts'],
  },
];
