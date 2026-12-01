import React from 'react';
import { Building2, Home, MapPin, Crown, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AudienceShowcasesProps {
  onRequestDemo: (targetAudience: string) => void;
}

export const AudienceShowcases: React.FC<AudienceShowcasesProps> = ({ onRequestDemo }) => {
  return (
    <div className="space-y-20 py-16 bg-[#0B0D10]/72 border-t border-white/10">

      {/* Target Audiences Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <span>TAILORED SOLUTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            Solutions Built for Your Market
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Whether you represent luxury homeowners, manage short-term rentals, or sell vast land parcels, our media formats are built for your target audience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Agent Card */}
          <div className="bg-[#0F1115] rounded-2xl border border-white/10 p-6 space-y-5 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#161920] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-serif">For Real Estate Agents</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Win more listing presentations with repeatable 24-hour video walkthrough packages, custom lower-third agent branding, and social reel cuts for Instagram lead gen.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 pt-2 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>24-Hour Express MLS Media Turnaround</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Custom Agent Bio & Contact Branding</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Multi-listing Volume Discounts</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onRequestDemo('Real Estate Agents')}
              className="w-full py-3 rounded-xl bg-[#161920] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <span>Agent Media Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Airbnb Card */}
          <div className="bg-[#0F1115] rounded-2xl border border-white/10 p-6 space-y-5 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#161920] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-serif">Airbnb & Short-Term Rentals</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Maximize click-through rates and average daily rates (ADR) on Airbnb & VRBO by showcasing living spaces, pools, hot tubs, outdoor lounges, and local experience highlights.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 pt-2 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Amenity Focus Reels (Pool, Views, Spa)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Airbnb Search Cover Image Enhancements</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Host Guide & Guest Welcome Assets</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onRequestDemo('Airbnb & Short-Term Rentals')}
              className="w-full py-3 rounded-xl bg-[#161920] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <span>Airbnb Media Solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Land Card */}
          <div className="bg-[#0F1115] rounded-2xl border border-white/10 p-6 space-y-5 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#161920] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-serif">Land & Acreage Sellers</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Highlight acreage scale, surrounding mountain or water views, access roads, and topographical contours with aerial flyovers and boundary line graphics.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 pt-2 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Aerial Boundary Line Overlays</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Topography & Access Road Markers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Out-of-state Buyer Video Presentations</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onRequestDemo('Land & Acreage Sellers')}
              className="w-full py-3 rounded-xl bg-[#161920] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold border border-white/10 hover:border-[#D4AF37] transition flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <span>Land Tour Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* FULL-WIDTH CINEMATIC LUXURY PROPERTY BANNER */}
      <div className="relative py-20 bg-cover bg-center overflow-hidden border-y border-[#D4AF37]/30" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2000&q=85")' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/90 to-[#0B0D10]/80" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold">
              <Crown className="w-3.5 h-3.5" />
              <span>LUXURY ESTATES ($1M+)</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
              Cinematic Storytelling for Luxury Estates
            </h2>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
              High-net-worth buyers expect emotional impact. EstateMotion crafts Hollywood-grade property feature films with orchestral scores, twilight drone aesthetics, and 4K macro detail shots.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              onClick={() => onRequestDemo('Luxury Estate ($1M+)')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-bold hover:brightness-110 transition shadow-2xl shadow-[#D4AF37]/30 flex items-center gap-2 cursor-pointer text-sm"
            >
              <span>Request Luxury Estate Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
