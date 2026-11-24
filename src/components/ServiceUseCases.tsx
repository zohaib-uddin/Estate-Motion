import React from 'react';
import { LayoutGrid, Home, Smartphone, Globe, Presentation, TrendingUp } from 'lucide-react';

export const ServiceUseCases: React.FC = () => {
  const USE_CASES = [
    {
      title: 'Property Listings',
      desc: 'Embed walkthroughs and high-res visuals directly into MLS, Zillow, Realtor.com, and Redfin feeds.',
      icon: LayoutGrid
    },
    {
      title: 'Airbnb & Vacation Rentals',
      desc: 'Differentiate your stay on Airbnb and VRBO to increase occupancy rates and nightly booking rates.',
      icon: Home
    },
    {
      title: 'Social Media Campaigns',
      desc: 'Drive viral organic reach on Instagram Reels, TikTok, and YouTube Shorts with vertical 9:16 edits.',
      icon: Smartphone
    },
    {
      title: 'Agent Websites & Landing Pages',
      desc: 'Elevate your personal brand with full-width video headers and interactive property portfolios.',
      icon: Globe
    },
    {
      title: 'Listing Presentations',
      desc: 'Win more seller listings by showing homeowners your premium cinematic marketing production suite.',
      icon: Presentation
    },
    {
      title: 'Investor & Buyer Deck Marketing',
      desc: 'Present commercial, land, or multi-family properties to remote accredited real estate investors.',
      icon: TrendingUp
    }
  ];

  return (
    <section className="py-20 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <span>MULTI-CHANNEL DISTRIBUTION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            WHERE YOUR CONTENT CAN WORK
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            EstateMotion property media assets are delivered pre-formatted for every major real estate marketing channel.
          </p>
        </div>

        {/* Use Cases Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((uc, idx) => {
            const Icon = uc.icon;
            return (
              <div
                key={idx}
                className="bg-[#161920] p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-serif">{uc.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{uc.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
