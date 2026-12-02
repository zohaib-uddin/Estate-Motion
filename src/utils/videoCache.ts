import { VIDEO_LINKS, optimizeCloudinaryVideoUrl } from '../data/videoConfig';

const CACHE_STORAGE_KEY = 'estatemotion_video_manifest_v1';

interface CachedVideoManifest {
  updatedAt: number;
  urls: Record<string, string>;
  covers: string[];
}

const memoryBlobCache = new Map<string, string>();
let hasWarmed = false;

function collectAllEntries() {
  const entries = [
    VIDEO_LINKS.homepageComparison,
    ...Object.values(VIDEO_LINKS.homeDemos),
    VIDEO_LINKS.portfolioFeatured,
    ...Object.values(VIDEO_LINKS.portfolioProjects),
    ...Object.values(VIDEO_LINKS.portfolioWorkflows),
    ...Object.values(VIDEO_LINKS.socialReels),
  ];

  const urls: Record<string, string> = {};
  const covers = new Set<string>();

  for (const item of entries) {
    if (item.coverImage) covers.add(item.coverImage);
    const optLandscape = optimizeCloudinaryVideoUrl(item.landscapeUrl);
    const optVertical = optimizeCloudinaryVideoUrl(item.verticalUrl || '');
    if (optLandscape) urls[item.id] = optLandscape;
    if (optVertical) urls[`${item.id}:vertical`] = optVertical;
  }

  return { urls, covers: Array.from(covers) };
}

/**
 * Persists video URLs & poster covers into localStorage + sessionStorage on first visit
 * and preloads covers + video metadata so refreshes and subsequent visits render instantly.
 */
export function warmAndCacheVideoAssets(): void {
  if (typeof window === 'undefined' || hasWarmed) return;
  hasWarmed = true;

  const { urls, covers } = collectAllEntries();

  const manifest: CachedVideoManifest = {
    updatedAt: Date.now(),
    urls,
    covers,
  };

  try {
    const serialized = JSON.stringify(manifest);
    window.localStorage.setItem(CACHE_STORAGE_KEY, serialized);
    window.sessionStorage.setItem(CACHE_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors in restricted frames
  }

  // Preload cover posters immediately so thumbnails never flicker
  covers.forEach((coverUrl) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = coverUrl;
  });

  // Warm Cloudinary video links in browser cache / CacheStorage if available
  const uniqueVideoUrls = Array.from(new Set(Object.values(urls).filter(Boolean)));
  uniqueVideoUrls.forEach((rawUrl) => {
    const url = optimizeCloudinaryVideoUrl(rawUrl);
    if (!url || memoryBlobCache.has(url)) return;

    // Inject preload link for fast playback startup
    try {
      const existing = document.querySelector(`link[data-em-preload="${CSS.escape(url)}"]`);
      if (!existing) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'video';
        link.href = url;
        link.setAttribute('data-em-preload', url);
        document.head.appendChild(link);
      }
    } catch {
      // Ignore invalid selector edge cases
    }

    // Warm via Cache API + background range fetch so subsequent plays are instant
    if ('caches' in window && url.startsWith('http')) {
      window.caches
        .open('estatemotion-video-cache-v1')
        .then(async (cache) => {
          const hit = await cache.match(url);
          if (!hit) {
            await cache.add(new Request(url, { mode: 'cors' })).catch(() => {});
          }
        })
        .catch(() => {});
    }
  });
}

/**
 * Resolves a cached/optimized video URL instantaneously from session/local storage or live config.
 */
export function getCachedVideoUrl(id: string, rawFallback?: string, vertical = false): string {
  const key = vertical ? `${id}:vertical` : id;
  if (rawFallback) {
    return optimizeCloudinaryVideoUrl(rawFallback);
  }

  try {
    const rawSession = window.sessionStorage.getItem(CACHE_STORAGE_KEY);
    if (rawSession) {
      const parsed = JSON.parse(rawSession) as CachedVideoManifest;
      if (parsed?.urls?.[key]) return parsed.urls[key];
    }
    const rawLocal = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal) as CachedVideoManifest;
      if (parsed?.urls?.[key]) return parsed.urls[key];
    }
  } catch {
    // Fallback below
  }

  return '';
}
