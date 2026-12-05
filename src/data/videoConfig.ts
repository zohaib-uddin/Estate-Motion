import { LOCAL_ASSETS } from './assets';
import {
  LAST_PORTFOLIO_VIDEO_IMPORT,
  LAST_PORTFOLIO_COVER_IMPORT,
} from '../assets/videos/portfolioLastProjectVideo';

export interface VideoSourceEntry {
  id: string;
  title: string;
  landscapeUrl: string;
  verticalUrl?: string;
  coverImage: string;
  sourceType: 'cloudinary' | 'local-import';
}

const CLOUDINARY_VIDEOS = {
  seattle3241:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243952/3241_32nd_avenue_west__seattle__wa_1080p.mp4',
  seattle7044:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796244043/7044_50th_ave_ne__seattle__wa__usa_1080p.mp4',
  renton16604:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796244038/16604_se_167th_st__renton__wa_98058__usa_1080p.mp4',
  lakeStevens1817:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796244012/1817_91st_drive_southeast__lake_stevens__wa_unbranded_1080p.mp4',
  bothell24007:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243969/24007_42nd_ave_se__bothell__wa_98021_1080p.mp4',
  seattle121Lakeside:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243951/121_lakeside_ave__seattle__wa_1080p.mp4',
  shoreline16310:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243948/16310_fremont_place_north__shoreline__wa__usa_1080p.mp4',
  kirkland10273:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243936/10273_ne_129th_ln__kirkland__wa__usa_1080p.mp4',
  splitScreens:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243925/split_screens_1080p.mp4',
  colorGrading:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243925/color_grading_1080p.mp4',
  reelAgentSocial:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243938/agent_social_media_video_540p.mp4',
  reelSeattle2775:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243933/2775_59th_ave_sw__seattle__wa-socmed_540p.mp4',
  reelSeattle3241Agent:
    'https://res.cloudinary.com/dco4buptm/video/upload/v1796243920/3241_32nd_avenue_west_-_agent_540p.mp4',
};

/**
 * Preserves Cloudinary's direct immutable byte-range MP4 URL so seeking, duration,
 * and long-term browser caching (`accept-ranges: bytes`, `max-age=2592000`) work cleanly.
 */
export function optimizeCloudinaryVideoUrl(url: string): string {
  return (url || '').trim();
}

/**
 * Automatically extracts the original cover frame from any Cloudinary video URL,
 * falling back to the local poster image when a link has not been added yet.
 */
export function getCloudinaryPosterUrl(videoUrl: string, fallbackCover: string): string {
  const clean = (videoUrl || '').trim();
  if (!clean || !clean.includes('res.cloudinary.com') || !clean.includes('/video/upload/')) {
    return fallbackCover;
  }

  return clean
    .replace('/video/upload/', '/video/upload/so_1,f_jpg,q_auto/')
    .replace(/\.(mp4|mov|webm|m4v)(\?.*)?$/i, '.jpg');
}

/**
 * Central Cloudinary Video Links Registry.
 * All Homepage & Portfolio videos load via Cloudinary link,
 * EXCEPT `proj-6` (the last card on the Portfolio page), which uses the local VS Code import.
 */
