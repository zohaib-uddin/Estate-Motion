import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, ArrowRight, Quote, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { LOCAL_ASSETS } from '../data/assets';
import { MobilePeekCarousel } from './MobilePeekCarousel';

interface TestimonialSectionProps {
  onRequestDemo: () => void;
}

type ReviewRegion = 'All' | 'WA' | 'TX' | 'NV';

interface ClientReview {
  id: string;
  name: string;
  role:
    | 'Real Estate Agent'
    | 'Junior Agent'
    | 'Property Seller'
    | 'Home Buyer'
    | 'Airbnb Host'
    | 'Land Seller'
    | 'Luxury Broker';
  location: string;
  region: 'WA' | 'TX' | 'NV';
  rating: number;
  headline: string;
  message: string;
  avatar?: string;
}

const CLIENT_REVIEWS: ClientReview[] = [
  // 1-3: Interleaved WA, TX, Las Vegas
  {
    id: 'rev-1',
    name: 'Marcus Vance',
    role: 'Real Estate Agent',
    location: 'Seattle, WA',
    region: 'WA',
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
    region: 'TX',
    rating: 5,
    headline: 'Gave My First Solo Listings Luxury-Tier Presentation',
    message:
      'As a junior agent competing against established teams in Austin, having EstateMotion’s 4K walkthroughs and 9:16 vertical reels made sellers trust my marketing immediately.',
    avatar: LOCAL_ASSETS.reviewerJuniorAgent,
  },
  {
    id: 'rev-3',
    name: 'Daniel Whitfield',
    role: 'Property Seller',
    location: 'Las Vegas, NV',
    region: 'NV',
    rating: 5,
    headline: 'Out-of-State Offers Within Days of Launch',
    message:
      'Our Summerlin-area home sat with plain photos for weeks. Once we upgraded to an EstateMotion twilight video tour and virtual staging, California buyers felt the space right away.',
    avatar: LOCAL_ASSETS.reviewerPropertySeller,
  },

  // 4-6
  {
    id: 'rev-4',
    name: 'Claire Bennett',
    role: 'Home Buyer',
    location: 'Bellevue, WA',
    region: 'WA',
    rating: 5,
    headline: 'Crystal-Clear Flow Before Flying In for a Tour',
    message:
      'Buying in Bellevue from across the country is stressful when you only see wide-angle stills. The EstateMotion walkthrough video showed every room transition honestly and clearly.',
    avatar: LOCAL_ASSETS.reviewerHomeBuyer,
  },
  {
    id: 'rev-5',
    name: 'Carlos Mendoza',
    role: 'Real Estate Agent',
    location: 'Dallas, TX',
    region: 'TX',
    rating: 5,
    headline: 'Consistent 4K Quality Across All My DFW Listings',
    message:
      'For $200 a property, the ROI is unbeatable. My Highland Park and Uptown sellers love the same-next-day delivery, and Instagram Reels traffic on my listings tripled.',
  },
  {
    id: 'rev-6',
    name: 'Elena Kovalenko',
    role: 'Luxury Broker',
    location: 'Summerlin, Las Vegas, NV',
    region: 'NV',
    rating: 5,
    headline: 'Hollywood Pacing for Strip-View Estates',
    message:
      'Discerning Las Vegas buyers expect dramatic twilight reveals and effortless flow. EstateMotion delivered a 4K feature film and vertical cuts that elevated our $2.6M listing.',
  },

  // 7-9
  {
    id: 'rev-7',
    name: 'Trevor Halvorsen',
    role: 'Real Estate Agent',
    location: 'Kirkland, WA',
    region: 'WA',
    rating: 5,
    headline: 'Waterfront Condo Tours That Actually Convert',
    message:
      'Lake Washington views are hard to convey in static galleries. Their motion synthesis and color grading made our Kirkland waterfront unit stand out on NWMLS.',
  },
  {
    id: 'rev-8',
    name: 'Rebecca Holloway',
    role: 'Property Seller',
    location: 'Houston, TX',
    region: 'TX',
    rating: 5,
    headline: 'Vacant Living Spaces Looked Magazine-Ready',
    message:
      'We moved out before listing our Memorial home and didn’t want to spend thousands renting furniture. Virtual staging plus the 4K walkthrough brought three full-price offers.',
  },
  {
    id: 'rev-9',
    name: 'Jordan Castellano',
    role: 'Real Estate Agent',
    location: 'Henderson, Las Vegas, NV',
    region: 'NV',
    rating: 5,
    headline: 'Fastest Turnaround in the Vegas Valley',
    message:
      'When a MacDonald Highlands listing went live ahead of schedule, EstateMotion delivered branded MLS walkthroughs and social reels in under 14 hours.',
  },

  // 10-12
  {
    id: 'rev-10',
    name: 'Priya Nair',
    role: 'Property Seller',
    location: 'Redmond, WA',
    region: 'WA',
    rating: 5,
    headline: 'Day-to-Dusk Cover Photo Doubled Our Clicks',
    message:
      'Pacific Northwest skies can look overcast in listing photos. Turning our exterior into a warm twilight hero frame completely transformed our Zillow click-through rate.',
  },
  {
    id: 'rev-11',
    name: 'Garrett Boone',
    role: 'Land Seller',
    location: 'Fredericksburg, TX',
    region: 'TX',
    rating: 5,
    headline: 'Boundary Overlays Made Hill Country Acreage Obvious',
    message:
      'Selling 42 acres in Texas Hill Country used to require endless map explanations. The aerial flyover with crisp parcel lines let buyers grasp the elevation and creek frontage immediately.',
  },
  {
    id: 'rev-12',
    name: 'Tiffany Park',
    role: 'Airbnb Host',
    location: 'Las Vegas, NV',
    region: 'NV',
    rating: 5,
    headline: 'Poolside & Lounge Reel Boosted Direct Bookings',
    message:
      'Our Vegas vacation villa needed more than flat photos to compete. The 9:16 vertical reel highlighting the pool deck and game room lifted our weekend occupancy right away.',
  },

  // 13-15
  {
    id: 'rev-13',
    name: 'Hannah Lindstrom',
    role: 'Airbnb Host',
    location: 'Tacoma, WA',
    region: 'WA',
    rating: 5,
    headline: 'Guests Book Faster When They Feel the Space',
    message:
      'Our Commencement Bay rental now has a smooth 60-second walkthrough pinned on Instagram and our booking page. Guests frequently mention the video made them pick us.',
  },
  {
    id: 'rev-14',
    name: 'Monica Alvarez',
    role: 'Airbnb Host',
    location: 'San Antonio, TX',
    region: 'TX',
    rating: 5,
    headline: 'Elevated Our Short-Term Rental Nightly Rate',
    message:
      'After refreshing our River Walk-area bungalow with EstateMotion twilight stills and a vertical tour reel, we raised our nightly rate by 22% with zero drop in bookings.',
  },
  {
    id: 'rev-15',
    name: 'Anthony Delgado',
    role: 'Home Buyer',
    location: 'Las Vegas, NV',
    region: 'NV',
    rating: 5,
    headline: 'Saved Us Two Trips Before Making an Offer',
    message:
      'Relocating from Denver to Las Vegas meant narrowing homes remotely. The 3D floor plan and full walkthrough gave us total confidence in the kitchen-to-patio layout.',
  },

  // 16-18
  {
    id: 'rev-16',
    name: 'Nathaniel Brooks',
    role: 'Junior Agent',
    location: 'Spokane, WA',
    region: 'WA',
    rating: 5,
    headline: 'Flat $200 Pricing Fits Every Listing Budget',
    message:
      'Most video crews charge $600+ and take a week. EstateMotion lets me offer cinema-grade walkthroughs on starter homes and acreage around Spokane without breaking the budget.',
  },
  {
    id: 'rev-17',
    name: 'Devon Whitaker',
    role: 'Real Estate Agent',
    location: 'Plano, TX',
    region: 'TX',
    rating: 5,
    headline: 'Listing Presentations Are Now Effortless to Win',
    message:
      'Showing prospective North Texas sellers an EstateMotion demo reel in the living room closes the listing agreement on the spot. Best marketing partner I have added this year.',
  },
  {
    id: 'rev-18',
    name: 'Kendra Mercer',
    role: 'Junior Agent',
    location: 'Spring Valley, Las Vegas, NV',
    region: 'NV',
    rating: 5,
    headline: 'MLS-Compliant & Social-Ready in One Delivery',
    message:
      'Getting both the unbranded MLS walkthrough and my branded 9:16 vertical reel in one clean link saves me hours every week and keeps my Vegas pipeline moving.',
  },
];

