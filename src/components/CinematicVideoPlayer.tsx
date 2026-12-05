import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import {
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  RotateCcw,
} from 'lucide-react';
import { LOCAL_ASSETS } from '../data/assets';
import { optimizeCloudinaryVideoUrl } from '../data/videoConfig';
import { announceVideoPlay, subscribeVideoPlay } from '../utils/videoPlaybackCoordinator';
import { EstateMotionLogo } from './EstateMotionLogo';

interface CinematicVideoPlayerProps {
  title: string;
  subtitle?: string;
  poster: string;
  videoUrl?: string;
  aspectRatio?: '16:9' | '9:16';
  slides?: string[];
  autoPlay?: boolean;
  initialMuted?: boolean;
  compactCardMode?: boolean;
  onExpandClick?: () => void;
  isExpandedModal?: boolean;
}

const formatTime = (sec: number) => {
  const safe = Number.isFinite(sec) && sec > 0 ? sec : 0;
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const CinematicVideoPlayer: React.FC<CinematicVideoPlayerProps> = ({
  title,
  poster,
  videoUrl,
  aspectRatio = '16:9',
  slides,
  autoPlay = true,
  initialMuted = true,
  compactCardMode = false,
  onExpandClick,
  isExpandedModal = false,
}) => {
  const playerId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rangeRef = useRef<HTMLInputElement | null>(null);
  const timeTextRef = useRef<HTMLSpanElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioGainRef = useRef<GainNode | null>(null);

  const [nativeFailed, setNativeFailed] = useState<boolean>(false);
  const [nativeReady, setNativeReady] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay);
  const [hasPlayedOnce, setHasPlayedOnce] = useState<boolean>(autoPlay);
  const [isMuted, setIsMuted] = useState<boolean>(initialMuted);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [naturalIsPortrait, setNaturalIsPortrait] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0); // Used for synthetic fallback only
  const [durationSec, setDurationSec] = useState<number>(20);
  const [showingEndLogo, setShowingEndLogo] = useState<boolean>(false);
  const endHoldTimerRef = useRef<number | null>(null);
  const endLogoActiveRef = useRef<boolean>(false);

  const activeSource = optimizeCloudinaryVideoUrl(videoUrl || '');
  const hasNativeVideo = Boolean(activeSource) && !nativeFailed;

  const sequenceImages =
    slides && slides.length > 0
      ? slides
      : [
          poster,
          LOCAL_ASSETS.modernLivingStaged,
          LOCAL_ASSETS.luxuryVillaTwilight,
          LOCAL_ASSETS.coastalAirbnbPool,
        ];

  const clearEndTimer = useCallback(() => {
    if (endHoldTimerRef.current !== null) {
      window.clearTimeout(endHoldTimerRef.current);
      endHoldTimerRef.current = null;
    }
  }, []);

  const syncDomTimeline = useCallback((current: number, total: number) => {
    const pct = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
    if (rangeRef.current) {
      rangeRef.current.value = String(pct);
    }
    if (timeTextRef.current) {
      timeTextRef.current.textContent = `${formatTime(current)} / ${formatTime(total)}`;
    }
  }, []);

  // Subscribe to global single-active-video bus: pause immediately if any other video starts
  useEffect(() => {
    return subscribeVideoPlay((activeId) => {
      if (activeId !== playerId) {
        clearEndTimer();
        endLogoActiveRef.current = false;
        setShowingEndLogo(false);
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
        setIsPlaying(false);
      }
    });
  }, [playerId, clearEndTimer]);

  // Announce active playback when autoPlay is enabled on mount / source change
  useEffect(() => {
    if (autoPlay) {
      announceVideoPlay(playerId);
    }
  }, [autoPlay, activeSource, playerId]);

  // Reset state only when source URL changes
  useEffect(() => {
    clearEndTimer();
    endLogoActiveRef.current = false;
    setNativeFailed(false);
    setNativeReady(false);
    setNaturalIsPortrait(false);
    setIsBuffering(Boolean(activeSource));
    setProgress(0);
    setShowingEndLogo(false);
    setIsPlaying(autoPlay);
    setHasPlayedOnce(autoPlay);
    if (rangeRef.current) rangeRef.current.value = '0';
  }, [activeSource, autoPlay, clearEndTimer]);

  useEffect(() => {
    setIsMuted(initialMuted);
    if (videoRef.current) {
      videoRef.current.muted = initialMuted;
      videoRef.current.volume = 1;
    }
  }, [initialMuted]);

  useEffect(() => {
    return () => {
      clearEndTimer();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [clearEndTimer]);

  // Listen for browser fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Control native video play/pause cleanly without interrupting active buffering
  useEffect(() => {
    const vid = videoRef.current;
    if (!hasNativeVideo || !vid) return;

    vid.muted = isMuted;
    vid.volume = 1;
    if (isPlaying) {
      if (vid.paused && !endLogoActiveRef.current) {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (!vid.muted) {
              vid.muted = true;
              setIsMuted(true);
              vid.play().catch(() => {});
            }
          });
        }
      }
    } else if (!vid.paused) {
      vid.pause();
    }
  }, [hasNativeVideo, isPlaying, isMuted, activeSource]);

  // Gentle ambient architectural pad audio for motion preview when no native track is attached
  useEffect(() => {
    if (hasNativeVideo || !isPlaying || isMuted) {
      if (audioGainRef.current && audioCtxRef.current) {
        audioGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.12);
      }
      return;
    }

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioContextClass();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0.04;
        masterGain.connect(ctx.destination);

        const freqs = [130.81, 196.0, 293.66, 329.63];
        freqs.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.value = f;
          oscGain.gain.value = i === 0 ? 0.35 : 0.18;
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start();
        });

        audioCtxRef.current = ctx;
        audioGainRef.current = masterGain;
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (audioGainRef.current) {
        audioGainRef.current.gain.setTargetAtTime(0.045, audioCtxRef.current.currentTime, 0.25);
      }
    } catch {
      // Ignore Web Audio restrictions
    }
  }, [hasNativeVideo, isPlaying, isMuted]);

  // Synthetic 60fps walkthrough engine only when no native Cloudinary/local video URL exists
  useEffect(() => {
    if (hasNativeVideo || !isPlaying) return;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setProgress((prev) => {
        const next = prev + (dt / durationSec) * 100;
        const currSec = (next / 100) * durationSec;
        const inEndWindow =
          currSec > 0.5 &&
          (durationSec > 4 ? currSec >= durationSec - 3.5 : currSec >= durationSec * 0.8);
        setShowingEndLogo(inEndWindow);

        if (next >= 100) {
          if (rangeRef.current) rangeRef.current.value = '0';
          setShowingEndLogo(false);
          return 0;
        }
        if (rangeRef.current) rangeRef.current.value = String(next);
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasNativeVideo, isPlaying, durationSec]);

  const togglePlay = () => {
    clearEndTimer();
    if (hasNativeVideo && videoRef.current) {
      if (endLogoActiveRef.current || videoRef.current.ended) {
        endLogoActiveRef.current = false;
        setShowingEndLogo(false);
        videoRef.current.currentTime = 0;
        videoRef.current.muted = isMuted;
        videoRef.current.volume = 1;
        announceVideoPlay(playerId);
        videoRef.current.play().catch(() => {});
        setHasPlayedOnce(true);
        setIsPlaying(true);
        return;
      }
      if (videoRef.current.paused) {
        videoRef.current.muted = isMuted;
        videoRef.current.volume = 1;
        announceVideoPlay(playerId);
        videoRef.current.play().catch(() => {});
        setHasPlayedOnce(true);
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => {
        const next = !prev;
        if (next) {
          setHasPlayedOnce(true);
          announceVideoPlay(playerId);
        }
        return next;
      });
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (hasNativeVideo && videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.volume = 1;
      if (!nextMuted && isPlaying && videoRef.current.paused) {
        announceVideoPlay(playerId);
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearEndTimer();
    endLogoActiveRef.current = false;
    setShowingEndLogo(false);
    setProgress(0);
    announceVideoPlay(playerId);
    if (hasNativeVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = isMuted;
      videoRef.current.volume = 1;
      videoRef.current.play().catch(() => {});
      syncDomTimeline(0, videoRef.current.duration || durationSec);
    }
    setHasPlayedOnce(true);
    setIsPlaying(true);
  };

  const handleScrub = (val: number) => {
    clearEndTimer();
    endLogoActiveRef.current = false;
    setShowingEndLogo(false);
    if (rangeRef.current) rangeRef.current.value = String(val);
    if (hasNativeVideo && videoRef.current && videoRef.current.duration) {
      const targetTime = (val / 100) * videoRef.current.duration;
      videoRef.current.currentTime = targetTime;
      syncDomTimeline(targetTime, videoRef.current.duration);
    } else {
      setProgress(val);
    }
  };

  const toggleFullscreen = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onExpandClick && !isExpandedModal) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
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
      // Fallback handled by modal view
    }
  };

  const handleNativeEnded = () => {
    endLogoActiveRef.current = false;
    setShowingEndLogo(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      syncDomTimeline(0, videoRef.current.duration || durationSec);
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  // Current slide math for zero-404 motion preview fallback
  const slideIndex = Math.min(
    sequenceImages.length - 1,
    Math.floor((progress / 100) * sequenceImages.length)
  );
  const slideLocalProgress = ((progress / 100) * sequenceImages.length) % 1;
  const currentScale = 1 + slideLocalProgress * 0.1;
  const currentTranslateX = (slideIndex % 2 === 0 ? -1 : 1) * (slideLocalProgress - 0.5) * 3;
  const currentSeconds = (progress / 100) * durationSec;

  const showEndOverlay = showingEndLogo && isPlaying;
  const showWatermark =
    !showEndOverlay && (isPlaying || (!hasPlayedOnce && !isExpandedModal));

  // Aspect-ratio-aware video fit:
  // - 9:16 mode: always fill edge-to-edge from mid-center (`object-cover object-center`), zero top/bottom black bars.
  // - 16:9 mode: if source is naturally 9:16 portrait, pillarbox cleanly (`object-contain object-center bg-black`) so left/right stays black without cropping height; otherwise full 16:9 (`object-cover object-center`).
  const videoFitClass =
    aspectRatio === '9:16'
      ? 'object-cover object-center'
      : naturalIsPortrait
      ? 'object-contain object-center bg-black'
      : 'object-cover object-center';

  const containerDimensionsClass = isFullscreen
    ? 'w-screen h-screen !max-w-none !max-h-none'
    : aspectRatio === '9:16'
    ? compactCardMode
      ? 'w-full h-full'
      : 'aspect-[9/16] h-[min(60dvh,640px)] sm:h-[min(66dvh,740px)] max-w-full w-auto mx-auto'
    : compactCardMode
    ? 'aspect-video w-full'
    : 'aspect-video w-full max-h-[60vh]';

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`relative bg-[#0B0D10] overflow-hidden select-none flex flex-col justify-between protected-media ${containerDimensionsClass}`}
    >
      {/* 1. Native HTML5 Video Layer (Cloudinary or Local Import) */}
      {hasNativeVideo ? (
        <>
          {!nativeReady && (
            <img
              src={poster}
              alt={title}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          )}
          <video
            ref={videoRef}
            src={activeSource}
            poster={poster}
            preload="auto"
            autoPlay={autoPlay}
            muted={isMuted}
            playsInline
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            disableRemotePlayback
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            onLoadStart={() => setIsBuffering(true)}
            onLoadedMetadata={(e) => {
              const vid = e.currentTarget;
              if (vid.videoWidth && vid.videoHeight) {
                setNaturalIsPortrait(vid.videoHeight > vid.videoWidth);
              }
              if (vid.duration && Number.isFinite(vid.duration)) {
                setDurationSec(vid.duration);
                syncDomTimeline(vid.currentTime || 0, vid.duration);
              }
            }}
            onCanPlay={() => {
              setNativeReady(true);
              setIsBuffering(false);
            }}
            onPlaying={() => {
              setNativeReady(true);
              setIsBuffering(false);
              setHasPlayedOnce(true);
              setIsPlaying(true);
            }}
            onWaiting={() => setIsBuffering(true)}
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              if (vid.duration && Number.isFinite(vid.duration)) {
                syncDomTimeline(vid.currentTime, vid.duration);
                const inEndWindow =
                  !vid.paused &&
                  vid.currentTime > 0.5 &&
                  (vid.duration > 4
                    ? vid.currentTime >= vid.duration - 3.5
                    : vid.currentTime >= vid.duration * 0.8);
                setShowingEndLogo(inEndWindow);
              }
            }}
            onEnded={handleNativeEnded}
            onPause={() => {
              setShowingEndLogo(false);
              if (!endLogoActiveRef.current) setIsPlaying(false);
            }}
            onError={() => {
              setIsBuffering(false);
              setNativeFailed(true);
            }}
            className={`absolute inset-0 w-full h-full bg-black pointer-events-none ${videoFitClass}`}
          />
        </>
      ) : (
        /* 2. Instant Cover + Smooth Architectural Motion Preview */
        <div className="absolute inset-0 bg-[#0B0D10] overflow-hidden">
          <img
            key={slideIndex}
            src={sequenceImages[slideIndex]}
            alt={title}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="w-full h-full object-cover transition-opacity duration-500 will-change-transform pointer-events-none"
            style={{
              transform: `scale(${currentScale.toFixed(4)}) translate3d(${currentTranslateX.toFixed(2)}%, 0, 0)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/85 via-transparent to-[#0B0D10]/35 pointer-events-none" />
        </div>
      )}

      {/* Protective Click-Shield Layer */}
      <div
        onClick={togglePlay}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-10 cursor-pointer"
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
      />

      {/* Branded Watermark: visible when playing (or on unclicked inline cover), hidden when paused; behind timeline on inline cards and above timeline on expanded modals */}
      {showWatermark && (
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-[12] ${
            isExpandedModal
              ? 'bottom-[62px] sm:bottom-[68px]'
              : 'bottom-9 sm:bottom-10'
          }`}
        >
          <EstateMotionLogo
            variant="watermark"
            aspectRatio={aspectRatio}
            compact={compactCardMode}
          />
        </div>
      )}

      {/* End-of-Video Black Fade Branded Outro Slate (Strictly last 3-4 seconds while playing) */}
      <div
        className={`absolute inset-0 z-15 pointer-events-none flex items-center justify-center bg-black/82 transition-opacity duration-500 ${
          showEndOverlay ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`transition-all duration-500 transform ${
            showEndOverlay ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          <EstateMotionLogo
            variant="endcard"
            aspectRatio={aspectRatio}
            compact={compactCardMode}
          />
        </div>
      </div>

      {/* Subtle Buffering Spinner */}
      {hasNativeVideo && isBuffering && isPlaying && !showEndOverlay && (
        <div className="absolute inset-0 m-auto z-20 w-10 h-10 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin pointer-events-none" />
      )}

      {/* Center Play Button when Paused */}
      {!isPlaying && !showEndOverlay && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          className={`absolute inset-0 m-auto z-20 rounded-full bg-[#D4AF37] text-[#0B0D10] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform cursor-pointer ${
            compactCardMode ? 'w-11 h-11 sm:w-12 sm:h-12' : 'w-14 h-14 sm:w-16 sm:h-16'
          }`}
          aria-label="Play walkthrough video"
        >
          <Play
            className={`${compactCardMode ? 'w-5 h-5' : 'w-6 h-6 sm:w-7 sm:h-7'} fill-[#0B0D10] ml-0.5`}
          />
        </button>
      )}

      {/* Bottom Controls Bar */}
      <div
        className={`relative z-20 mt-auto bg-gradient-to-t from-[#0B0D10]/88 via-[#0B0D10]/35 to-transparent ${
          compactCardMode ? 'px-2.5 sm:px-3 pt-4 pb-2 space-y-1.5' : 'px-2.5 sm:px-4 pt-5 pb-2.5 sm:pb-3 space-y-1.5 sm:space-y-2'
        }`}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Timeline Scrubber */}
        <input
          ref={rangeRef}
          type="range"
          min={0}
          max={100}
          step={0.1}
          defaultValue={0}
          onChange={(e) => handleScrub(Number(e.target.value))}
          aria-label="Video timeline scrubber"
          className="w-full h-1.5 bg-white/25 rounded-full appearance-none cursor-pointer accent-[#D4AF37]"
        />

        <div className="flex items-center justify-between gap-1.5 text-xs text-gray-200">
          <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
            <button
              type="button"
              onClick={togglePlay}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer shrink-0"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

            {!compactCardMode && (
              <button
                type="button"
                onClick={handleRestart}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer shrink-0"
                aria-label="Restart video"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={toggleMute}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 shrink-0 ${
                !isMuted
                  ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40'
                  : 'bg-white/10 hover:bg-white/20 text-gray-200'
              }`}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              title={isMuted ? 'Unmute sound' : 'Mute sound'}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

            <span
              ref={timeTextRef}
              className="font-mono text-[10px] sm:text-[11px] text-gray-300 tabular-nums ml-0.5 truncate"
            >
              {hasNativeVideo
                ? `00:00 / ${formatTime(durationSec)}`
                : `${formatTime(currentSeconds)} / ${formatTime(durationSec)}`}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="px-2 sm:px-2.5 py-1 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] text-[10px] sm:text-[11px] font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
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
