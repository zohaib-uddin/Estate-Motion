import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  RotateCcw,
  Film,
  Upload,
  Link as LinkIcon,
  X,
} from 'lucide-react';
import { LOCAL_ASSETS } from '../data/assets';

interface CinematicVideoPlayerProps {
  title: string;
  subtitle?: string;
  poster: string;
  videoUrl?: string;
  aspectRatio?: '16:9' | '9:16';
  slides?: string[];
  highlights?: string[];
  autoPlay?: boolean;
  allowCustomVideoInput?: boolean;
  onExpandClick?: () => void;
  isExpandedModal?: boolean;
}

export const CinematicVideoPlayer: React.FC<CinematicVideoPlayerProps> = ({
  title,
  subtitle,
  poster,
  videoUrl,
  aspectRatio = '16:9',
  slides,
  highlights = [],
  autoPlay = true,
  allowCustomVideoInput = true,
  onExpandClick,
  isExpandedModal = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [customUrl, setCustomUrl] = useState<string>('');
  const [urlInput, setUrlInput] = useState<string>('');
  const [showUrlBar, setShowUrlBar] = useState<boolean>(false);
  const [nativeFailed, setNativeFailed] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0); // 0 - 100
  const [durationSec, setDurationSec] = useState<number>(24);

  const activeSource = customUrl || videoUrl || '';
  const hasNativeVideo = Boolean(activeSource) && !nativeFailed;

  const sequenceImages = slides && slides.length > 0
    ? slides
    : [
        poster,
        LOCAL_ASSETS.modernLivingStaged,
        LOCAL_ASSETS.luxuryVillaTwilight,
        LOCAL_ASSETS.coastalAirbnbPool,
      ];

  // Reset native error when URL changes
  useEffect(() => {
    setNativeFailed(false);
    setProgress(0);
    setIsPlaying(autoPlay);
  }, [activeSource, autoPlay]);

  // Listen for browser fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Synthetic 60fps walkthrough engine when playing built-in motion reel
  useEffect(() => {
    if (hasNativeVideo || !isPlaying) return;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setProgress((prev) => {
        const next = prev + (dt / durationSec) * 100;
        return next >= 100 ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasNativeVideo, isPlaying, durationSec]);

  const togglePlay = () => {
    if (hasNativeVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => setNativeFailed(true));
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleRestart = () => {
    setProgress(0);
    if (hasNativeVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    setIsPlaying(true);
  };

  const handleScrub = (val: number) => {
    setProgress(val);
    if (hasNativeVideo && videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = (val / 100) * videoRef.current.duration;
    }
  };

  const toggleFullscreen = async () => {
    if (onExpandClick && !isExpandedModal) {
      onExpandClick();
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback handled by modal expand
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setCustomUrl(blobUrl);
    setNativeFailed(false);
    setIsPlaying(true);
    setShowUrlBar(false);
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setCustomUrl(trimmed);
    setNativeFailed(false);
    setIsPlaying(true);
    setShowUrlBar(false);
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Current slide math for motion walkthrough
  const slideIndex = Math.min(
    sequenceImages.length - 1,
    Math.floor((progress / 100) * sequenceImages.length)
  );
  const slideLocalProgress = ((progress / 100) * sequenceImages.length) % 1;
  const currentScale = 1 + slideLocalProgress * 0.12;
  const currentTranslateX = (slideIndex % 2 === 0 ? -1 : 1) * (slideLocalProgress - 0.5) * 3.5;

  const currentSeconds = (progress / 100) * durationSec;

  return (
    <div
      ref={containerRef}
      className={`relative bg-[#0B0D10] overflow-hidden select-none flex flex-col justify-between ${
        aspectRatio === '9:16'
          ? 'aspect-[9/16] max-h-[82vh] mx-auto w-full max-w-[420px]'
          : 'aspect-video w-full'
      } ${isFullscreen ? '!max-w-none !max-h-none w-screen h-screen' : ''}`}
    >
      {/* 1. Native HTML5 Video Layer (when URL/file loads cleanly) */}
      {hasNativeVideo ? (
        <video
          ref={videoRef}
          src={activeSource}
          poster={poster}
          autoPlay={autoPlay}
          muted={isMuted}
          playsInline
          loop
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (vid.duration && Number.isFinite(vid.duration)) {
              setDurationSec(vid.duration);
            }
          }}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            if (vid.duration) {
              setProgress((vid.currentTime / vid.duration) * 100);
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setNativeFailed(true)}
          className="w-full h-full object-contain bg-black"
        />
      ) : (
        /* 2. Built-in Zero-404 4K Motion Walkthrough Reel */
        <div className="absolute inset-0 bg-[#0B0D10] overflow-hidden" onClick={togglePlay}>
          <img
            key={slideIndex}
            src={sequenceImages[slideIndex]}
            alt={title}
            className="w-full h-full object-cover transition-opacity duration-500 will-change-transform"
            style={{
              transform: `scale(${currentScale.toFixed(4)}) translate3d(${currentTranslateX.toFixed(2)}%, 0, 0)`,
            }}
          />

          {/* Cinematic Vignette & Warm Light Sweep */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-[#0B0D10]/55 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none opacity-30 mix-blend-soft-light"
            style={{
              background: `linear-gradient(${90 + progress * 1.4}deg, transparent 35%, rgba(212,175,55,0.4) 50%, transparent 65%)`,
            }}
          />

          {/* Dynamic Architectural Scene Callout */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
            <div className="px-3 py-1.5 rounded bg-[#0B0D10]/85 border border-white/10 text-xs text-gray-200 flex items-center gap-2">
              <Film className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-medium truncate max-w-[220px] sm:max-w-xs">{title}</span>
            </div>

            <div className="px-2.5 py-1 rounded bg-[#0B0D10]/85 border border-[#D4AF37]/30 text-[11px] font-mono text-[#D4AF37] tabular-nums">
              SCENE 0{slideIndex + 1} / 0{sequenceImages.length}
            </div>
          </div>

          {/* Highlight Caption Overlay */}
          {highlights[slideIndex % highlights.length] && (
            <div className="hidden sm:block absolute bottom-20 left-6 px-3.5 py-2 rounded bg-[#0B0D10]/85 border border-white/10 text-xs text-gray-200 pointer-events-none">
              <span className="text-[#D4AF37] font-semibold mr-2">Focus:</span>
              {highlights[slideIndex % highlights.length]}
            </div>
          )}

          {/* Center Play Button when Paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#D4AF37] text-[#0B0D10] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform cursor-pointer"
              aria-label="Play walkthrough preview"
            >
              <Play className="w-7 h-7 fill-[#0B0D10] ml-0.5" />
            </button>
          )}
        </div>
      )}

      {/* Custom Video URL Input Drawer */}
      {showUrlBar && (
        <div
          className="absolute top-12 left-4 right-4 z-30 p-3 rounded-xl bg-[#13161C]/95 border border-[#D4AF37]/40 shadow-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleApplyUrl} className="flex-1 flex items-center gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste direct .mp4 / .webm video URL..."
              className="flex-1 px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B0D10] font-semibold text-xs whitespace-nowrap cursor-pointer"
            >
              Load URL
            </button>
          </form>

          <label className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 text-xs text-gray-200 hover:border-[#D4AF37] cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap">
            <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Upload MP4</span>
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime,video/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => setShowUrlBar(false)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white cursor-pointer self-end sm:self-center"
            aria-label="Close custom video loader"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div
        className="relative z-20 mt-auto bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/90 to-transparent px-4 pt-6 pb-3 space-y-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Timeline Scrubber */}
        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={progress}
          onChange={(e) => handleScrub(Number(e.target.value))}
          aria-label="Video timeline scrubber"
          className="w-full h-1.5 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#D4AF37]"
        />

        <div className="flex items-center justify-between gap-2 text-xs text-gray-200">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Restart video"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {hasNativeVideo && (
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}

            <span className="font-mono text-[11px] text-gray-300 tabular-nums ml-1">
              {formatTime(currentSeconds)} / {formatTime(durationSec)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {allowCustomVideoInput && (
              <button
                type="button"
                onClick={() => setShowUrlBar((prev) => !prev)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-medium text-gray-200 flex items-center gap-1 cursor-pointer whitespace-nowrap"
                title="Load your own MP4/WebM video URL or file"
              >
                <LinkIcon className="w-3 h-3 text-[#D4AF37]" />
                <span className="hidden sm:inline">Load Video</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleFullscreen}
              className="px-2.5 py-1 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] text-[11px] font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Expand video'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Exit</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