export const VIDEO_LINKS = {
  homepageComparison: {
    id: 'homepage-comparison',
    title: 'Raw Listing vs. EstateMotion 4K Video',
    landscapeUrl: CLOUDINARY_VIDEOS.splitScreens,
    verticalUrl: CLOUDINARY_VIDEOS.splitScreens,
    coverImage: getCloudinaryPosterUrl(
      CLOUDINARY_VIDEOS.splitScreens,
      LOCAL_ASSETS.luxuryVillaTwilight
    ),
    sourceType: 'cloudinary' as const,
  },
  homeDemos: {
    'demo-1': {
      id: 'demo-1',
      title: 'Magnolia Craftsman Residence',
      landscapeUrl: CLOUDINARY_VIDEOS.seattle3241,
      verticalUrl: CLOUDINARY_VIDEOS.seattle3241,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.seattle3241,
        LOCAL_ASSETS.luxuryVillaTwilight
      ),
      sourceType: 'cloudinary' as const,
    },
    'demo-2': {
      id: 'demo-2',
      title: 'View Ridge Cape Cod Residence',
      landscapeUrl: CLOUDINARY_VIDEOS.seattle7044,
      verticalUrl: CLOUDINARY_VIDEOS.seattle7044,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.seattle7044,
        LOCAL_ASSETS.modernLivingStaged
      ),
      sourceType: 'cloudinary' as const,
    },
    'demo-3': {
      id: 'demo-3',
      title: 'Lakeside Terrace Condo',
      landscapeUrl: CLOUDINARY_VIDEOS.seattle121Lakeside,
      verticalUrl: CLOUDINARY_VIDEOS.seattle121Lakeside,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.seattle121Lakeside,
        LOCAL_ASSETS.coastalAirbnbPool
      ),
      sourceType: 'cloudinary' as const,
    },
    'demo-4': {
      id: 'demo-4',
      title: 'Fairwood View Residence',
      landscapeUrl: CLOUDINARY_VIDEOS.renton16604,
      verticalUrl: CLOUDINARY_VIDEOS.renton16604,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.renton16604,
        LOCAL_ASSETS.aerialRanchLand
      ),
      sourceType: 'cloudinary' as const,
    },
  },
  portfolioFeatured: {
    id: 'featured-1',
    title: 'Magnolia Craftsman Residence',
    landscapeUrl: CLOUDINARY_VIDEOS.seattle3241,
    verticalUrl: CLOUDINARY_VIDEOS.seattle3241,
    coverImage: getCloudinaryPosterUrl(
      CLOUDINARY_VIDEOS.seattle3241,
      LOCAL_ASSETS.luxuryVillaTwilight
    ),
    sourceType: 'cloudinary' as const,
  },
  portfolioProjects: {
    'featured-1': {
      id: 'featured-1',
      title: 'Magnolia Craftsman Residence',
      landscapeUrl: CLOUDINARY_VIDEOS.seattle3241,
      verticalUrl: CLOUDINARY_VIDEOS.seattle3241,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.seattle3241,
        LOCAL_ASSETS.luxuryVillaTwilight
      ),
      sourceType: 'cloudinary' as const,
    },
    'proj-2': {
      id: 'proj-2',
      title: 'Woodridge North Residence',
      landscapeUrl: CLOUDINARY_VIDEOS.bothell24007,
      verticalUrl: CLOUDINARY_VIDEOS.bothell24007,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.bothell24007,
        LOCAL_ASSETS.aerialRanchLand
      ),
      sourceType: 'cloudinary' as const,
    },
    'proj-3': {
      id: 'proj-3',
      title: 'Shoreline Wooded Rambler',
      landscapeUrl: CLOUDINARY_VIDEOS.shoreline16310,
      verticalUrl: CLOUDINARY_VIDEOS.shoreline16310,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.shoreline16310,
        LOCAL_ASSETS.coastalAirbnbPool
      ),
      sourceType: 'cloudinary' as const,
    },
    'proj-4': {
      id: 'proj-4',
      title: 'Lake Stevens Tri-Level Home',
      landscapeUrl: CLOUDINARY_VIDEOS.lakeStevens1817,
      verticalUrl: CLOUDINARY_VIDEOS.lakeStevens1817,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.lakeStevens1817,
        LOCAL_ASSETS.modernLivingStaged
      ),
      sourceType: 'cloudinary' as const,
    },
    'proj-5': {
      id: 'proj-5',
      title: 'Modern Interior Color Grading',
      landscapeUrl: CLOUDINARY_VIDEOS.colorGrading,
      verticalUrl: CLOUDINARY_VIDEOS.colorGrading,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.colorGrading,
        LOCAL_ASSETS.luxuryVillaTwilight
      ),
      sourceType: 'cloudinary' as const,
    },
    'proj-6': {
      id: 'proj-6',
      title: 'Upper Preston Riverfront Residence',
      landscapeUrl: LAST_PORTFOLIO_VIDEO_IMPORT,
      verticalUrl: LAST_PORTFOLIO_VIDEO_IMPORT,
      coverImage: LAST_PORTFOLIO_COVER_IMPORT || LOCAL_ASSETS.modernLivingStaged,
      sourceType: 'local-import' as const,
    },
  },
  portfolioWorkflows: {
    'demo-wf-1': {
      id: 'demo-wf-1',
      title: 'Residential Walkthrough Production',
      landscapeUrl: CLOUDINARY_VIDEOS.kirkland10273,
      verticalUrl: CLOUDINARY_VIDEOS.kirkland10273,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.kirkland10273,
        LOCAL_ASSETS.luxuryVillaTwilight
      ),
      sourceType: 'cloudinary' as const,
    },
    'demo-wf-2': {
      id: 'demo-wf-2',
      title: 'Professional Color Grading Production',
      landscapeUrl: CLOUDINARY_VIDEOS.colorGrading,
      verticalUrl: CLOUDINARY_VIDEOS.colorGrading,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.colorGrading,
        LOCAL_ASSETS.modernLivingStaged
      ),
      sourceType: 'cloudinary' as const,
    },
    'demo-wf-3': {
      id: 'demo-wf-3',
      title: 'Split-Screen Detail Showcase Production',
      landscapeUrl: CLOUDINARY_VIDEOS.splitScreens,
      verticalUrl: CLOUDINARY_VIDEOS.splitScreens,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.splitScreens,
        LOCAL_ASSETS.aerialRanchLand
      ),
      sourceType: 'cloudinary' as const,
    },
  },
  socialReels: {
    'reel-1': {
      id: 'reel-1',
      title: 'Agent-Led Aerial Property Reel',
      landscapeUrl: CLOUDINARY_VIDEOS.reelAgentSocial,
      verticalUrl: CLOUDINARY_VIDEOS.reelAgentSocial,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.reelAgentSocial,
        LOCAL_ASSETS.luxuryVillaTwilight
      ),
      sourceType: 'cloudinary' as const,
    },
    'reel-2': {
      id: 'reel-2',
      title: 'Modern Home Social Tour Reel',
      landscapeUrl: CLOUDINARY_VIDEOS.reelSeattle2775,
      verticalUrl: CLOUDINARY_VIDEOS.reelSeattle2775,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.reelSeattle2775,
        LOCAL_ASSETS.modernLivingStaged
      ),
      sourceType: 'cloudinary' as const,
    },
    'reel-3': {
      id: 'reel-3',
      title: 'Guided Agent Property Tour',
      landscapeUrl: CLOUDINARY_VIDEOS.reelSeattle3241Agent,
      verticalUrl: CLOUDINARY_VIDEOS.reelSeattle3241Agent,
      coverImage: getCloudinaryPosterUrl(
        CLOUDINARY_VIDEOS.reelSeattle3241Agent,
        LOCAL_ASSETS.coastalAirbnbPool
      ),
      sourceType: 'cloudinary' as const,
    },
  },
};
