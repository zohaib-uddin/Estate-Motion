import React from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, ArrowRight, Quote } from 'lucide-react';
import { LOCAL_ASSETS } from '../data/assets';
import { MobilePeekCarousel } from './MobilePeekCarousel';

interface TestimonialSectionProps {
  onRequestDemo: () => void;
}

interface ClientReview {
  id: string;
  name: string;
  role: 'Real Estate Agent' | 'Junior Agent' | 'Property Seller' | 'Home Buyer';
  location: string;
  rating: number;
  headline: string;
  message: string;
  avatar: string;
}

const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Marcus Vance',
    role: 'Real Estate Agent',
    location: 'Seattle, WA',
    rating: 5,
    headline: '15-Hour Walkthrough Helped Win & Sell a $1.4M Listing',
    message:
      'EstateMotion turned our standard listing photos into a smooth 4K walkthrough with licensed sound in 12 to 15 hours. Showings doubled during the very first weekend.',
    avatar: LOCAL_ASSETS.reviewerAgentMarcus,
  },
  {
    id: 'rev-2',
    name: 'Sarah Jenson',
    role: 'Junior Agent',
    location: 'Austin, TX',
    rating: 5,
    headline: 'Gave My First Solo Listings Luxury-Tier Presentation',
    message:
      'As a junior agent competing against established teams, having EstateMotion’s 4K walkthroughs and 9:16 vertical reels made sellers trust my marketing immediately.',
    avatar: LOCAL_ASSETS.reviewerJuniorAgent,
  },
  {
    id: 'rev-3',
    name: 'Daniel Whitfield',
    role: 'Property Seller',
    location: 'Scottsdale, AZ',
    rating: 5,
    headline: 'Out-of-State Offers Within Days of Launch',
    message:
      'Our property sat with plain photos for weeks. Once we upgraded to an EstateMotion twilight video tour and virtual staging, buyers felt the space right away.',
    avatar: LOCAL_ASSETS.reviewerPropertySeller,
  },
  {
    id: 'rev-4',
    name: 'Claire Bennett',
    role: 'Home Buyer',
    location: 'Bellevue, WA',
    rating: 5,
    headline: 'Crystal-Clear Flow Before Flying In for a Tour',
    message:
      'Buying from across the country is stressful when you only see wide-angle stills. The EstateMotion walkthrough video showed every room transition honestly and clearly.',
    avatar: LOCAL_ASSETS.reviewerHomeBuyer,
  },
];

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({ onRequestDemo }) => {
  return (
    <section
      id="reviews"
      onContextMenu={(e) => e.preventDefault()}
      className="py-10 sm:py-20 lg:py-24 bg-[#0B0D10]/82 text-white relative border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3 mb-6 sm:mb-14"
        >
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Client Reviews
          </span>
          <h2
            className="text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Trusted by Agents, <span className="text-[#D4AF37]">Sellers &amp; Buyers</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base">
            Real feedback from real estate agents, junior agents, homeowners, and buyers using EstateMotion property walkthroughs and staging.
          </p>
        </motion.div>

        {/* Reviews Carousel on Mobile / 4-Col Grid on Desktop */}
        <MobilePeekCarousel
          initialIndex={1}
          desktopGridClassName="grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          itemLabel="Swipe or tap arrows for reviews"
        >
          {CLIENT_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#13161C]/95 border border-white/10 hover:border-[#D4AF37]/45 p-4 sm:p-6 rounded-xl sm:rounded-2xl flex flex-col justify-between space-y-4 sm:space-y-5 transition-colors"
            >
              <div className="space-y-2.5 sm:space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#D4AF37]" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#D4AF37]" />
                    ))}
                  </div>
                  <Quote className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]/45" />
                </div>

                <h3 className="text-xs sm:text-base font-bold text-white leading-snug">
                  &ldquo;{review.headline}&rdquo;
                </h3>

                <p className="text-gray-300 text-[11px] sm:text-sm leading-relaxed">
                  {review.message}
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-white/10 flex items-center gap-2.5 sm:gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  draggable={false}
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border border-[#D4AF37]/40 shrink-0"
                />
                <div className="min-w-0">
                  <strong className="text-white text-xs sm:text-sm font-bold block truncate">
                    {review.name}
                  </strong>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-[#D4AF37] block">
                    {review.role}
                  </span>
                  <span className="text-[10px] text-gray-400 block truncate">
                    {review.location}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </MobilePeekCarousel>

        {/* Agency Guarantee Box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-12 p-4 sm:p-8 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-[#D4AF37]/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6"
        >
          <div className="flex items-start sm:items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h4 className="text-sm sm:text-lg font-bold text-white">
                100% Satisfaction &amp; Revision Guarantee
              </h4>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                Every walkthrough and virtual staging project includes tailored pacing, licensed sound, and crisp branding polish.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestDemo}
            className="w-full md:w-auto px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold transition-colors flex items-center justify-center gap-2 text-xs uppercase tracking-wider shrink-0 cursor-pointer"
          >
            <span>Start Your Listing Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
