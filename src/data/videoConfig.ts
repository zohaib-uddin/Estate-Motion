import { LOCAL_ASSETS } from './assets';
import { LAST_PORTFOLIO_VIDEO_IMPORT } from '../assets/videos/portfolioLastProjectVideo';

export interface VideoSourceEntry {
  id: string;
  title: string;
  landscapeUrl: string;
  verticalUrl?: string;
  coverImage: string;
  sourceType: 'cloudinary' | 'local-import';
}

/**
 * Central Cloudinary Video Links Registry.
 * Paste your Cloudinary secure MP4 URLs (e.g. https://res.cloudinary.com/<cloud>/video/upload/f_auto,q_auto/...)
 * All Homepage & Portfolio videos load via link from here for fast page loads,
 * EXCEPT `proj-6` (the last card on the Portfolio page), which uses the local VS Code import.
 */
export const VIDEO_LINKS = {
  homepageComparison: {
    id: 'homepage-comparison',
    title: 'Raw Footage vs. EstateMotion Finish',
    landscapeUrl: '',
    verticalUrl: '',
    coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
    sourceType: 'cloudinary' as const,
  },
  homeDemos: {
    'demo-1': {
      id: 'demo-1',
      title: 'Bellevue Glass Residence',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
      sourceType: 'cloudinary' as const,
    },
    'demo-2': {
      id: 'demo-2',
      title: 'Tribeca Staged Residence',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.modernLivingStaged,
      sourceType: 'cloudinary' as const,
    },
    'demo-3': {
      id: 'demo-3',
      title: 'Malibu Coastal Oceanfront Villa',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.coastalAirbnbPool,
      sourceType: 'cloudinary' as const,
    },
    'demo-4': {
      id: 'demo-4',
      title: 'Aspen Ridge Ranch & Acreage',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.aerialRanchLand,
      sourceType: 'cloudinary' as const,
    },
  },
  portfolioFeatured: {
    id: 'featured-1',
    title: 'Modern Luxury Residence',
    landscapeUrl: '',
    verticalUrl: '',
    coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
    sourceType: 'cloudinary' as const,
  },
  portfolioProjects: {
    'featured-1': {
      id: 'featured-1',
      title: 'Modern Luxury Residence',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
      sourceType: 'cloudinary' as const,
    },
    'proj-2': {
      id: 'proj-2',
      title: 'Mountain Ridge Acreage',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.aerialRanchLand,
      sourceType: 'cloudinary' as const,
    },
    'proj-3': {
      id: 'proj-3',
      title: 'Coastal Oceanfront Villa',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.coastalAirbnbPool,
      sourceType: 'cloudinary' as const,
    },
    'proj-4': {
      id: 'proj-4',
      title: 'Empty Modern Residence',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.modernLivingStaged,
      sourceType: 'cloudinary' as const,
    },
    'proj-5': {
      id: 'proj-5',
      title: 'Day-to-Dusk Contemporary Villa',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
      sourceType: 'cloudinary' as const,
    },
    'proj-6': {
      id: 'proj-6',
      title: 'Architectural 3D Layout Concept',
      landscapeUrl: LAST_PORTFOLIO_VIDEO_IMPORT,
      verticalUrl: LAST_PORTFOLIO_VIDEO_IMPORT,
      coverImage: LOCAL_ASSETS.modernLivingStaged,
      sourceType: 'local-import' as const,
    },
  },
  portfolioWorkflows: {
    'demo-wf-1': {
      id: 'demo-wf-1',
      title: 'Residential 4K Walkthrough Production',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
      sourceType: 'cloudinary' as const,
    },
    'demo-wf-2': {
      id: 'demo-wf-2',
      title: 'Architectural Twilight & Staging Motion',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.modernLivingStaged,
      sourceType: 'cloudinary' as const,
    },
    'demo-wf-3': {
      id: 'demo-wf-3',
      title: 'Aerial Acreage & Boundary Production',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.aerialRanchLand,
      sourceType: 'cloudinary' as const,
    },
  },
  socialReels: {
    'reel-1': {
      id: 'reel-1',
      title: '15-Sec High-Impact Listing Reel',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.luxuryVillaTwilight,
      sourceType: 'cloudinary' as const,
    },
    'reel-2': {
      id: 'reel-2',
      title: '30-Sec Guided Property Tour',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.modernLivingStaged,
      sourceType: 'cloudinary' as const,
    },
    'reel-3': {
      id: 'reel-3',
      title: 'Amenity & Pool Showcase',
      landscapeUrl: '',
      verticalUrl: '',
      coverImage: LOCAL_ASSETS.coastalAirbnbPool,
      sourceType: 'cloudinary' as const,
    },
  },
};

/**
 * Optimizes a Cloudinary video URL for instant streaming (`f_auto,q_auto`)
 * while leaving non-Cloudinary URLs or local imports untouched.
 */
export function optimizeCloudinaryVideoUrl(url: string): string {
  if (!url) return '';
  if (url.includes('res.cloudinary.com') && url.includes('/video/upload/') && !url.includes('f_auto')) {
    return url.replace('/video/upload/', '/video/upload/f_auto,q_auto/');
  }
  return url;
}
