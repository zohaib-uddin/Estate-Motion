import { ServiceItem, DemoProject, BeforeAfterPair, PricingPlan, TargetPersona, FAQItem, PropertyTypeItem, HowItWorksStep, WhyChooseBenefit, SocialReelItem } from '../types';

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85';
export const CTA_BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85';

export const TARGET_PERSONAS: TargetPersona[] = [
  {
    id: 'agents',
    title: 'Real Estate Agents & Realtors',
    role: 'Listing Specialists & Top Producers',
    challenge: 'Standing out in saturated MLS feeds and securing high-value luxury listings from discerning homeowners.',
    solution: 'Turn standard photo shoots into high-converting 4K cinematic walkthroughs and AI property reels.',
    benefits: ['Win luxury seller listings', 'Increase social media reach by 3x', 'Save hours on listing media production'],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Building2'
  },
  {
    id: 'airbnb',
    title: 'Airbnb & VRBO Hosts',
    role: 'Short-Term Rental Operators',
    challenge: 'High competition in popular vacation markets leading to low occupancy rates and average daily rates.',
    solution: 'Cinematic listing highlight videos, virtual twilight photos, and immersive layout tours that boost bookings.',
    benefits: ['Higher booking conversion', 'Command premium nightly rates', 'Stand out on Airbnb search algorithms'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Home'
  },
  {
    id: 'land',
    title: 'Land & Ranch Sellers',
    role: 'Acreage & Commercial Land Brokers',
    challenge: 'Static photos fail to convey topography, property boundaries, acreage scale, and surrounding views.',
    solution: 'AI-enhanced aerial land flyovers with digital boundary overlays and conceptual architectural renders.',
    benefits: ['Visualize potential building footprints', 'Clear boundary line graphics', 'Engage out-of-state buyers'],
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    iconName: 'MapPin'
  },
  {
    id: 'luxury',
    title: 'Luxury Property Sellers',
    role: 'High-Net-Worth Estate Managers',
    challenge: 'Dull standard photography diminishes the emotional prestige and craftsmanship of high-end estates.',
    solution: 'Hollywood-grade cinematic storytelling with sunset drone shots, orchestral scoring, and AI 3D tours.',
    benefits: ['Evoke emotion and lifestyle prestige', 'Attract qualified national buyers', 'Bespoke marketing presentation'],
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
    iconName: 'Crown'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-walkthroughs',
    title: 'AI Property Walkthrough Videos',
    shortDesc: 'Seamless 4K video tours crafted from property imagery and spatial footage using motion synthesis.',
    fullDesc: 'Our flagship AI video engine generates fluid, cinema-grade walkthroughs that feel like an uninterrupted steadicam tour through every wing, hallway, and outdoor space of the property.',
    iconName: 'Video',
    deliverables: ['4K Ultra HD Walkthrough (16:9)', 'Social Media Reel Version (9:16)', 'Licensed Cinematic Soundtrack', 'Custom Agent Branding & Lower Thirds'],
    idealFor: 'Residential Listings, Luxury Homes, Model Residences',
    turnaround: '24 to 48 Hours',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    badge: 'Most Popular'
  },
  {
    id: 'virtual-staging',
    title: 'AI Virtual Staging & Image Enhancement',
    shortDesc: 'Transform vacant or outdated spaces into beautifully staged, modern interior environments.',
    fullDesc: 'Using advanced generative spatial fill, we populate empty rooms with curated luxury designer furniture, warm ambient lighting, and realistic texture reflections tailored to your target demographic.',
    iconName: 'Sparkles',
    deliverables: ['High-Res Virtually Staged Images', 'Day-to-Dusk Twilight Conversions', 'HDR Sky Replacement & Lawn Touch-up', 'Multiple Style Options (Modern, Boho, Minimalist)'],
    idealFor: 'Empty Homes, Fixer-Uppers, New Construction',
    turnaround: '24 Hours',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    badge: 'High ROI'
  },
  {
    id: 'cinematic-videos',
    title: 'Cinematic Property Feature Films',
    shortDesc: 'Story-driven high-end video presentations designed to elevate luxury estates and high-value listings.',
    fullDesc: 'A polished visual masterpiece blending aerial flyovers, interior slow-motion pans, architectural macro detail, and golden hour lighting to capture the emotional essence of living in the property.',
    iconName: 'Clapperboard',
    deliverables: ['Full Feature Property Film (2–3 mins)', 'Teaser Reel (30–60 secs)', '4K Color-Graded Footage', 'Voiceover or Custom Narrative Track'],
    idealFor: 'Luxury Estates ($1M+), Architectural Landmarks, Resort Properties',
    turnaround: '48 Hours',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: '3d-visualization',
    title: '3D Property & Layout Visualization',
    shortDesc: 'Interactive 3D floor plans and spatial dimensional views that give buyers an instant grasp of floorplans.',
    fullDesc: 'Help remote and out-of-state buyers understand the flow, room dimensions, and spatial relationship of the entire residence with crystal-clear 3D perspective models.',
    iconName: 'Box',
    deliverables: ['3D Isometric Floor Plan Renders', '2D Dimensioned Floor Plan PDF', 'Interactive Web Viewer Link', 'High-Res Print Export Files'],
    idealFor: 'Out-of-state buyers, Complex layouts, Multi-level properties',
    turnaround: '24 to 48 Hours',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'land-tours',
    title: 'Land & Acreage Aerial Video Tours',
    shortDesc: 'Dynamic aerial videos featuring graphic boundary overlays, topographical markers, and view corridors.',
    fullDesc: 'Selling land or large parcels requires showing scale. We combine high-definition aerial perspectives with digital boundary line graphics and nearby landmark highlights.',
    iconName: 'Compass',
    deliverables: ['Aerial Property Video with Property Line Graphics', 'Topographical & Viewpoint Callouts', 'High-Res Drone Still Photography', 'Social Reel Crop'],
    idealFor: 'Ranches, Vacant Land, Development Sites, Waterfront Lots',
    turnaround: '48 Hours',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'airbnb-marketing',
    title: 'Airbnb & Short-Term Rental Media Kits',
    shortDesc: 'Comprehensive visual packages engineered to maximize click-throughs and nightly booking conversion.',
    fullDesc: 'Tailored specifically for Airbnb and VRBO algorithms, this kit combines listing cover photo enhancements, amenity showcase reels, and guest guide visual assets.',
    iconName: 'Award',
    deliverables: ['Airbnb Optimized Cover Image Set', '15-sec Amenity Highlight Videos (Pool, Hot Tub, View)', 'Digital Host Guide Graphic Pack', 'Social Promo Reels'],
    idealFor: 'Superhosts, Vacation Rental Managers, Boutique Stays',
    turnaround: '24 to 48 Hours',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'social-reels',
    title: 'Short-Form Property Reels (9:16)',
    shortDesc: 'Vertical video edits tailored for Instagram Reels, TikTok, and YouTube Shorts algorithms.',
    fullDesc: 'Fast-paced, high-engagement 15-30 second vertical video clips featuring trendy audio hooks, automated captions, and property highlights built to maximize viral social discovery.',
    iconName: 'Smartphone',
    deliverables: ['9:16 High-Impact Vertical Video', 'Animated Subtitles & Caption Files', 'Trending Audio Syncing', 'Agent Bio & Contact Endscreen'],
    idealFor: 'Social-first Realtors, Instagram Lead Gen, TikTok Tours',
    turnaround: '24 Hours',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
    badge: 'Viral Format'
  },
  {
    id: 'twilight-enhancements',
    title: 'Virtual Twilight & Sky Enhancements',
    shortDesc: 'Convert dull daylight property photos into stunning golden hour or dusk hero listing imagery.',
    fullDesc: 'Hero listing photos drive 80% of click-throughs. Our AI twilight suite turns midday overcast photos into glowing golden hour masterpieces with illuminated interior windows and warm ambient skies.',
    iconName: 'Moon',
    deliverables: ['Day-to-Dusk Twilight Conversions', 'Lawn Replacement & De-cluttering', 'HDR Sky Enhancements', 'Interior Window Lighting Balance'],
    idealFor: 'Listing Cover Photos, Hero Media, High-Impact MLS Posts',
    turnaround: '24 Hours',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'
  }
];

export const PROPERTY_TYPES_DATA: PropertyTypeItem[] = [
  {
    id: 'residential',
    title: 'Residential Homes & Townhouses',
    subtitle: 'Move Listings Faster with Immersive Motion',
    description: 'Transform standard photo shoots into high-converting video walkthroughs that help prospective homebuyers fall in love before ever stepping through the front door.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    recommendedDeliverables: ['AI Property Walkthrough (60s)', 'Virtual Staged Living & Master', 'MLS Ready Photo Enhancements'],
    iconName: 'Home'
  },
  {
    id: 'luxury',
    title: 'Luxury Estates & Architectural Homes',
    subtitle: 'Hollywood-Quality Storytelling for High-Value Properties',
    description: 'For $1M+ estates, standard media falls short. We craft cinematic property films with slow-motion interior reveals, sunset drone captures, and bespoke audio scoring.',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
    recommendedDeliverables: ['2-3 Min Cinematic Feature Film', 'Day-to-Dusk Twilight Cover Set', '3D Dimensional Layout Tour'],
    iconName: 'Crown'
  },
  {
    id: 'airbnb',
    title: 'Airbnb & Vacation Rentals',
    subtitle: 'Maximize Occupancy Rates & Nightly Revenue',
    description: 'Short-term rental guests buy the experience. Our media packages highlight unique amenities, pool and outdoor lounge areas, and local neighborhood charm.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    recommendedDeliverables: ['Airbnb Algorithm Cover Image Set', 'Amenity Highlight Video Clips', 'Digital Guest Guide Visual Assets'],
    iconName: 'Sparkles'
  },
  {
    id: 'land',
    title: 'Land, Ranches & Acreage',
    subtitle: 'Clear Aerial Views & Boundary Overlays',
    description: 'Selling vacant land or sprawling acreage requires showing topography, views, and boundaries. We overlay digital boundary lines over 4K drone flyovers.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    recommendedDeliverables: ['Aerial Property Line Video', 'Topographical Topo Callouts', 'High-Altitude 360 Drone Stills'],
    iconName: 'MapPin'
  },
  {
    id: 'apartments',
    title: 'Condos & Urban Apartments',
    subtitle: 'Spatially Rich 3D Views for Compact Spaces',
    description: 'Highlight high-rise city views, building amenities, layout efficiency, and modern interior staging tailored for urban buyers and renters.',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    recommendedDeliverables: ['3D Floor Plan Visualization', 'AI Virtual Staging', '9:16 Instagram Reel'],
    iconName: 'Building'
  },
  {
    id: 'investment',
    title: 'Commercial & Investment Properties',
    subtitle: 'Present Financial & Physical Potential to Investors',
    description: 'Present commercial layouts, multi-family units, and development opportunities clearly with structured video tours and conceptual renders.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    recommendedDeliverables: ['Executive Property Overview Video', 'Site Layout Overlay', 'High-Res Digital Media Suite'],
    iconName: 'Briefcase'
  }
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Share Your Property Details',
    subtitle: 'Quick 2-minute online intake',
    description: 'Upload your existing property photography, raw video snippets, or drone imagery via our secure client portal. Don’t have media? Share property details and address to start.',
    actionText: 'Submit Property Info',
    iconName: 'Upload'
  },
  {
    stepNumber: '02',
    title: 'Select Your Visual Package',
    subtitle: 'Custom tailored or simple package',
    description: 'Choose from our AI Property Walkthrough, Virtual Staging, Twilight Enhancement, or Full Cinematic Media Kits depending on your listing goals.',
    actionText: 'Explore Media Options',
    iconName: 'Sliders'
  },
  {
    stepNumber: '03',
    title: 'We Create & Polish',
    subtitle: '24–48 hour turnaround engine',
    description: 'Our proprietary AI motion engine processes your property spatial data while our senior creative director hand-refines color, lighting, audio sync, and lower-thirds.',
    actionText: 'AI + Human Synthesis',
    iconName: 'Wand2'
  },
  {
    stepNumber: '04',
    title: 'Receive & Market Your Listing',
    subtitle: 'Full commercial download access',
    description: 'Download your high-resolution 4K video files, MLS-ready image sets, and 9:16 vertical reels formatted and ready for instant social media posting.',
    actionText: 'Launch Listing Media',
    iconName: 'CheckCircle2'
  }
];

