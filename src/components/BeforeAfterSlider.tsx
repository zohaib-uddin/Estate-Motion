import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { LOCAL_ASSETS, MANSION_TOUR_FRAMES } from '../data/assets';
import { VIDEO_LINKS } from '../data/videoConfig';
import { getCachedVideoUrl } from '../utils/videoCache';
import { announceVideoPlay, subscribeVideoPlay } from '../utils/videoPlaybackCoordinator';
import { EstateMotionLogo } from './EstateMotionLogo';
import {
  Sliders,
  TrendingUp,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
} from 'lucide-react';

const COMPARISON_SLIDES = [
  MANSION_TOUR_FRAMES[0],
  MANSION_TOUR_FRAMES[1],
  MANSION_TOUR_FRAMES[2],
  MANSION_TOUR_FRAMES[3],
  MANSION_TOUR_FRAMES[4],
];

export const BeforeAfterSlider: React.FC = () => {
  const playerId = useId();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [expandedOpen, setExpandedOpen] = useState(false);
  const [videoDuration, setVideoDuration] = useState<number>(8);
  const [nativeFailed, setNativeFailed] = useState<boolean>(false);
  const [nativeReady, setNativeReady] = useState<boolean>(false);
  const [naturalAspectRatio, setNaturalAspectRatio] = useState<number>(16 / 9);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const timeLabelRef = useRef<HTMLSpanElement | null>(null);
  const modalTimeLabelRef = useRef<HTMLSpanElement | null>(null);

  const comparisonEntry = VIDEO_LINKS.homepageComparison;
  const resolvedVideoUrl = getCachedVideoUrl(
    comparisonEntry.id,
    comparisonEntry.landscapeUrl
  );
  const hasNativeVideo = Boolean(resolvedVideoUrl) && !nativeFailed;

  // Pause this player whenever any other video card or modal begins playing
  useEffect(() => {
    return subscribeVideoPlay((activeId) => {
      if (activeId !== playerId) {
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
        if (modalVideoRef.current && !modalVideoRef.current.paused) {
          modalVideoRef.current.pause();
        }
        setIsPlaying(false);
      }
    });
  }, [playerId]);

  // Sync play/pause & sound across inline and expanded stages cleanly (never leave inline playing behind modal)
  useEffect(() => {
    if (!hasNativeVideo) return;

    const inlineVid = videoRef.current;
    const modalVid = modalVideoRef.current;
    const activeVid = expandedOpen ? modalVid : inlineVid;
    const inactiveVid = expandedOpen ? inlineVid : modalVid;

    if (inactiveVid && !inactiveVid.paused) {
      inactiveVid.pause();
    }

    if (!activeVid) return;
    activeVid.muted = isMuted;
    activeVid.volume = 1;

    if (isPlaying) {
      if (activeVid.paused) {
        const p = activeVid.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (!activeVid.muted) {
              activeVid.muted = true;
              setIsMuted(true);
              activeVid.play().catch(() => {});
            }
          });
        }
      }
    } else if (!activeVid.paused) {
      activeVid.pause();
    }
  }, [isPlaying, isMuted, expandedOpen, hasNativeVideo]);

  const handleTogglePlay = () => {
    const activeVid = expandedOpen ? modalVideoRef.current : videoRef.current;
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);

    if (nextPlaying) {
      announceVideoPlay(playerId);
      if (activeVid) {
        activeVid.muted = isMuted;
        activeVid.volume = 1;
        activeVid.play().catch(() => {});
      }
    } else if (activeVid) {
      activeVid.pause();
    }
  };

  const handleToggleSound = () => {
    const activeVid = expandedOpen ? modalVideoRef.current : videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (activeVid) {
      activeVid.muted = nextMuted;
      activeVid.volume = 1;
      if (!nextMuted) {
        announceVideoPlay(playerId);
        if (activeVid.paused) {
          activeVid.play().catch(() => {});
          setIsPlaying(true);
        }
      }
    }
  };

  const handleOpenExpanded = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    announceVideoPlay(playerId);
    setIsMuted(false);
    setIsPlaying(true);
    setExpandedOpen(true);
  };

  // Smooth motion renderer fallback when Cloudinary link slot is not yet filled
  useEffect(() => {
    if (hasNativeVideo) return;

    const targetCanvas = expandedOpen ? modalCanvasRef.current : canvasRef.current;
    if (!targetCanvas) return;
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    const images: HTMLImageElement[] = COMPARISON_SLIDES.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    let pausedElapsed = 0;
    let lastTick = performance.now();

    const drawFrame = (now: number) => {
      if (cancelled) return;
      const dt = (now - lastTick) / 1000;
      lastTick = now;
      if (isPlaying) pausedElapsed += dt;

      const w = targetCanvas.clientWidth || 960;
      const h = targetCanvas.clientHeight || 520;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (
        targetCanvas.width !== Math.round(w * dpr) ||
        targetCanvas.height !== Math.round(h * dpr)
      ) {
        targetCanvas.width = Math.round(w * dpr);
        targetCanvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0B0D10';
      ctx.fillRect(0, 0, w, h);

      const shotDuration = 3.6;
      const totalDuration = shotDuration * images.length;
      const loopTime = pausedElapsed % totalDuration;
      if (timeLabelRef.current) {
        timeLabelRef.current.textContent = `${formatTime(loopTime)} / ${formatTime(totalDuration)}`;
      }

      const idxA = Math.floor(loopTime / shotDuration);
      const idxB = (idxA + 1) % images.length;
      const localT = (loopTime % shotDuration) / shotDuration;
      const blend = Math.max(0, Math.min(1, (localT - 0.65) / 0.35));

      const drawCoverZoom = (
        img: HTMLImageElement | undefined,
        alpha: number,
        zoom: number,
        panX: number
      ) => {
        if (!img || !img.complete || img.naturalWidth === 0) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const boxAspect = w / h;
        let drawW = w;
        let drawH = h;
        if (boxAspect > imgAspect) {
          drawW = w * zoom;
          drawH = drawW / imgAspect;
        } else {
          drawH = h * zoom;
          drawW = drawH * imgAspect;
        }
        const dx = (w - drawW) / 2 + panX;
        const dy = (h - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();
      };

      drawCoverZoom(images[idxA], 1, 1.03 + localT * 0.1, (localT - 0.5) * -24);
      if (blend > 0) {
        drawCoverZoom(images[idxB], blend, 1.03 + (1 - blend) * 0.04, (1 - blend) * 16);
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [hasNativeVideo, isPlaying, expandedOpen]);

  const formatTime = (sec: number) => {
    const safe = Number.isFinite(sec) && sec > 0 ? sec : 0;
    const mins = Math.floor(safe / 60);
    const secs = Math.floor(safe % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const renderSliderStage = (isModal = false) => {
    const isPortraitVideo = naturalAspectRatio < 0.9;
    return (
      <div
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className={`relative rounded-xl overflow-hidden select-none bg-[#0B0D10] protected-media ${
          isModal
            ? isPortraitVideo
              ? 'aspect-[9/16] h-[56vh] max-h-[520px] w-auto mx-auto'
              : 'aspect-video w-full max-h-[58vh] mx-auto'
            : 'aspect-video w-full max-h-[520px]'
        }`}
      >
        {hasNativeVideo ? (
          <>
            {!nativeReady && (
              <img
                src={comparisonEntry.coverImage}
                alt="EstateMotion 4K Video Preview"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            )}
            <video
              ref={isModal ? modalVideoRef : videoRef}
              src={resolvedVideoUrl}
              poster={comparisonEntry.coverImage}
              preload="auto"
              autoPlay={isPlaying}
              loop
              muted={isMuted}
              playsInline
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              disableRemotePlayback
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              onLoadedData={() => setNativeReady(true)}
              onLoadedMetadata={(e) => {
                const vid = e.currentTarget;
                vid.muted = isMuted;
                vid.volume = 1;
                if (vid.duration && Number.isFinite(vid.duration)) {
                  setVideoDuration(vid.duration);
                }
                if (vid.videoWidth && vid.videoHeight) {
                  setNaturalAspectRatio(vid.videoWidth / vid.videoHeight);
                }
                setNativeReady(true);
              }}
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                const formatted = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration || videoDuration)}`;
                if (timeLabelRef.current) timeLabelRef.current.textContent = formatted;
                if (modalTimeLabelRef.current) modalTimeLabelRef.current.textContent = `Duration: ${formatTime(vid.duration || videoDuration)}`;
              }}
              onError={() => setNativeFailed(true)}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          </>
        ) : (
          <canvas
            ref={isModal ? modalCanvasRef : canvasRef}
            className="absolute inset-0 w-full h-full block pointer-events-none"
          />
        )}

        <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded bg-[#0B0D10]/85 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] sm:text-xs font-semibold pointer-events-none">
          EstateMotion 4K Video
        </div>

        {isPlaying && (
          <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20">
            <EstateMotionLogo variant="watermark" aspectRatio={isPortraitVideo ? '9:16' : '16:9'} />
          </div>
        )}

        {/* Left Clipped Before Raw Listing Image */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={LOCAL_ASSETS.residentialListingExterior}
            alt="Raw Listing Input"
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded bg-[#0B0D10]/85 border border-white/15 text-gray-200 text-[11px] sm:text-xs font-semibold whitespace-nowrap">
            Raw Listing Shot
          </div>
        </div>

        {/* Vertical Wipe Divider */}
        <div
          className="absolute top-0 bottom-0 z-30 w-0.5 bg-[#D4AF37] pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#D4AF37] border-2 border-[#0B0D10] flex items-center justify-center text-[#0B0D10] shadow-lg">
            <Sliders className="w-4 h-4" />
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          onContextMenu={(e) => e.preventDefault()}
          className="absolute inset-0 w-full h-full opacity-0 z-40 cursor-ew-resize"
          aria-label="Drag left or right to compare raw footage against EstateMotion 4K video"
        />
      </div>
    );
  };

  return (
    <section
      id="comparison-section"
      className="py-10 sm:py-20 bg-[#0B0D10]/80 border-t border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-5 sm:mb-10"
        >
          <div className="space-y-1.5 sm:space-y-2">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
              Cinematic Video Transformation
            </span>
            <h2
              className="text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Raw Listing vs. <span className="text-[#D4AF37]">EstateMotion</span> 4K Video
            </h2>
            <p className="text-gray-300 text-xs sm:text-base max-w-2xl">
              Drag left or right to compare a flat original listing shot against the finished EstateMotion 4K walkthrough video.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl sm:rounded-2xl overflow-hidden bg-[#13161C]/95 border border-white/10 p-2 sm:p-4"
        >
          {renderSliderStage(false)}

          <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 px-1">
            <div>
              <h3 className="text-white text-xs sm:text-base font-bold">
                Single Raw Exterior Shot to Complete 4K Cinematic Property Video
              </h3>
              <p className="text-gray-400 text-[11px] sm:text-sm mt-0.5">
                Stabilized motion grading, twilight illumination, and licensed spatial soundtrack.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 hover:border-[#D4AF37]/50 text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleSound}
                className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  !isMuted
                    ? 'bg-[#D4AF37]/15 border-[#D4AF37]/60 text-[#D4AF37]'
                    : 'bg-[#0B0D10] border-white/15 hover:border-[#D4AF37]/50 text-white'
                }`}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37]" />
                    <span>Sound On</span>
                  </>
                )}
              </button>

              <span ref={timeLabelRef} className="font-mono text-[11px] sm:text-xs text-gray-400 tabular-nums px-1">
                00:00 / {formatTime(videoDuration)}
              </span>

              <button
                type="button"
                onClick={handleOpenExpanded}
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] text-[11px] sm:text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Expand</span>
              </button>

              <div className="flex items-center gap-1.5 text-[#D4AF37] text-[11px] sm:text-xs font-semibold tabular-nums">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>3.2x longer buyer engagement</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Expanded Responsive Modal — Strictly Below Navbar & Above Footer */}
      {expandedOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#0B0D10]/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-8"
          onClick={() => setExpandedOpen(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="w-full max-w-4xl max-h-full flex flex-col bg-[#13161C] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Top Bar with Close Button always accessible */}
            <div className="shrink-0 px-4 sm:px-5 py-3 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold block">
                  4K Video Comparison
                </span>
                <h3 className="text-white text-sm sm:text-base font-bold truncate">
                  Raw Listing vs. EstateMotion 4K Video
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleSound}
                  className={`p-2 rounded-lg cursor-pointer transition-colors ${
                    !isMuted
                      ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D4AF37]" />}
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                  )}
                  <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B0D10] text-white cursor-pointer transition-colors"
                  aria-label="Close expanded comparison view"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto em-modal-scroll p-3 sm:p-5 space-y-3">
              {renderSliderStage(true)}
              <div className="flex items-center justify-between text-xs text-gray-400 px-1">
                <span ref={modalTimeLabelRef}>Duration: {formatTime(videoDuration)}</span>
                <span>Drag divider left or right to inspect finish</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