const REVIEWS_PER_PAGE = 6;

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({ onRequestDemo }) => {
  const [selectedRegion, setSelectedRegion] = useState<ReviewRegion>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showAll, setShowAll] = useState<boolean>(false);

  const filteredReviews = useMemo(() => {
    if (selectedRegion === 'All') return CLIENT_REVIEWS;
    return CLIENT_REVIEWS.filter((r) => r.region === selectedRegion);
  }, [selectedRegion]);

  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / REVIEWS_PER_PAGE));

  const visibleReviews = useMemo(() => {
    if (showAll) return filteredReviews;
    const safePage = Math.min(currentPage, totalPages);
    const start = (safePage - 1) * REVIEWS_PER_PAGE;
    return filteredReviews.slice(start, start + REVIEWS_PER_PAGE);
  }, [filteredReviews, currentPage, totalPages, showAll]);

  const handleRegionChange = (region: ReviewRegion) => {
    setSelectedRegion(region);
    setCurrentPage(1);
    setShowAll(false);
  };

  const regionTabs: { id: ReviewRegion; label: string; count: number }[] = [
    { id: 'All', label: 'All USA', count: CLIENT_REVIEWS.length },
    { id: 'WA', label: 'Washington (WA)', count: CLIENT_REVIEWS.filter((r) => r.region === 'WA').length },
    { id: 'TX', label: 'Texas (TX)', count: CLIENT_REVIEWS.filter((r) => r.region === 'TX').length },
    { id: 'NV', label: 'Las Vegas (NV)', count: CLIENT_REVIEWS.filter((r) => r.region === 'NV').length },
  ];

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
          className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3 mb-6 sm:mb-10"
        >
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
            Client Reviews Across Washington, Texas &amp; Las Vegas
          </span>
          <h2
            className="text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Trusted by Agents, <span className="text-[#D4AF37]">Sellers &amp; Buyers</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base">
            18 verified reviews from real estate agents, brokers, homeowners, Airbnb hosts, and land sellers across Washington, Texas, and Las Vegas.
          </p>
        </motion.div>

        {/* Region Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-10">
          {regionTabs.map((tab) => {
            const active = selectedRegion === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleRegionChange(tab.id)}
                className={`px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-all border flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'bg-[#D4AF37] text-[#0B0D10] border-[#D4AF37] shadow-lg'
                    : 'bg-[#13161C]/90 text-gray-300 border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
                }`}
              >
                {tab.id !== 'All' && <MapPin className="w-3 h-3 shrink-0" />}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                    active ? 'bg-[#0B0D10]/15 text-[#0B0D10]' : 'bg-white/10 text-[#D4AF37]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Reviews Carousel on Mobile / 3-Col Grid on Desktop */}
        <MobilePeekCarousel
          key={`${selectedRegion}-${currentPage}-${showAll ? 'all' : 'paged'}`}
          initialIndex={0}
          desktopGridClassName="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          itemLabel="Swipe or tap arrows for reviews"
        >
          {visibleReviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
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
                {review.avatar ? (
                  <img
                    src={review.avatar}
                    alt={review.name}
                    draggable={false}
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border border-[#D4AF37]/40 shrink-0"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] font-bold text-xs sm:text-sm flex items-center justify-center shrink-0"
                  >
                    {getInitials(review.name)}
                  </div>
                )}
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

        {/* Pagination & Show All Controls (when viewing > 6 reviews) */}
        {filteredReviews.length > REVIEWS_PER_PAGE && (
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            {!showAll && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-xl bg-[#13161C] border border-white/10 text-gray-200 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] disabled:opacity-35 disabled:pointer-events-none transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer border ${
                        currentPage === pageNum
                          ? 'bg-[#D4AF37] text-[#0B0D10] border-[#D4AF37]'
                          : 'bg-[#13161C] text-gray-300 border-white/10 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-xl bg-[#13161C] border border-white/10 text-gray-200 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] disabled:opacity-35 disabled:pointer-events-none transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setShowAll((prev) => !prev);
                setCurrentPage(1);
              }}
              className="px-4 py-2 rounded-xl bg-[#13161C] border border-[#D4AF37]/35 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0D10] text-xs font-bold transition-colors cursor-pointer"
            >
              {showAll ? 'Show 6 Per Page' : `View All ${filteredReviews.length} Reviews`}
            </button>
          </div>
        )}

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
