import React from 'react';
import { CTA_BACKGROUND_IMAGE } from '../data/mockData';
import { Sparkles, ArrowRight, Mail, PhoneCall } from 'lucide-react';

interface FinalCtaBannerProps {
  onRequestDemo: () => void;
  onContactClick: () => void;
}

export const FinalCtaBanner: React.FC<FinalCtaBannerProps> = ({ onRequestDemo, onContactClick }) => {
  return (
    <section className="py-24 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      {/* Background Image with Dark Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={CTA_BACKGROUND_IMAGE}
          alt="Luxury Property Twilight View"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mx-auto">
          <Sparkles className="w-4 h-4" />
          <span>Elevate Your Listing Today</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Ready to Make Your Property Stand Out with{' '}
          <span className="gold-gradient-text block mt-2">Cinematic AI Motion?</span>
        </h2>

        <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Join leading US real estate agents, luxury brokers, and short-term rental hosts who trust EstateMotion for cinema-grade property videos and high-converting visual media kits.
        </p>

        {/* Dual CTAs */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onRequestDemo}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition shadow-2xl shadow-amber-500/25 flex items-center gap-3 cursor-pointer text-base"
          >
            <span>Request a Property Demo</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition flex items-center gap-3 cursor-pointer text-base backdrop-blur-md"
          >
            <Mail className="w-5 h-5 text-amber-400" />
            <span>Contact Agency Team</span>
          </button>
        </div>

        {/* Sub-text info */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Fast 24–48 Hour Turnaround</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>No Hidden Subscriptions</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Full MLS & Commercial Rights</span>
          </div>
        </div>
      </div>
    </section>
  );
};
