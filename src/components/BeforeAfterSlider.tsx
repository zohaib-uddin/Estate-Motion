import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { BEFORE_AFTER_PAIRS } from '../data/mockData';
import { LOCAL_ASSETS, MANSION_TOUR_FRAMES } from '../data/assets';
import {
  Sliders,
  TrendingUp,
  Image as ImageIcon,
  Film,
  Play,
  Pause,
  Upload,
  Maximize2,
  X,
} from 'lucide-react';

type ComparisonMode = 'photo' | 'video';

interface VideoComparisonReel {
  id: string;
  category: string;
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  slides: { src: string; zone: string }[];
  statsNotice: string;
}

const VIDEO_COMPARISON_REELS: VideoComparisonReel[] = [
  {
    id: 'video-full-walkthrough',
    category: '4K Walkthrough',
    title: 'Single Raw Exterior Photo to Full 4K Estate Tour',
    description:
      'Wipe left-to-right to compare a flat daylight listing photo against an EstateMotion stabilized twilight aerial, pool sweep, and interior walkthrough.',
    beforeLabel: 'Raw Static Photo',
    afterLabel: 'EstateMotion 4K Video',
    beforeImage: LOCAL_ASSETS.daylightVillaBefore,
    slides: [
      { src: MANSION_TOUR_FRAMES[0], zone: 'AERIAL APPROACH' },
      { src: MANSION_TOUR_FRAMES[1], zone: 'POOL COURTYARD' },
      { src: MANSION_TOUR_FRAMES[2], zone: 'GRAND INTERIOR' },
      { src: MANSION_TOUR_FRAMES[3], zone: 'KITCHEN & TERRACE' },
      { src: MANSION_TOUR_FRAMES[4], zone: 'TWILIGHT SKYLINE' },
    ],
    statsNotice: '3.2x longer buyer engagement vs. still photos',
  },
  {
    id: 'video-interior-staging',
    category: 'Interior Motion',
    title: 'Vacant Room Photo to Staged Steadicam Reel',
    description:
      'Compare an empty living room photo against virtually furnished, warmly lit interior walkthrough motion.',
    beforeLabel: 'Vacant Raw Photo',
    afterLabel: 'EstateMotion Steadicam Cut',
    beforeImage: LOCAL_ASSETS.vacantLivingBefore,
    slides: [
      { src: LOCAL_ASSETS.modernLivingStaged, zone: 'STAGED LIVING' },
      { src: MANSION_TOUR_FRAMES[2], zone: 'FOYER & LOUNGE' },
      { src: MANSION_TOUR_FRAMES[3], zone: 'CHEF KITCHEN' },
    ],
    statsNotice: '2.4x higher social share rate on MLS & Reels',
  },
  {
    id: 'video-drone-twilight',
    category: 'Drone & Twilight',
    title: 'Midday Snapshot to Golden-Hour Drone Panorama',
    description:
      'See how a static exterior elevates into golden-hour aerial orbits, water reflections, and landscape vistas.',
    beforeLabel: 'Static Daylight Shot',
    afterLabel: 'EstateMotion Drone Reel',
    beforeImage: LOCAL_ASSETS.daylightVillaBefore,
    slides: [
      { src: LOCAL_ASSETS.luxuryVillaTwilight, zone: 'TWILIGHT HERO' },
      { src: LOCAL_ASSETS.coastalAirbnbPool, zone: 'POOL DECK' },
      { src: LOCAL_ASSETS.aerialRanchLand, zone: 'AERIAL HORIZON' },
    ],
    statsNotice: '68% faster out-of-state buyer comprehension',
  },
];

