import React from 'react';
import { Star, ShieldCheck, Award, MessageSquare, ArrowRight } from 'lucide-react';

interface TestimonialSectionProps {
  onRequestDemo: () => void;
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-24 bg-slate-950 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Client Satisfaction Guarantee</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Trusted by Top Real Estate Professionals
          </h2>
          <p className="text-slate-400 text-lg">
            We partner with listing agents, luxury realtors, Airbnb superhosts, and property managers across the US to elevate their listing visual marketing.
          </p>
        </div>

        {/* Commitment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl space-y-4 relative">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <h3 className="text-lg font-bold text-white font-serif">
              "24-Hour Express Delivery Saved My Listing Launch"
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "When I needed a high-end video walkthrough on short notice for a $1.2M Bellevue home, EstateMotion turned raw images into an incredible 4K video tour within 24 hours. The seller was blown away."
            </p>
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div>
                <strong className="text-white block font-sans">Marcus V.</strong>
                <span>Listing Specialist • Seattle, WA</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-amber-300">
                Verified Agent
              </span>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl space-y-4 relative">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <h3 className="text-lg font-bold text-white font-serif">
              "Airbnb Bookings Jumped Immediately"
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "The virtual twilight conversion and 15-second amenity reels made my Scottsdale rental stand out on the main search feed. Our weekend occupancy went up substantially."
            </p>
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div>
                <strong className="text-white block font-sans">Elena R.</strong>
                <span>Airbnb Superhost • Scottsdale, AZ</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-amber-300">
                Verified Host
              </span>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl space-y-4 relative">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <h3 className="text-lg font-bold text-white font-serif">
              "Perfect Boundary Line Overlays for Ranch Land"
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "Out-of-state buyers struggle to understand property lines on raw land listings. EstateMotion's aerial boundary video gave our 45-acre mountain ranch listing the exact clarity needed."
            </p>
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div>
                <strong className="text-white block font-sans">David K.</strong>
                <span>Land Broker • Aspen, CO</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-amber-300">
                Verified Broker
              </span>
            </div>
          </div>

        </div>

        {/* Agency Guarantee Box */}
        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-serif">
                100% Satisfaction & Revision Guarantee
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                We work closely with you on branding lower thirds, soundtrack preference, and color styling until your property media is flawless.
              </p>
            </div>
          </div>

          <button
            onClick={onRequestDemo}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition flex items-center gap-2 text-xs uppercase tracking-wider shrink-0 cursor-pointer"
          >
            <span>Start Your Listing Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
