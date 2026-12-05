import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Video,
  Clock,
  Sliders,
  Compass,
  Smartphone,
  Moon,
  Box,
  HelpCircle,
  X,
} from 'lucide-react';
import { NavTab } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { SEOHead } from './SEOHead';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { LOCAL_ASSETS } from '../data/assets';
import { CinematicVideoPlayer } from './CinematicVideoPlayer';
import { ProjectCoverMedia } from './portfolio/ProjectCoverMedia';

export interface ServiceDetailConfig {
  slug: string;
  title: string;
  seoTitle: string;
  metaDesc: string;
  subtitle: string;
  heroImage: string;
  icon: React.ElementType;
  turnaround: string;
  idealFor: string;
  deliverables: string[];
  overview: string;
  approach: string;
  whyChooseUs: string[];
  faqs: { q: string; a: string }[];
  categoryFilter: string;
}

export const SERVICE_DETAILS_MAP: Record<string, ServiceDetailConfig> = {
  'property-walkthroughs': {
    slug: 'property-walkthroughs',
    title: 'Property Walkthroughs & Video Tours',
    seoTitle: 'Real Estate Property Walkthrough Videos ($200/Property) | EstateMotion',
    metaDesc:
      '4K Ultra HD cinematic property walkthroughs starting at $200/property to guide prospective buyers through residential listings and luxury estates.',
    subtitle: 'Motion-Synthesized 4K Walkthroughs Starting at $200 / Property',
    heroImage: LOCAL_ASSETS.luxuryVillaTwilight,
    icon: Video,
    turnaround: '12–15 Hours',
    idealFor: 'Residential Listings, Luxury Estates, Model Homes, New Construction',
    deliverables: [
      '1x 60s 4K Ultra HD Widescreen Walkthrough (16:9)',
      '1x Vertical Social Reel (9:16) with Captions',
      'Licensed Cinematic Soundtrack',
      'Custom Agent Lower-Third Branding',
      'MLS & Zillow Compliant Unbranded Versions',
    ],
    overview:
      'EstateMotion Property Walkthroughs generate a continuous, fluid camera motion that conveys room layout, architectural flow, and exterior living spaces.',
    approach:
      'We apply spatial depth mapping, lighting temperature stabilization, and rhythmic editing synchronized to licensed instrumental soundtracks.',
    whyChooseUs: [
      'Flat $200 per property starting price with zero hidden subscriptions',
      '12–15 hour delivery formatted for MLS and social feeds',
      'Includes both 16:9 widescreen and 9:16 vertical social formats',
    ],
    faqs: [
      {
        q: 'Can I provide existing photos or video clips?',
        a: 'Yes. Upload camera photos, phone clips, or drone shots and our engine turns them into a cohesive 4K walkthrough.',
      },
      {
        q: 'Is the final video formatted for MLS?',
        a: 'Yes. Every order includes an unbranded MLS-compliant export and a branded social version.',
      },
    ],
    categoryFilter: 'Walkthrough',
  },
  'ai-property-videos': {
    slug: 'ai-property-videos',
    title: 'AI Real Estate Property Videos',
    seoTitle: 'AI Real Estate Property Videos | EstateMotion',
    metaDesc:
      'Generate high-impact property video showcases from existing photography using neural spatial motion synthesis.',
    subtitle: 'AI-Generated Motion Visuals for Instant Listing Impact',
    heroImage: LOCAL_ASSETS.modernLivingStaged,
    icon: Sparkles,
    turnaround: '12–15 Hours',
    idealFor: 'Realtors, Remote Listings, Fast Market Turnarounds',
    deliverables: [
      '1x AI Motion Video Showcase (4K 16:9)',
      'AI Lighting & Twilight Enhancement',
      'Custom Music Selection & Agent Overlay',
      '1x 9:16 Short Teaser Clip',
    ],
    overview:
      'Our AI Property Video service uses neural spatial synthesis to convert static property photos into continuous, cinematic video motion.',
    approach:
      'Depth-aware models estimate room geometry and synthesize smooth camera dollies and atmospheric light transitions.',
    whyChooseUs: [
      'Fast 12–15 hour turnaround starting at $200/property',
      'Zero reshoots required when using existing photos',
      'Higher click-through rates across social feeds and listing portals',
    ],
    faqs: [
      {
        q: 'How many photos are needed?',
        a: '10–15 high-resolution photos covering key interior rooms and exteriors is ideal.',
      },
    ],
    categoryFilter: 'AI Visuals',
  },
  'land-tours': {
    slug: 'land-tours',
    title: 'Land & Acreage Tour Videos',
    seoTitle: 'Land & Acreage Tour Videos | EstateMotion',
    metaDesc:
      'Showcase acreage boundaries, topographical contours, and surrounding view corridors with digital aerial land tour videos.',
    subtitle: 'Digital Boundary Line Graphics & Topographical Aerial Flyovers',
    heroImage: LOCAL_ASSETS.aerialRanchLand,
    icon: Compass,
    turnaround: '12–15 Hours',
    idealFor: 'Land Brokers, Ranches, Acreage Parcels, Development Sites',
    deliverables: [
      '1x Aerial Flyover Video with Digital Property Line Overlays',
      'Topographical Elevation & Viewpoint Graphics',
      '3x High-Altitude Drone Stills',
      'Social Media Clip Crop',
    ],
    overview:
      'Selling acreage requires showing boundaries, access roads, and view corridors clearly with crisp vector lines over drone imagery.',
    approach:
      'We align county GIS parcel boundaries with aerial perspectives for clear graphic overlays that track smoothly with flight motion.',
    whyChooseUs: [
      'Eliminates buyer confusion on parcel dimensions',
      'Ideal for remote land investors',
      'Crisp vector graphics and elevation callouts',
    ],
    faqs: [
      {
        q: 'How accurate are the digital property line overlays?',
        a: 'Overlays are aligned using county GIS maps and survey plat drawings for clear illustrative visualization.',
      },
    ],
    categoryFilter: 'Land',
  },
  '3d-visualization': {
    slug: '3d-visualization',
    title: '3D Property & Layout Visualization',
    seoTitle: 'Real Estate 3D Visualization Services | EstateMotion',
    metaDesc:
      'Interactive 3D isometric floor plan renders and spatial visualization for developments and complex multi-level homes.',
    subtitle: 'Interactive 3D Dimensional Renders & Spatial Floor Plans',
    heroImage: LOCAL_ASSETS.modernLivingStaged,
    icon: Box,
    turnaround: '12–15 Hours',
    idealFor: 'Unbuilt Developments, Multi-Level Homes, Out-of-State Buyers',
    deliverables: [
      '3D Isometric Floor Plan Renders',
      '2D Dimensioned Floorplan PDF Export',
      'Interactive Web Viewer Link',
      'Print-Ready Brochure Files',
    ],
    overview:
      'Give remote buyers instant clarity on room dimensions, circulation, and layout with 3D isometric architectural models.',
    approach:
      'We convert 2D floor plans or sketches into textured 3D dimensional visuals with clear room labeling.',
    whyChooseUs: [
      'Clarifies floor flow before physical showings',
      'Print and web ready formats included',
      'Fast 12–15h production turnaround',
    ],
    faqs: [
      {
        q: 'What input files are required for 3D floorplans?',
        a: 'Any 2D blueprint, marketing sketch, or laser floor plan works.',
      },
    ],
    categoryFilter: '3D',
  },
  'virtual-staging': {
    slug: 'virtual-staging',
    title: 'Virtual Staging & Image Enhancement',
    seoTitle: 'Virtual Staging & Property Visualization | EstateMotion',
    metaDesc:
      'Transform vacant rooms into modern furnished luxury interiors with photorealistic AI virtual staging.',
    subtitle: 'Generative Interior Staging & Day-to-Dusk Conversions',
    heroImage: LOCAL_ASSETS.modernLivingStaged,
    icon: Sliders,
    turnaround: '12–15 Hours',
    idealFor: 'Vacant Homes, Fixer-Uppers, Model Units, Rental Listings',
    deliverables: [
      'High-Res Virtually Staged Room Images',
      'Day-to-Dusk Virtual Twilight Conversions',
      'Sky Replacement & De-cluttering',
      'Multiple Interior Style Options',
    ],
    overview:
      'Populate empty rooms with curated designer furniture, warm shadows, and realistic textures while keeping structural proportions exact.',
    approach:
      'Architectural fidelity preservation combined with matched directional lighting ensures natural, trustworthy staging results.',
    whyChooseUs: [
      'Fraction of the cost of physical furniture staging',
      'Delivered in 12 to 15 hours',
      'Increases buyer inquiries on vacant listings',
    ],
    faqs: [
      {
        q: 'Can I choose the design style?',
        a: 'Yes—Modern Minimalist, Scandinavian, Contemporary Luxury, or Coastal styles are available.',
      },
    ],
    categoryFilter: 'Virtual Staging',
  },
  'property-images': {
    slug: 'property-images',
    title: 'AI & Enhanced Property Images',
    seoTitle: 'Day-to-Dusk Twilight & Property Image Enhancement | EstateMotion',
    metaDesc:
      'Day-to-dusk twilight conversions, HDR lighting correction, sky replacement, and lawn touch-ups.',
    subtitle: 'Virtual Twilight Conversions & HDR Light Enhancements',
    heroImage: LOCAL_ASSETS.luxuryVillaTwilight,
    icon: Moon,
    turnaround: '12–15 Hours',
    idealFor: 'MLS Hero Cover Photos, Marketing Materials, Social Carousels',
    deliverables: [
      'Virtual Twilight Day-to-Dusk Conversions',
      'HDR Tone Balancing & Exposure Correction',
      'Lawn Greening & Object Removal',
      'Warm Interior Window Illumination',
    ],
    overview:
      'Transform overcast midday photos into glowing twilight hero cover shots that stop buyers scrolling on MLS and Zillow.',
    approach:
      'Balanced dusk sky gradients, accurate exterior window glow, and natural reflection grading.',
    whyChooseUs: [
      'Boosts primary cover thumbnail click-through rate',
      'Fast 12–15 hour delivery',
      'Natural, architectural color balance',
    ],
    faqs: [
      {
        q: 'Will the twilight conversion look realistic?',
        a: 'Yes. We balance window light warmth and ambient reflections to look naturally photographed at dusk.',
      },
    ],
    categoryFilter: 'AI Visuals',
  },
  'social-media-content': {
    slug: 'social-media-content',
    title: 'Social Media Property Content (9:16)',
    seoTitle: 'Real Estate Social Media Reels (9:16) | EstateMotion',
    metaDesc:
      'Vertical 9:16 property reels tailored for Instagram, TikTok, and YouTube Shorts.',
    subtitle: 'Fast-Paced Vertical 9:16 Reels for Instagram, TikTok & Shorts',
    heroImage: LOCAL_ASSETS.coastalAirbnbPool,
    icon: Smartphone,
    turnaround: '12–15 Hours',
    idealFor: 'Social-First Realtors, Airbnb Hosts, Viral Property Teasers',
    deliverables: [
      '1x 15–30s Vertical Reel (9:16)',
      'Animated Captions & Lower Thirds',
      'Beat-Synced Licensed Audio',
      'Agent Contact Endscreen Branding',
    ],
    overview:
      'Short-form vertical reels edited with crisp transitions, captions, and rhythmic music designed to hook mobile viewers.',
    approach:
      'Vertical reframing, fast-paced opening hooks, and clean typographic overlays built for social discovery.',
    whyChooseUs: [
      'Tailored for mobile-first vertical algorithms',
      'Included with every $200 Walkthrough package',
      'Commercial music license included',
    ],
    faqs: [
      {
        q: 'Are audio licenses included?',
        a: 'Yes, royalty-free commercial audio tracks are included for social distribution.',
      },
    ],
    categoryFilter: 'Social Reels',
  },
};

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (tab: NavTab, subSlug?: string) => void;
  onOpenDemoModal: (serviceName?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenDemoModal,
}) => {
  const config = SERVICE_DETAILS_MAP[slug] || SERVICE_DETAILS_MAP['property-walkthroughs'];
  const Icon = config.icon;
  const [theaterOpen, setTheaterOpen] = useState(false);

  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) =>
      p.categoryGroup === config.categoryFilter ||
      p.tags.includes(config.categoryFilter) ||
      p.category.includes(config.categoryFilter)
  ).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: config.title,
    provider: {
      '@type': 'Organization',
      name: 'EstateMotion',
      url: 'https://estatemotion.com',
    },
    description: config.metaDesc,
    serviceType: config.title,
    areaServed: 'International',
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10]/74 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title={config.seoTitle}
        description={config.metaDesc}
        canonicalUrl={`https://estatemotion.com/services/${config.slug}`}
        ogImage={config.heroImage}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: 'Services', tab: 'services' }, { label: config.title }]}
          onNavigate={onNavigate}
        />

        {/* Hero + Playable Preview */}
        <section className="rounded-3xl overflow-hidden border border-white/10 mb-16 bg-[#13161C] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0D10] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
                <Icon className="w-3.5 h-3.5" />
                <span>{config.turnaround} Turnaround</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                {config.title}
              </h1>

              <p className="text-base sm:text-lg text-[#D4AF37] font-semibold">{config.subtitle}</p>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">{config.overview}</p>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDemoModal(config.title)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Demo ($200+)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0B0D10] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  View Per-Property Pricing
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D10]">
              <CinematicVideoPlayer
                title={config.title}
                poster={config.heroImage}
                slides={[config.heroImage, LOCAL_ASSETS.luxuryVillaTwilight, LOCAL_ASSETS.modernLivingStaged]}
                autoPlay
                initialMuted
                onExpandClick={() => setTheaterOpen(true)}
              />
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="my-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Included Deliverables</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {config.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#13161C] p-5 rounded-2xl border border-white/10 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-[#F3F4F6]">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {(config.slug === 'virtual-staging' ||
          config.slug === 'property-images' ||
          config.slug === 'ai-property-videos') && (
          <section className="my-14">
            <BeforeAfterSlider />
          </section>
        )}

        {/* Approach & FAQs */}
        <section className="my-14 bg-[#13161C] rounded-3xl p-6 sm:p-10 border border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
              Production Approach
            </span>
            <h2 className="text-2xl font-bold text-white">Why Choose {config.title}</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">{config.approach}</p>
            <div className="space-y-2 pt-2">
              {config.whyChooseUs.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-[#F3F4F6]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#D4AF37]">
              <HelpCircle className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Service FAQs</span>
            </div>
            {config.faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#0B0D10] p-4 rounded-xl border border-white/10 space-y-1">
                <h3 className="text-sm font-bold text-white">{faq.q}</h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="my-14">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Related Examples</h2>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onNavigate('portfolio', p.slug)}
                  className="bg-[#13161C] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer group"
                >
                  <div className="aspect-video relative overflow-hidden bg-black">
                    <ProjectCoverMedia
                      thumbnail={p.thumbnail}
                      videoUrl={p.videoUrl}
                      videoSourceType={p.videoSourceType}
                      alt={p.title}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] line-clamp-2">{p.shortDesc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {theaterOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-20 pb-20 md:pt-24 md:pb-12"
          onClick={() => setTheaterOpen(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="max-w-4xl w-full max-h-full flex flex-col bg-[#13161C] rounded-2xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-5 py-3.5 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-white truncate">{config.title}</span>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                className="p-2 rounded-lg bg-white/10 text-gray-200 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto em-modal-scroll p-2 sm:p-4 bg-[#0B0D10]">
              <CinematicVideoPlayer
                title={config.title}
                poster={config.heroImage}
                slides={[config.heroImage, LOCAL_ASSETS.luxuryVillaTwilight, LOCAL_ASSETS.modernLivingStaged]}
                autoPlay
                initialMuted={false}
                isExpandedModal
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