export const WHY_CHOOSE_BENEFITS: WhyChooseBenefit[] = [
  {
    id: 'first-impressions',
    title: 'Capture Immediate Buyer Attention',
    description: 'Over 90% of buyers start their property search online. Cinematic video and glowing twilight cover photos stop the scroll and double initial listing views.',
    iconName: 'Eye',
    highlightStat: '2x Higher View Duration'
  },
  {
    id: 'marketing-reach',
    title: 'Multi-Channel Marketing Power',
    description: 'Receive assets optimized for every platform—from 16:9 4K YouTube and MLS videos to 9:16 vertical Instagram Reels, TikToks, and Facebook video posts.',
    iconName: 'Share2',
    highlightStat: '3x Social Engagement'
  },
  {
    id: 'modern-tech',
    title: 'Cutting-Edge AI + Human Expertise',
    description: 'We combine neural motion processing with professional Hollywood editing, color grading, and licensed soundtrack selection for flawless results.',
    iconName: 'Cpu',
    highlightStat: '24–48h Turnaround'
  },
  {
    id: 'storytelling',
    title: 'Emotional Property Storytelling',
    description: 'We don’t just show rooms—we showcase the lifestyle, architectural flow, ambient light, and unique selling points that justify premium property value.',
    iconName: 'Sparkles',
    highlightStat: '+82% Buyer Inquiries'
  },
  {
    id: 'transparent-pricing',
    title: 'Predictable Package Pricing',
    description: 'No hidden subscription traps, surprise cart charges, or complex ongoing retainer contracts. Pay per listing with transparent, upfront fixed rates.',
    iconName: 'ShieldCheck',
    highlightStat: '100% Transparent'
  },
  {
    id: 'brand-authority',
    title: 'Elevate Your Personal Agent Brand',
    description: 'High-end property media positions you as the premier top-producing agent in your local market, helping you win competitive luxury seller listing presentations.',
    iconName: 'Award',
    highlightStat: 'Listing Listing Winner'
  }
];

