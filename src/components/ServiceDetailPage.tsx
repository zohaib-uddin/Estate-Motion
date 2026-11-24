import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Video, 
  Clock, 
  Sliders, 
  ShieldCheck, 
  Play, 
  Layers, 
  Building2, 
  Compass, 
  Smartphone, 
  Moon, 
  Box, 
  Award,
  ChevronRight,
  HelpCircle
} from 'lucide-react';
import { NavTab } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { SEOHead } from './SEOHead';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { trackEvent } from '../utils/analytics';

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
    seoTitle: 'Real Estate Property Walkthrough Videos | EstateMotion',
    metaDesc: '4K Ultra HD cinematic property walkthroughs designed to guide prospective buyers through luxury estates and residential listings.',
    subtitle: 'Seamless, Motion-Synthesized 4K Cinematic Walkthroughs',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    icon: Video,
    turnaround: '24–48 Hours',
    idealFor: 'Residential Listings, Luxury Estates, Model Homes, New Construction',
    deliverables: [
      '1x 4K Ultra HD Widescreen Walkthrough (16:9)',
      '1x Vertical Social Reel (9:16) with Captions',
      'Licensed Cinematic Soundtrack',
      'Custom Agent Lower-Third Branding',
      'MLS & Zillow Compliant Unbranded Versions'
    ],
    overview: 'EstateMotion Property Walkthroughs generate a continuous, fluid camera motion that replicates an expensive Hollywood steadicam rig. Prospective buyers experience the spatial flow of the foyer, kitchen, primary suites, and outdoor entertainment zones.',
    approach: 'We apply spatial depth mapping, lighting temperature stabilization, and rhythmic editing synchronized to licensed instrumental soundtracks.',
    whyChooseUs: [
      '403% higher inquiry volume on listings featuring video walkthroughs',
      '24 to 48-hour delivery engine formatted for MLS and social media',
      'Includes both 16:9 widescreen and 9:16 vertical social formats'
    ],
    faqs: [
      { q: 'Can I provide existing photos or video clips?', a: 'Yes! You can upload raw camera photos, smartphone video snippets, or drone clips. Our AI motion synthesis engine processes them into a smooth 4K walkthrough.' },
      { q: 'Is the final video formatted for MLS?', a: 'Yes. We deliver unbranded versions required by MLS guidelines along with branded versions for social media.' }
    ],
    categoryFilter: 'Walkthrough'
  },
  'ai-property-videos': {
    slug: 'ai-property-videos',
    title: 'AI Real Estate Property Videos',
    seoTitle: 'AI Real Estate Property Videos | EstateMotion',
    metaDesc: 'Generate high-impact property video showcases from existing imagery using neural spatial motion synthesis.',
    subtitle: 'AI-Generated Motion Visuals for Instant Listing Impact',
    heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    icon: Sparkles,
    turnaround: '24 Hours',
    idealFor: 'Realtors, Remote Listings, Fast Market Turnarounds',
    deliverables: [
      '1x AI Motion Video Showcase (1080p / 4K)',
      'AI Lighting & Twilight Enhancement',
      'Custom Music Selection & Agent Overlay',
      '1x 9:16 Short Teaser Clip'
    ],
    overview: 'Our AI Property Video service uses neural spatial synthesis to convert standard property photos into continuous, cinematic video motion. Perfect for listings where a full video crew was not hired.',
    approach: 'Neural models estimate room geometry, extrapolate camera panning angles, and synthesize continuous parallax motion.',
    whyChooseUs: [
      'Fast 24-hour turnaround',
      'Extremely cost-effective compared to traditional videography',
      'Pops in social feeds and MLS carousels'
    ],
    faqs: [
      { q: 'How many photos are needed to generate an AI property video?', a: 'We recommend at least 10–15 high-res photos covering key interior rooms and exterior elevations.' }
    ],
    categoryFilter: 'AI Visuals'
  },
  'land-tours': {
    slug: 'land-tours',
    title: 'Land & Acreage Tour Videos',
    seoTitle: 'Land & Acreage Tour Videos | EstateMotion',
    metaDesc: 'Showcase acreage boundaries, topographical contours, and surrounding view corridors with digital aerial land tour videos.',
    subtitle: 'Digital Boundary Line Graphics & Topographical Aerial Flyovers',
    heroImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
    icon: Compass,
    turnaround: '48 Hours',
    idealFor: 'Land Brokers, Ranches, Acreage Parcels, Development Sites',
    deliverables: [
      '1x Aerial Flyover Video with Digital Property Line Overlays',
      'Topographical Elevation & Viewpoint Graphics',
      '3x High-Altitude Drone Stills',
      'Social Media Clip Crop'
    ],
    overview: 'Selling acreage requires showing property boundaries, access roads, and view corridors clearly. EstateMotion land tour videos layer clean vector lines and topo markers over drone imagery to clarify boundaries for remote buyers.',
    approach: 'We align GPS parcel coordinates with aerial drone perspectives, generating clear graphic overlays that move smoothly with the video flight path.',
    whyChooseUs: [
      'Reduces buyer confusion on acreage dimensions',
      'Essential for out-of-state buyers purchasing remote land',
      'Professional vector graphics and elevation callouts'
    ],
    faqs: [
      { q: 'How accurate are the digital property line overlays?', a: 'Our team aligns boundary overlays based on county GIS maps and surveyor plat drawings for visual representation.' }
    ],
    categoryFilter: 'Land'
  },
  '3d-visualization': {
    slug: '3d-visualization',
    title: '3D Property & Layout Visualization',
    seoTitle: 'Real Estate 3D Visualization Services | EstateMotion',
    metaDesc: 'Interactive 3D isometric floor plan renders and spatial visualization for unbuilt developments and complex layouts.',
    subtitle: 'Interactive 3D Dimensional Renders & Spatial Floor Plans',
    heroImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
    icon: Box,
    turnaround: '24–48 Hours',
    idealFor: 'Unbuilt Developments, Complex Multi-Level Floor Plans, Out-of-State Buyers',
    deliverables: [
      '3D Isometric Floor Plan Renders',
      '2D Dimensioned Floorplan PDF Export',
      'Interactive Web Viewer Link',
      'Print-Ready Brochure Files'
    ],
    overview: 'Help buyers immediately grasp the room dimensions, wall flow, and architectural layout of the home with clean 3D isometric visual models.',
    approach: 'We convert 2D architectural blueprints or laser measurements into a fully textured 3D dimensional render.',
    whyChooseUs: [
      'Eliminates spatial guesswork for remote buyers',
      'High-impact addition to luxury print listing brochures',
      'Crucial for pre-construction marketing'
    ],
    faqs: [
      { q: 'What input files are required for 3D floorplans?', a: 'A standard 2D blueprint, architectural floor plan drawing, or dimensional sketch is sufficient.' }
    ],
    categoryFilter: '3D'
  },
  'virtual-staging': {
    slug: 'virtual-staging',
    title: 'Virtual Staging & Image Enhancement',
    seoTitle: 'Virtual Staging & Property Visualization | EstateMotion',
    metaDesc: 'Transform vacant, cold rooms into beautifully furnished luxury interiors with AI virtual staging.',
    subtitle: 'Generative Interior Staging & Day-to-Dusk Twilight Conversions',
    heroImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
    icon: Sliders,
    turnaround: '24 Hours',
    idealFor: 'Vacant Homes, Fixer-Uppers, Model Units, Rental Property Listings',
    deliverables: [
      'High-Res Virtually Staged Room Images',
      'Day-to-Dusk Virtual Twilight Exterior Conversions',
      'Lawn Greening, Sky Replacement & De-cluttering',
      'Multiple Interior Decor Style Choices'
    ],
    overview: 'Vacant rooms lack warm emotional connection and look smaller in photographs. Our AI virtual staging populates empty spaces with modern, realistic designer furniture while preserving exact wall and window proportions.',
    approach: 'Generative interior fill combined with realistic lighting reflection models creates natural furniture depth and floor shadows.',
    whyChooseUs: [
      'Costs a fraction of physical furniture staging ($10,000+ savings)',
      'Delivered in 24 hours',
      'Proven to increase online listing clicks by up to 80%'
    ],
    faqs: [
      { q: 'Can I choose the interior design style?', a: 'Yes! Options include Modern Minimalist, Scandinavian, Luxury Contemporary, Industrial, and Coastal.' }
    ],
    categoryFilter: 'Virtual Staging'
  },
  'property-images': {
    slug: 'property-images',
    title: 'AI & Enhanced Property Images',
    seoTitle: 'AI Real Estate Photography & Image Enhancements | EstateMotion',
    metaDesc: 'Day-to-dusk twilight conversions, HDR lighting correction, sky replacement, and lawn touch-ups.',
    subtitle: 'Virtual Twilight Conversions & HDR Light Enhancements',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    icon: Moon,
    turnaround: '24 Hours',
    idealFor: 'MLS Hero Cover Photos, Marketing Materials, Social Carousels',
    deliverables: [
      'Virtual Twilight Day-to-Dusk Conversions',
      'HDR Tone Balancing & Exposure Correction',
      'Lawn Greening & De-cluttering',
      'Window Light Illumination'
    ],
    overview: 'The first thumbnail image on Zillow or MLS dictates whether a buyer clicks or scrolls past. Our image enhancement suite transforms flat midday photos into glowing twilight cover shots.',
    approach: 'Adjusts ambient color temperature, converts blue skies to golden hour dusk gradients, and illuminates interior windows.',
    whyChooseUs: [
      'Crucial for maximizing MLS thumbnail CTR',
      'Fast 24-hour turnaround',
      'Clean, natural, non-overprocessed look'
    ],
    faqs: [
      { q: 'Will the twilight image look natural?', a: 'Yes. We carefully balance window illumination and sky color gradients so the photo looks photorealistic.' }
    ],
    categoryFilter: 'AI Visuals'
  },
  'social-media-content': {
    slug: 'social-media-content',
    title: 'Social Media Property Content (9:16)',
    seoTitle: 'Real Estate Social Media Video Content | EstateMotion',
    metaDesc: 'High-engagement vertical 9:16 property reels tailored for Instagram, TikTok, and YouTube Shorts algorithms.',
    subtitle: 'Fast-Paced Vertical 9:16 Reels for Instagram, TikTok & Shorts',
    heroImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    icon: Smartphone,
    turnaround: '24 Hours',
    idealFor: 'Social-First Realtors, Instagram Lead Generation, Viral Property Teasers',
    deliverables: [
      '1x 15-30s High-Impact Vertical Video (9:16)',
      'Animated Subtitles & Caption File',
      'Trending Audio Syncing',
      'Agent Contact Endscreen Branding'
    ],
    overview: 'Modern buyers spend hours on Instagram Reels and TikTok. Our social media property reels are edited with snappy transitions, animated text captions, and audio sync designed to hook viewers in under 3 seconds.',
    approach: 'Uses vertical framing, rhythmic cuts, lower-third agent callouts, and audio beatsyncing.',
    whyChooseUs: [
      'Optimized specifically for vertical video recommendation algorithms',
      'Positions you as an innovative digital marketing realtor',
      'Ready for immediate upload'
    ],
    faqs: [
      { q: 'Are audio licenses included?', a: 'Yes. We use royalty-free licensed trending tracks appropriate for commercial marketing.' }
    ],
    categoryFilter: 'Social Reels'
  }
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

  const relatedProjects = PORTFOLIO_PROJECTS.filter(p => 
    p.categoryGroup === config.categoryFilter || p.tags.includes(config.categoryFilter) || p.category.includes(config.categoryFilter)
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
    areaServed: 'United States',
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      <SEOHead
        title={config.seoTitle}
        description={config.metaDesc}
        canonicalUrl={`https://estatemotion.com/services/${config.slug}`}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'Services', tab: 'services' },
            { label: config.title }
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Banner */}
        <section className="relative rounded-3xl overflow-hidden border border-white/10 mb-16 bg-[#12151C]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 sm:p-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
                <Icon className="w-3.5 h-3.5" />
                <span>{config.turnaround} Turnaround</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                {config.title}
              </h1>

              <p className="text-lg text-[#D4AF37] font-medium leading-relaxed">
                {config.subtitle}
              </p>

              <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed">
                {config.overview}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    onOpenDemoModal(config.title);
                    trackEvent('service_cta_click', { service: config.title });
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Demo for This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('pricing')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors cursor-pointer"
                >
                  View Packages & Pricing
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-video lg:aspect-square">
              <img
                src={config.heroImage}
                alt={config.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div className="flex items-center gap-3 text-xs text-gray-300 bg-black/60 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span>Turnaround: {config.turnaround}</span>
                  <span className="text-gray-600">|</span>
                  <span>Ideal for: {config.idealFor}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables Scope */}
        <section className="my-16">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-2">Scope & Output</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">What You Receive in This Service</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.deliverables.map((item, idx) => (
              <div key={idx} className="bg-[#12151C] p-6 rounded-2xl border border-white/10 flex items-start gap-3 hover:border-[#D4AF37]/30 transition-all">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-gray-200">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Before/After if Staging or Images */}
        {(config.slug === 'virtual-staging' || config.slug === 'property-images' || config.slug === 'ai-property-videos') && (
          <section className="my-16">
            <BeforeAfterSlider />
          </section>
        )}

        {/* Why Choose This Service */}
        <section className="my-16 bg-[#12151C] rounded-3xl p-8 sm:p-12 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">Core Impact</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Why Property Professionals Choose {config.title}</h2>
              <p className="text-sm text-gray-300 font-light leading-relaxed">{config.approach}</p>
            </div>
            
            <div className="space-y-4">
              {config.whyChooseUs.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-[#161920] p-4 rounded-xl border border-white/5">
                  <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-200 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Portfolio Work */}
        {relatedProjects.length > 0 && (
          <section className="my-16">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">See It In Action</span>
                <h2 className="text-2xl font-bold text-white">Related Examples for {config.title}</h2>
              </div>
              <button
                onClick={() => onNavigate('portfolio')}
                className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((p) => (
                <div 
                  key={p.id} 
                  onClick={() => onNavigate('portfolio', p.slug)}
                  className="bg-[#12151C] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer group"
                >
                  <div className="aspect-video relative overflow-hidden bg-black">
                    <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] text-[#D4AF37] border border-[#D4AF37]/30 font-semibold uppercase">
                      {p.badgeType}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors">{p.title}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2">{p.shortDesc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {config.faqs.length > 0 && (
          <section className="my-16 bg-[#12151C] p-8 rounded-3xl border border-white/10">
            <div className="mb-6 flex items-center gap-2 text-[#D4AF37]">
              <HelpCircle className="w-5 h-5" />
              <h2 className="text-xl font-bold text-white">Service FAQs</h2>
            </div>
            <div className="space-y-4">
              {config.faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#161920] p-5 rounded-2xl border border-white/5 space-y-1">
                  <h3 className="text-sm font-bold text-white">{faq.q}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="mt-16 bg-gradient-to-r from-[#141720] via-[#1A1E29] to-[#141720] rounded-3xl p-10 border border-[#D4AF37]/30 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Elevate Your Listing with {config.title}?
          </h2>
          <p className="text-sm text-gray-300 font-light max-w-xl mx-auto mb-6">
            Contact us or request a sample concept demo for your property today.
          </p>
          <button
            onClick={() => onOpenDemoModal(config.title)}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-semibold text-sm hover:scale-105 transition-all shadow-xl cursor-pointer"
          >
            Get a Property Demo
          </button>
        </section>

      </div>
    </div>
  );
};
