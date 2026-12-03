import { VIDEO_LINKS, optimizeCloudinaryVideoUrl } from '../data/videoConfig';

const CACHE_STORAGE_KEY = 'estatemotion_video_manifest_v2';

interface CachedVideoManifest {
  updatedAt: number;
  urls: Record<string, string>;
  covers: string[];
}

const warmedRangeUrls = new Set<string>();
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
 * Persists video URLs & poster covers into localStorage + sessionStorage on first visit,
 * preloads cover images immediately, and gently warms initial video headers sequentially
 * (never saturating bandwidth so the active playing video buffers cleanly without stuttering).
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

  // Preload cover images immediately so thumbnails display instantaneously
  covers.forEach((coverUrl) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = coverUrl;
  });

  // Gently pre-warm initial 256 KB of the primary videos sequentially so we don't choke active playback bandwidth
  const priorityUrls = Array.from(
    new Set(
      [
        VIDEO_LINKS.homepageComparison.landscapeUrl,
        VIDEO_LINKS.homeDemos['demo-1'].landscapeUrl,
        VIDEO_LINKS.homeDemos['demo-2'].landscapeUrl,
        VIDEO_LINKS.homeDemos['demo-3'].landscapeUrl,
        VIDEO_LINKS.homeDemos['demo-4'].landscapeUrl,
      ].filter(Boolean)
    )
  );

  (async () => {
    for (const rawUrl of priorityUrls) {
      const url = optimizeCloudinaryVideoUrl(rawUrl);
      if (!url || !url.startsWith('http') || warmedRangeUrls.has(url)) continue;
      warmedRangeUrls.add(url);
      try {
        await fetch(url, {
          method: 'GET',
          mode: 'cors',
          headers: { Range: 'bytes=0-262143' },
        });
      } catch {
        // Ignore network errors
      }
    }
  })();
}

/**
 * Resolves a cached/optimized video URL instantaneously from live config or session/local storage.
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