export const SOCIAL_REELS_DATA: SocialReelItem[] = [
  {
    id: 'reel-1',
    title: '15-Sec High-Impact Listing Reel',
    duration: '15 Seconds',
    format: '9:16 Vertical HD',
    description: 'Fast-paced rhythmic video transitions paired with high-energy audio designed to grab instant attention on Instagram Reels & TikTok.',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
    badge: 'Best for Social Reach'
  },
  {
    id: 'reel-2',
    title: '30-Sec Guided Property Tour',
    duration: '30 Seconds',
    format: '9:16 Vertical HD',
    description: 'Complete room-by-room vertical tour complete with animated text callouts, room sqft highlights, and agent lower-third branding.',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-house-with-swimming-pool-41585-large.mp4',
    badge: 'Highest Engagement'
  },
  {
    id: 'reel-3',
    title: 'Amenity & Highlight Showcase',
    duration: '20 Seconds',
    format: '9:16 Vertical HD',
    description: 'Focused spotlight on hero property features: luxury kitchen island, spa master bath, infinity pool, or mountain views.',
    thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4',
    badge: 'Great for Airbnb'
  }
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'staging-living-room',
    title: 'Empty Living Room to Modern Luxury Staging',
    category: 'Virtual Staging',
    description: 'Transforming an empty, uninspiring living space into a warm, inviting luxury interior featuring Scandinavian oak furniture, ambient accent lighting, and artwork.',
    beforeLabel: 'Standard Vacant Photo',
    afterLabel: 'EstateMotion AI Virtual Staging',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    statsNotice: 'Properties with virtual staging receive 82% more inquiries on listing portals.'
  },
  {
    id: 'twilight-conversion',
    title: 'Daytime Overcast Exterior to Golden Hour Twilight',
    category: 'AI Day-to-Dusk',
    description: 'Converting flat, midday sunlight into an atmospheric sunset twilight visual complete with warm interior window glow, pool reflections, and dramatic sky color.',
    beforeLabel: 'Standard Daylight Photo',
    afterLabel: 'EstateMotion Twilight Enhancement',
    beforeImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    statsNotice: 'Twilight cover images achieve a 4x higher click-through rate on Zillow & Redfin.'
  },
  {
    id: 'land-boundary',
    title: 'Raw Aerial Photograph to Interactive Boundary Visual',
    category: 'Land & Acreage',
    description: 'Adding precise digital vector boundaries, acreage tags, road access callouts, and surrounding mountain view corridors over high-altitude imagery.',
    beforeLabel: 'Raw Unmarked Drone Shot',
    afterLabel: 'EstateMotion Land Boundary Visual',
    beforeImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    statsNotice: 'Clarity on property lines reduces buyer hesitation by over 65%.'
  }
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'demo-1',
    title: 'The Bellevue Modern Glass Residence',
    location: 'Bellevue, Washington',
    propertyType: 'Luxury Home',
    serviceUsed: 'AI Property Walkthrough Video',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
    sqft: '6,400 sq ft',
    highlights: ['Cinematic 4K Interior Transitions', 'AI Dusk Window Glow', 'Custom Soundtrack & Lower Thirds'],
    isDemoBadge: true
  },
  {
    id: 'demo-2',
    title: 'Paradise Valley Desert Architectural Sanctuary',
    location: 'Scottsdale, Arizona',
    propertyType: 'Luxury Home',
    serviceUsed: 'Cinematic Property Video',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-house-with-swimming-pool-41585-large.mp4',
    sqft: '8,200 sq ft',
    highlights: ['Drone Aerial Sunset Flyover', 'Pool Reflection Motion', 'Ultra-HD Interior Color Grading'],
    isDemoBadge: true
  },
  {
    id: 'demo-3',
    title: 'Malibu Oceanfront Modern Villa',
    location: 'Malibu, California',
    propertyType: 'Airbnb / Short-Term',
    serviceUsed: 'Airbnb Visual Marketing Package',
    thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4',
    sqft: '4,100 sq ft',
    highlights: ['Airbnb Cover Photo Optimization', 'Amenity Highlight Reels', 'Guest Guide Graphics'],
    isDemoBadge: true
  },
  {
    id: 'demo-4',
    title: 'Aspen Mountain Ridge Estate & Land',
    location: 'Aspen, Colorado',
    propertyType: 'Land & Acreage',
    serviceUsed: 'Land & Acreage Aerial Video',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-and-a-forest-41586-large.mp4',
    sqft: '45 Acres',
    highlights: ['Acreage Boundary Overlays', 'Elevation Profile Callouts', '4K Drone Panoramas'],
    isDemoBadge: true
  },
  {
    id: 'demo-5',
    title: 'Tribeca Glass Penthouse',
    location: 'New York, NY',
    propertyType: 'Condo / Apartment',
    serviceUsed: 'AI Virtual Staging & 3D Tour',
    thumbnail: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-41583-large.mp4',
    sqft: '3,800 sq ft',
    highlights: ['Generative Interior Furnishing', '3D Dimensional Floor Plan', 'Social Media Reel Clip'],
    isDemoBadge: true
  },
  {
    id: 'demo-6',
    title: 'Austin Hill Country Modern Compound',
    location: 'Austin, Texas',
    propertyType: 'Luxury Home',
    serviceUsed: 'Full Estate Motion Package',
    thumbnail: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-exterior-of-a-luxurious-modern-house-41581-large.mp4',
    sqft: '7,500 sq ft',
    highlights: ['Walkthrough Video + Virtual Staging', 'Sunset Drone Video', 'Social Media Distribution Pack'],
    isDemoBadge: true
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'essential',
    name: 'Essential Media',
    subtitle: 'Perfect for standard residential listings needing professional visual polish.',
    price: '$499',
    turnaround: '24 Hour Delivery',
    features: [
      '1x 60-second AI Property Walkthrough Video (1080p)',
      '1x Vertical Social Reel (9:16) for Instagram/TikTok',
      'Up to 3x AI Virtual Staged Images',
      'Sky Replacement & Lawn Green Enhancement',
      'Licensed Background Music Track',
      'Agent Contact Branding Overlay'
    ],
    ctaText: 'Request Essential Demo'
  },
  {
    id: 'cinematic',
    name: 'Cinematic Showcase',
    subtitle: 'Our most popular package for premium listings, Airbnb hosts & active realtors.',
    price: '$899',
    turnaround: '24–48 Hour Delivery',
    popular: true,
    features: [
      '1x 2-minute 4K Ultra HD Cinematic Property Film',
      '2x Vertical Social Media Reels (9:16) with captions',
      'Up to 6x AI Virtual Staged / Enhanced Images',
      'Day-to-Dusk Twilight Conversion (Exterior)',
      '3D Isometric Interactive Floor Plan Render',
      'Licensed Cinematic Audio Scoring',
      'Full MLS & Social Media Ready Formats',
      'Unlimited Revision Rounds (within 7 days)'
    ],
    ctaText: 'Get Cinematic Demo'
  },
  {
    id: 'luxury-estate',
    name: 'AI Luxury Estate',
    subtitle: 'Tailored for $1.5M+ properties, ranches, luxury developments & high-end airbnbs.',
    price: '$1,499',
    turnaround: '48 Hour Delivery',
    features: [
      '1x Full Feature 4K Property Film (2–3 mins)',
      '4x Tailored Short-Form Reels for Instagram & YouTube Shorts',
      'Full AI Virtual Staging (Up to 10 rooms)',
      'Aerial Land / Acreage Boundary Overlay Video',
      'Virtual Twilight Image Suite (Day-to-Dusk)',
      '3D Dimensional Walkthrough Model',
      'Custom Voiceover Narration or Agent Video Intro Integration',
      'Dedicated Creative Producer Support'
    ],
    ctaText: 'Request Luxury Estate Demo'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I submit my property photos or video assets to EstateMotion?',
    answer: 'Once you submit a demo request or start a project, you will receive a secure upload link. You can upload existing photography, drone footage, raw video, or smartphones photos. Our team and AI video synthesis engine handle all the heavy lifting.',
    category: 'Process & Delivery'
  },
  {
    id: 'faq-2',
    question: 'What is the typical turnaround time for property videos?',
    answer: 'Most standard walkthroughs and virtual staging deliverables are delivered within 24 to 48 hours. Express 24-hour turnaround is included in our Essential and Cinematic packages.',
    category: 'Process & Delivery'
  },
  {
    id: 'faq-3',
    question: 'How does your AI property walkthrough video technology work?',
    answer: 'We utilize advanced spatial motion synthesis and high-definition video generation algorithms. By combining property image scans, floorplan data, and lighting depth maps, our engine creates fluid 4K camera movements that look like an expensive camera crew filmed on location.',
    category: 'AI Technology'
  },
  {
    id: 'faq-4',
    question: 'Are there any hidden recurring fees or auto-checkout charges?',
    answer: 'No. EstateMotion operates on a transparent project-by-project basis or custom agency billing. There are no surprise subscriptions, hidden cart charges, or automated credit card billing.',
    category: 'Pricing'
  },
  {
    id: 'faq-5',
    question: 'Can I request revisions if I need specific branding or music changes?',
    answer: 'Yes! All packages include revision rounds for music selection, text overlays, agent branding lower-thirds, and color preferences to guarantee complete satisfaction.',
    category: 'Services'
  },
  {
    id: 'faq-6',
    question: 'Do I own the full commercial usage rights to the final media?',
    answer: 'Absolutely. Upon project completion, you receive full, unrestricted commercial licensing rights for MLS listings, YouTube, Instagram, Facebook, TikTok, website embeds, and print marketing.',
    category: 'Services'
  }
];
