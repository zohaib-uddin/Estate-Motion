import React, { useState } from 'react';
import {
  Video, Sparkles, Compass, Box, Image as ImageIcon, Layers, Smartphone, Sliders,
  CheckCircle2, ArrowRight, Play, AlertCircle, Eye, ShieldCheck, X, Clapperboard
} from 'lucide-react';
import { CinematicVideoPlayer } from './CinematicVideoPlayer';

interface DetailedServicesListProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const DetailedServicesList: React.FC<DetailedServicesListProps> = ({ onRequestDemo }) => {
  // State for Video Demo Modal Preview
  const [previewVideo, setPreviewVideo] = useState<{ title: string; videoUrl: string; poster: string } | null>(null);

  // Virtual Staging Before/After Slider state
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [activeStagingStyle, setActiveStagingStyle] = useState<string>('Luxury Modern');

  // Staging styles list
  const stagingStyles = ['Modern', 'Contemporary', 'Minimal', 'Luxury', 'Warm', 'Scandinavian', 'Traditional'];

  return (
    <div className="space-y-24 py-16 bg-[#0B0D10] text-white">

      {/* ========================================================================= */}
      {/* SERVICE 01 — PROPERTY WALKTHROUGH VIDEOS */}
      {/* ========================================================================= */}
      <section id="service-walkthroughs" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-10 lg:p-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Video className="w-3.5 h-3.5" />
              <span>SERVICE 01</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
                Property Walkthrough Videos
              </h2>
              <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold mt-2">
                Let Prospects Experience the Property Before They Visit.
              </p>
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              Walkthrough videos visually guide viewers through the property’s spaces and help communicate layout, room-to-room flow, architectural proportions, and natural lighting.
            </p>

            {/* Grid Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  Ideal For
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {['Real estate agents', 'Property owners', 'Airbnb hosts', 'Property managers', 'Rental properties', 'Residential listings', 'Luxury homes'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  Content Can Include
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {['Exterior introduction', 'Grand entry & foyer', 'Living room & kitchen flow', 'Primary suites & bathrooms', 'Outdoor patio & pool areas', 'Property highlights & views', 'Closing exterior shot'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Potential Formats */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">Formats:</span>
              <span className="px-3 py-1 rounded-full bg-[#161920] border border-white/10 text-xs text-gray-200">16:9 Landscape HD</span>
              <span className="px-3 py-1 rounded-full bg-[#161920] border border-white/10 text-xs text-gray-200">9:16 Vertical Reel</span>
              <span className="px-3 py-1 rounded-full bg-[#161920] border border-white/10 text-xs text-gray-200">MLS Ready</span>
              <span className="px-3 py-1 rounded-full bg-[#161920] border border-white/10 text-xs text-gray-200">Website Embed</span>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button
                onClick={() => onRequestDemo('Property Walkthrough Videos')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>Request a Walkthrough Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Video Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#161920] shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="Walkthrough Video Preview"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />

              {/* Play Overlay */}
              <button
                onClick={() =>
                  setPreviewVideo({
                    title: 'Property Walkthrough Demo',
                    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
                    poster: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80'
                  })
                }
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform pl-1">
                  <Play className="w-8 h-8 fill-black" />
                </div>
                <span className="mt-3 px-3 py-1 rounded-full bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40">
                  Click to Watch Demo Walkthrough
                </span>
              </button>

              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#0B0D10]/90 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-300 font-medium">4K Walkthrough Sample • 60 Seconds</span>
                <span className="text-[#D4AF37] font-bold">16:9 4K</span>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 02 — AI PROPERTY VIDEOS */}
      {/* ========================================================================= */}
      <section id="service-ai-videos" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-10 lg:p-12 gap-8 lg:gap-12 items-center">
          
          {/* Visual Side Left (Alternating pattern) */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#161920] shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80"
                alt="AI Property Videos Preview"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />

              {/* Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B0D10]/90 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Neural Motion Synthesis</span>
              </div>

              {/* Play Overlay */}
              <button
                onClick={() =>
                  setPreviewVideo({
                    title: 'AI Property Video Transformation Demo',
                    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-house-with-swimming-pool-41585-large.mp4',
                    poster: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80'
                  })
                }
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform pl-1">
                  <Play className="w-8 h-8 fill-black" />
                </div>
                <span className="mt-3 px-3 py-1 rounded-full bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40">
                  Preview AI Image-to-Video Transformation
                </span>
              </button>
            </div>
          </div>

          {/* Details Side Right */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SERVICE 02</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
                AI Property Videos
              </h2>
              <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold mt-2">
                Turn Property Images Into Engaging Visual Stories.
              </p>
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              AI-assisted workflows transform still property photography and available visual assets into engaging, motion-rich property video presentations without requiring an expensive multi-day video crew.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  Ideal For
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {['Online property listings', 'Airbnb & VRBO properties', 'Social media marketing', 'Property promotions', 'Agents with existing photos', 'Owners needing extra media'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  Possible Content
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {['Cinematic image transitions', 'Animated camera movement', 'Property highlight sequences', 'AI visual light enhancement', 'Story-driven property layout', 'Short promotional video clips'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Disclaimer Callout Box */}
            <div className="p-4 rounded-xl bg-[#161920] border border-[#D4AF37]/30 flex items-start gap-3 text-xs text-gray-300">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong>Accuracy Guarantee:</strong> AI content is a creative marketing presentation format designed to highlight property attributes while accurately representing the true physical space.
              </span>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => onRequestDemo('AI Property Videos')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>See an AI Video Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 03 — LAND TOURS */}
      {/* ========================================================================= */}
      <section id="service-land-tours" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-10 lg:p-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>SERVICE 03</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
                Land Tours
              </h2>
              <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold mt-2">
                Show More Than a Plot on a Map.
              </p>
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              Selling land or large acreage requires conveying scale, topography, surrounding views, access roads, and development potential that standard flat photographs simply cannot capture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  Ideal For
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {['Land owners & ranches', 'Acreage sellers', 'Residential developers', 'Real estate land brokers', 'Investment lots', 'Rural & mountain parcels'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                  Possible Visuals
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  {['Aerial flyover footage', 'Boundary graphic visualization', 'Landscape & terrain elevation', 'Access roads & entry points', 'Surrounding environment & views', 'Map-style location graphics'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Disclaimer Note */}
            <div className="p-4 rounded-xl bg-[#161920] border border-amber-500/20 flex items-start gap-3 text-xs text-gray-300">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Boundary Line Disclaimer:</strong> Boundary line graphics and map overlays are designed for illustrative marketing presentation purposes unless based on verified property survey data.
              </span>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => onRequestDemo('Land Tours')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>Request a Land Tour Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#161920] shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
                alt="Land Tour Preview"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />

              {/* Boundary Graphic Mock Overlay */}
              <div className="absolute inset-12 border-2 border-dashed border-[#D4AF37] rounded-lg pointer-events-none flex items-start justify-end p-2 bg-[#D4AF37]/5">
                <span className="px-2 py-0.5 rounded bg-black/80 text-[#D4AF37] text-[10px] font-bold">
                  Illustrative Boundary Line Overlay
                </span>
              </div>

              <button
                onClick={() =>
                  setPreviewVideo({
                    title: 'Acreage Aerial Land Tour Demo',
                    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4',
                    poster: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80'
                  })
                }
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform pl-1">
                  <Play className="w-8 h-8 fill-black" />
                </div>
                <span className="mt-3 px-3 py-1 rounded-full bg-black/80 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40">
                  Preview Aerial Land Flyover
                </span>
              </button>
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 04 — 3D PROPERTY VISUALIZATION */}
      {/* ========================================================================= */}
      <section id="service-3d-visualization" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-10 lg:p-12 gap-8 lg:gap-12 items-center">
          
          {/* Visual Left */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#161920] shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80"
                alt="3D Visualization Preview"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />

              {/* Category tag */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B0D10]/90 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold">
                Concept / Proposed Property Visualization
              </div>
            </div>
          </div>

          {/* Details Right */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Box className="w-3.5 h-3.5" />
              <span>SERVICE 04</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
                3D Property Visualization
              </h2>
              <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold mt-2">
                Help People See the Possibility.
              </p>
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              3D dimensional visualization empowers buyers, investors, and developers to envision unbuilt spaces, new construction projects, architectural renovations, and conceptual layouts before construction is complete.
            </p>

            {/* Distinction badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-[#161920] border border-white/10">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block mb-1">
                  Existing Property Visualization
                </span>
                <p className="text-xs text-gray-300">
                  Dimensional 3D floor plan layouts built directly from current physical dimensions.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#161920] border border-white/10">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
                  Concept / Proposed Visualization
                </span>
                <p className="text-xs text-gray-300">
                  Architectural renders for unbuilt, planned, or proposed development projects.
                </p>
              </div>
            </div>

            {/* Deliverables List */}
            <div>
              <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">
                Possible Deliverables
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-gray-300">
                {['Exterior 3D renders', 'Interior floorplan 3D', 'Concept room designs', 'Architectural fly-through', 'Development masterplan', 'Interactive web model'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded bg-[#161920] border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => onRequestDemo('3D Property Visualization')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>Explore 3D Visualization</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 05 — AI PROPERTY IMAGES */}
      {/* ========================================================================= */}
      <section id="service-ai-images" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-10 lg:p-12 gap-8 lg:gap-12 items-center">
          
          {/* Details Left */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>SERVICE 05</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
                AI Property Images
              </h2>
              <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold mt-2">
                Create More Powerful Property Visuals.
              </p>
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              AI-assisted editing and photo enhancement elevate overcast or poorly lit property photography into vibrant hero marketing images suitable for luxury MLS covers, social campaigns, and print brochures.
            </p>

            {/* Service capabilities list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-300 pt-2">
              {[
                'HDR Lighting & Shadow Balance',
                'Golden Hour & Dusk Sky Replacements',
                'Clutter Removal & Lawn De-greying',
                'Window View Exposure Balancing',
                'Creative Marketing Variations',
                'Exterior Sunset Ambiance Enhancements'
              ].map((cap, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-[#161920] border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            {/* Note on accuracy */}
            <div className="p-3.5 rounded-xl bg-[#161920] border border-white/10 flex items-center justify-between text-xs text-gray-300">
              <span className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37] font-bold">AI ENHANCED</span>
                <span>Visuals maintain authentic structural accuracy.</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-gray-300 text-[10px] uppercase font-bold">
                CONCEPT VISUALIZATION
              </span>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => onRequestDemo('AI Property Images')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>Request an Image Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Visual Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#161920] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
                alt="AI Enhanced Twilight Image"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold">
                Day-to-Twilight Conversion
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 06 — VIRTUAL STAGING */}
      {/* ========================================================================= */}
      <section id="service-virtual-staging" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12 space-y-8">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>SERVICE 06</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
              Virtual Staging
            </h2>
            <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold">
              Show Empty Spaces With More Possibility.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              Virtual staging digitally populates empty or unfurnished rooms with modern designer furniture, lighting, and art—helping prospective buyers mentally move in and connect with the property.
            </p>
          </div>

          {/* Interactive Before/After Comparison Slider */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Interactive Staging Comparison (Drag Slider)
              </span>
              <span className="px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold">
                VIRTUALLY STAGED
              </span>
            </div>

            {/* Slider Container */}
            <div className="relative w-full h-[380px] sm:h-[480px] rounded-2xl overflow-hidden select-none border border-white/10 shadow-2xl">
              {/* After Image (Virtually Staged) */}
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"
                alt="Virtually Staged Room"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-black/80 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-bold border border-[#D4AF37]/40 z-10">
                VIRTUALLY STAGED ({activeStagingStyle})
              </div>

              {/* Before Image (Empty Space) */}
              <div
                className="absolute top-0 bottom-0 left-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
                  alt="Original Vacant Room"
                  className="absolute top-0 left-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%' }}
                />
                <div className="absolute top-4 left-4 bg-black/80 text-gray-300 px-3 py-1 rounded-full text-xs font-bold border border-white/20 z-10">
                  ORIGINAL VACANT ROOM
                </div>
              </div>

              {/* Slider Controls Handle */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />

              {/* Slider Line Divider */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] shadow-2xl pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-bold text-xs shadow-xl">
                  ↔
                </div>
              </div>
            </div>

            {/* Style selector pills */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">Available Styles:</span>
              {stagingStyles.map((style) => (
                <button
                  key={style}
                  onClick={() => setActiveStagingStyle(style)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                    activeStagingStyle === style
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                      : 'bg-[#161920] text-gray-300 border-white/10 hover:border-white/30'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button
                onClick={() => onRequestDemo('Virtual Staging')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>View Virtual Staging Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 07 — SOCIAL MEDIA PROPERTY REELS */}
      {/* ========================================================================= */}
      <section id="service-social-reels" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12 space-y-8">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5" />
              <span>SERVICE 07</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
              Property Social Reels
            </h2>
            <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold">
              Turn Property Listings Into Scroll-Stopping Content.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              Short-form vertical videos optimized for Instagram Reels, TikTok, and YouTube Shorts algorithms—designed with fast rhythmic cuts, animated lower thirds, and trending audio hooks.
            </p>
          </div>

          {/* Reel Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-[#161920] p-5 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37]/20 text-[#D4AF37] font-bold">15 SEC</span>
                  <span className="text-gray-400 font-mono">VERTICAL 9:16</span>
                </div>
                <h3 className="text-lg font-bold text-white font-serif">15-Sec High-Impact Teaser</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Fast-paced visual sequence focusing on the top 3 hero features of the home (kitchen, master pool, sunset view).
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">PROPERTY REEL</span>
                <span className="text-[#D4AF37] font-semibold">TikTok & Instagram</span>
              </div>
            </div>

            <div className="bg-[#161920] p-5 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37]/20 text-[#D4AF37] font-bold">30 SEC</span>
                  <span className="text-gray-400 font-mono">VERTICAL 9:16</span>
                </div>
                <h3 className="text-lg font-bold text-white font-serif">30-Sec Guided Room Tour</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Complete room-by-room vertical walkthrough with animated sqft text overlays and agent contact branding.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">PROPERTY REEL</span>
                <span className="text-[#D4AF37] font-semibold">Highest Engagement</span>
              </div>
            </div>

            <div className="bg-[#161920] p-5 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37]/20 text-[#D4AF37] font-bold">45 SEC</span>
                  <span className="text-gray-400 font-mono">VERTICAL 9:16</span>
                </div>
                <h3 className="text-lg font-bold text-white font-serif">Agent Branding & Lifestyle</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Agent intro overlay, neighborhood callouts, and luxury lifestyle footage highlighting the property location.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">PROPERTY REEL</span>
                <span className="text-[#D4AF37] font-semibold">Brand Builder</span>
              </div>
            </div>

          </div>

          <div className="pt-4">
            <button
              onClick={() => onRequestDemo('Social Media Property Reels')}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C687] text-black font-bold hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
            >
              <span>Create a Property Reel</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SERVICE 08 — CUSTOM PROPERTY MEDIA */}
      {/* ========================================================================= */}
      <section id="service-custom-media" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F1115] rounded-3xl border border-white/10 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12 space-y-8">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Sliders className="w-3.5 h-3.5" />
              <span>SERVICE 08</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif">
              Custom Property Media
            </h2>
            <p className="text-lg sm:text-xl text-[#D4AF37] font-semibold">
              Have a Different Idea? Let's Build It Around Your Property.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              For real estate agencies, multi-listing teams, or unique architectural projects that require bespoke combinations of video, virtual staging, 3D floor plans, and custom agent branding.
            </p>
          </div>

          {/* Combinations examples grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Walkthrough + AI Video Package', desc: 'Full 4K walkthrough combined with short 15-sec AI video reels.' },
              { title: 'Property Images + Virtual Staging', desc: 'Enhanced photography paired with virtual furniture staging.' },
              { title: 'Land Tour + Social Reels', desc: 'Aerial land boundaries with 9:16 vertical TikTok flyover edits.' },
              { title: '3D Visualization + Cinematic Film', desc: 'Interactive 3D floor plans coupled with orchestral video feature.' },
              { title: 'Multi-Property Campaign Suite', desc: 'Consistent visual branding across an entire portfolio or development.' },
              { title: 'Agent Branding Media Package', desc: 'Custom lower thirds, agent intro clips, and social templates.' }
            ].map((combo, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#161920] border border-white/10 space-y-2">
                <h4 className="text-sm font-bold text-[#D4AF37] font-serif">{combo.title}</h4>
                <p className="text-xs text-gray-300">{combo.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={() => onRequestDemo('Custom Property Media')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-bold hover:brightness-110 transition shadow-xl shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer text-sm"
            >
              <span>Request Custom Package</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>


      {/* Video Modal Preview */}
      {previewVideo && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-20 pb-20 md:pt-24 md:pb-12"
          onClick={() => setPreviewVideo(null)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="relative w-full max-w-3xl max-h-full flex flex-col rounded-2xl bg-[#0F1115] border border-[#D4AF37]/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-4 py-3 flex items-center justify-between border-b border-white/10 bg-[#0B0D10]">
              <h3 className="text-base font-bold text-white font-serif truncate">{previewVideo.title}</h3>
              <button
                type="button"
                onClick={() => setPreviewVideo(null)}
                className="p-2 rounded-lg bg-[#161920] text-gray-200 hover:bg-[#D4AF37] hover:text-black border border-white/10 cursor-pointer transition-colors"
                aria-label="Close video preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto em-modal-scroll p-3 sm:p-4">
              <CinematicVideoPlayer
                title={previewVideo.title}
                poster={previewVideo.poster}
                autoPlay
                initialMuted={false}
                isExpandedModal
              />
            </div>

            <div className="shrink-0 px-4 py-3 border-t border-white/10 bg-[#0B0D10] flex items-center justify-between text-xs text-gray-400">
              <span>EstateMotion Production Quality</span>
              <button
                type="button"
                onClick={() => {
                  setPreviewVideo(null);
                  onRequestDemo(previewVideo.title);
                }}
                className="px-4 py-2 rounded-full bg-[#D4AF37] text-black font-bold text-xs cursor-pointer"
              >
                Request Similar Video
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
