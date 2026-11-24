import React from 'react';
import { Cpu, UserCheck, Sparkles, CheckCircle2, Film, ShieldCheck } from 'lucide-react';

interface AiHumanCreativeProps {
  onRequestDemo: () => void;
}

export const AiHumanCreative: React.FC<AiHumanCreativeProps> = ({ onRequestDemo }) => {
  return (
    <section className="py-24 bg-slate-950 text-white relative border-t border-slate-800 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technology + Artistry</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              AI Powered.{' '}
              <span className="gold-gradient-text block mt-1">Human Directed.</span>
            </h2>

            <p className="text-slate-300 text-base lg:text-lg leading-relaxed">
              Pure AI generation alone can often feel artificial or introduce spatial inaccuracies. That is why EstateMotion combines proprietary generative motion models with <strong className="text-white">senior creative film director oversight</strong>.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">AI Neural Engine</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Processes property geometry, spatial lighting, window glow, and depth maps to synthesize continuous camera pan movements at 60fps.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Human Creative Director Refinement</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Every frame is hand-checked by a professional colorist and video editor to ensure zero distortion, accurate scale, and emotional musical pacing.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3 text-sm text-emerald-400 font-semibold">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>100% Guaranteed Spatial Accuracy for Real Estate Listings</span>
            </div>
          </div>

          {/* Right Column: Visual Process Comparison */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 relative space-y-6">
              
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                    <Film className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif">The EstateMotion Standard</h3>
                    <p className="text-xs text-slate-400">What makes our property media different</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  Verified Quality
                </span>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Fluid Camera Physics:</strong> No jittery transitions; camera moves mimic professional gimbal steadicam tours.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Accurate Property Lines:</strong> Land and acreage boundaries overlaid accurately with GIS topographical data.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Realistic Staging & Lighting:</strong> Virtual furniture and ambient sunset glows match room scale and light sources.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Commercial Audio Licensing:</strong> Included cinematic music scored specifically to property pacing.</span>
                </li>
              </ul>

              <div className="pt-4 text-center">
                <button
                  onClick={onRequestDemo}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition cursor-pointer text-sm shadow-lg shadow-amber-500/10"
                >
                  See Demo Video Quality
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
