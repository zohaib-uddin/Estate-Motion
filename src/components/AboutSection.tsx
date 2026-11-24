import React from 'react';
import { Sparkles, Video, Eye, Award, CheckCircle } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0F1115] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE ESTATEMOTION PHILOSOPHY</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              "Turn Every Property <br />
              <span className="font-serif-editorial italic font-normal text-[#D4AF37]">
                Into a Story."
              </span>
            </h2>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              EstateMotion was founded on a simple truth: in today’s digital real estate market, buyers and guests make emotional decisions in seconds. A static property photo is no longer enough to capture attention or command premium market value.
            </p>

            <p className="text-gray-400 text-sm leading-relaxed">
              We combine Hollywood-grade cinematic composition, 4K drone cinematography, and proprietary AI spatial walkthrough synthesis to present every residence, land parcel, or short-term rental with maximum prestige and clarity.
            </p>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { title: 'Cinematic Precision', desc: '4K color grading & spatial motion smooth as a steadicam.' },
                { title: 'AI-Powered Speed', desc: 'Delivering virtual staging & video in as fast as 24 hours.' },
                { title: 'US Market Focus', desc: 'Visual styles tailored for American residential & luxury buyers.' },
                { title: 'No Subscription Lock', desc: 'Transparent pay-per-property or custom brokerage billing.' }
              ].map((val, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#161920] border border-white/5">
                  <div className="flex items-center gap-2 text-white font-bold text-sm mb-1">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-gray-400 text-xs">{val.desc}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#161920]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="EstateMotion Property Media Studio"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />

              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/90 backdrop-blur-md border border-[#D4AF37]/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#D4AF37]">
                  <span>ESTATEMOTION IMPACT</span>
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-2xl font-extrabold text-white">
                  3.2x Higher Click-Through Rate
                </div>
                <p className="text-gray-400 text-xs">
                  Listings with EstateMotion cinematic walkthroughs and AI virtual staging generate significantly more buyer inquiry leads on MLS, Zillow & Airbnb.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