export const BeforeAfterSlider: React.FC = () => {
  const [mode, setMode] = useState<ComparisonMode>('photo');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isPlaying, setIsPlaying] = useState(true);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [expandedOpen, setExpandedOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentPhoto = BEFORE_AFTER_PAIRS[selectedPhotoIdx];
  const currentVideoReel = VIDEO_COMPARISON_REELS[selectedVideoIdx];

  useEffect(() => {
    return () => {
      if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
    };
  }, [customVideoUrl]);

  // Real-time animated motion canvas renderer for Video Comparison Mode
  useEffect(() => {
    if (mode !== 'video' || customVideoUrl) return;

    const targetCanvas = expandedOpen ? modalCanvasRef.current : canvasRef.current;
    if (!targetCanvas) return;
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    const images: HTMLImageElement[] = currentVideoReel.slides.map((s) => {
      const img = new Image();
      img.src = s.src;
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
      if (targetCanvas.width !== Math.round(w * dpr) || targetCanvas.height !== Math.round(h * dpr)) {
        targetCanvas.width = Math.round(w * dpr);
        targetCanvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0B0D10';
      ctx.fillRect(0, 0, w, h);

      const shotDuration = 3.0;
      const totalDuration = shotDuration * images.length;
      const loopTime = pausedElapsed % totalDuration;
      const idxA = Math.floor(loopTime / shotDuration);
      const idxB = (idxA + 1) % images.length;
      const localT = (loopTime % shotDuration) / shotDuration;
      const blend = Math.max(0, Math.min(1, (localT - 0.65) / 0.35));

      const drawCoverZoom = (img: HTMLImageElement | undefined, alpha: number, zoom: number, panX: number) => {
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

      drawCoverZoom(images[idxA], 1, 1.03 + localT * 0.11, (localT - 0.5) * -26);
      if (blend > 0) {
        drawCoverZoom(images[idxB], blend, 1.03 + (1 - blend) * 0.04, (1 - blend) * 18);
      }

      ctx.fillStyle = 'rgba(11, 13, 16, 0.72)';
      ctx.fillRect(w - 186, h - 34, 172, 22);
      ctx.fillStyle = '#D4AF37';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      const activeZone = currentVideoReel.slides[idxA]?.zone || '4K TOUR';
      ctx.fillText(`4K REEL · ${activeZone}`, w - 178, h - 19);

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [mode, customVideoUrl, currentVideoReel, isPlaying, expandedOpen]);

  useEffect(() => {
    const vid = expandedOpen ? modalVideoRef.current : videoRef.current;
    if (!vid || !customVideoUrl) return;
    if (isPlaying) vid.play().catch(() => {});
    else vid.pause();
  }, [isPlaying, customVideoUrl, expandedOpen, mode]);

  const handleUploadVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
    setCustomVideoUrl(URL.createObjectURL(file));
    setMode('video');
    setIsPlaying(true);
    setSliderPosition(50);
  };

  const activeTitle = mode === 'photo' ? currentPhoto.title : currentVideoReel.title;
  const activeDesc = mode === 'photo' ? currentPhoto.description : currentVideoReel.description;
  const activeStat = mode === 'photo' ? currentPhoto.statsNotice : currentVideoReel.statsNotice;
  const beforeImgSrc = mode === 'photo' ? currentPhoto.beforeImage : currentVideoReel.beforeImage;
  const beforeLabelText = mode === 'photo' ? currentPhoto.beforeLabel : currentVideoReel.beforeLabel;
  const afterLabelText =
    mode === 'photo'
      ? currentPhoto.afterLabel
      : customVideoUrl
      ? 'Uploaded Client Video'
      : currentVideoReel.afterLabel;

  const renderSliderStage = (isModal = false) => (
    <div
      className={`relative w-full rounded-xl overflow-hidden select-none bg-[#0B0D10] ${
        isModal
          ? 'h-[60vh] sm:h-[72vh]'
          : 'h-[260px] sm:h-[380px] md:h-[460px] lg:h-[520px]'
      }`}
    >
      {mode === 'photo' ? (
        <img
          src={currentPhoto.afterImage}
          alt={currentPhoto.afterLabel}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : customVideoUrl ? (
        <video
          ref={isModal ? modalVideoRef : videoRef}
          src={customVideoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <canvas
          ref={isModal ? modalCanvasRef : canvasRef}
          className="absolute inset-0 w-full h-full block pointer-events-none"
        />
      )}

      <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded bg-[#0B0D10]/85 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] sm:text-xs font-semibold pointer-events-none">
        {afterLabelText}
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={beforeImgSrc}
          alt={beforeLabelText}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded bg-[#0B0D10]/85 border border-white/15 text-gray-200 text-[11px] sm:text-xs font-semibold whitespace-nowrap">
          {beforeLabelText}
        </div>
      </div>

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
        className="absolute inset-0 w-full h-full opacity-0 z-40 cursor-ew-resize"
        aria-label="Drag left or right to compare before and after property transformation"
      />
    </div>
  );

  return (
    <section className="py-16 sm:py-20 bg-[#0B0D10]/80 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
              Visual Transformation
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Raw Photo vs. <span className="text-[#D4AF37]">EstateMotion</span> Finish
            </h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl">
              Drag left or right to compare static listing photos against AI virtual staging, twilight conversions, or live 4K video motion.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start lg:self-auto">
            <div className="flex items-center gap-1 bg-[#13161C]/95 p-1 rounded-lg border border-[#D4AF37]/30">
              <button
                type="button"
                onClick={() => {
                  setMode('photo');
                  setSliderPosition(50);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer min-h-[36px] ${
                  mode === 'photo'
                    ? 'bg-[#D4AF37] text-[#0B0D10]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Photo</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('video');
                  setSliderPosition(50);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer min-h-[36px] ${
                  mode === 'video'
                    ? 'bg-[#D4AF37] text-[#0B0D10]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Video Motion</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-[#13161C]/95 p-1 rounded-lg border border-white/10">
              {mode === 'photo'
                ? BEFORE_AFTER_PAIRS.map((pair, idx) => (
                    <button
                      type="button"
                      key={pair.id}
                      onClick={() => {
                        setSelectedPhotoIdx(idx);
                        setSliderPosition(50);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                        selectedPhotoIdx === idx
                          ? 'bg-[#D4AF37] text-[#0B0D10] font-semibold'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {pair.category}
                    </button>
                  ))
                : VIDEO_COMPARISON_REELS.map((reel, idx) => (
                    <button
                      type="button"
                      key={reel.id}
                      onClick={() => {
                        setSelectedVideoIdx(idx);
                        setSliderPosition(50);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                        selectedVideoIdx === idx
                          ? 'bg-[#D4AF37] text-[#0B0D10] font-semibold'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {reel.category}
                    </button>
                  ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl overflow-hidden bg-[#13161C]/95 border border-white/10 p-3 sm:p-4"
        >
          {renderSliderStage(false)}

          <div className="mt-4 pt-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-1">
            <div>
              <h3 className="text-white text-sm sm:text-base font-bold">{activeTitle}</h3>
              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">{activeDesc}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {mode === 'video' && (
                <>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 hover:border-[#D4AF37]/50 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    onChange={handleUploadVideo}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 hover:border-[#D4AF37]/50 text-gray-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{customVideoUrl ? 'Change Video' : 'Test Your MP4'}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setExpandedOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 hover:border-[#D4AF37]/50 text-gray-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Expand View</span>
              </button>

              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold tabular-nums">
                <TrendingUp className="w-4 h-4" />
                <span>{activeStat}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {expandedOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0D10]/95 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setExpandedOpen(false)}
        >
          <div
            className="w-full max-w-6xl bg-[#13161C] border border-white/15 rounded-2xl overflow-hidden shadow-2xl p-3 sm:p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold block">
                  {mode === 'video' ? 'Interactive Video Wipe' : 'Interactive Photo Wipe'}
                </span>
                <h3 className="text-white text-sm sm:text-base font-bold">{activeTitle}</h3>
              </div>
              <div className="flex items-center gap-2">
                {mode === 'video' && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="px-3 py-1.5 rounded-lg bg-[#0B0D10] border border-white/15 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Close expanded comparison view"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {renderSliderStage(true)}
          </div>
        </div>
      )}
    </section>
  );
};
