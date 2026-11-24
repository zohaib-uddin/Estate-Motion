export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryGroup: 'Homes' | 'Luxury' | 'Airbnb' | 'Land' | 'AI Visuals' | '3D' | 'Virtual Staging' | 'Social Reels';
  serviceUsed: string;
  status: 'DEMO PROJECT' | 'CONCEPT PROJECT' | 'CLIENT PROJECT';
  badgeType: 'AI-ASSISTED' | 'CONCEPT' | 'VIRTUAL STAGING' | '3D CONCEPT' | 'REEL' | 'DEMO PROJECT';
  thumbnail: string;
  videoUrl?: string;
  verticalVideoUrl?: string;
  sqft?: string;
  location?: string;
  shortDesc: string;
  approach: string;
  highlights: string[];
  exampleDeliverables: string[];
  formatOptions: {
    landscape?: string;
    vertical?: string;
    square?: string;
  };
  beforeAfterPair?: {
    beforeLabel: string;
    afterLabel: string;
    beforeImage: string;
    afterImage: string;
  };
  galleryImages: string[];
  tags: string[];
}

export interface DemoWorkflowItem {
  id: string;
  title: string;
  category: string;
  serviceName: string;
  format: string;
  description: string;
  originalInput: string;
  aiProcess: string;
  finalOutput: string;
  thumbnail: string;
  videoUrl?: string;
  potentialUseCases: string[];
}

export const PORTFOLIO_FEATURED_PROJECT: PortfolioProject = {
  id: 'featured-1',
  slug: 'modern-luxury-residence',
  title: 'Modern Luxury Residence',
  category: 'Cinematic Walkthrough',
  categoryGroup: 'Luxury',
  serviceUsed: 'Cinematic Property Feature Film',
  status: 'DEMO PROJECT',
  badgeType: 'DEMO PROJECT',
  thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
  videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
  verticalVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
  sqft: '6,400 sq ft',
  location: 'Bellevue, WA',
  shortDesc: 'A cinematic presentation concept designed to showcase the architecture, interior spaces and outdoor features of a modern luxury residence.',
  approach: 'The presentation focuses on architectural lines, natural light, interior flow and outdoor living spaces to create a cinematic overview of the property.',
  highlights: ['Open-plan living', 'Modern kitchen', 'Outdoor entertaining', 'Contemporary architecture', 'Infinity Pool & Spa'],
  exampleDeliverables: ['1x 4K Cinematic Walkthrough (16:9)', '3x Short Feature Clips', '5x High-Res Property Images', '1x 9:16 Vertical Reel'],
  formatOptions: {
    landscape: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
    vertical: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
    square: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  galleryImages: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
  ],
  tags: ['Luxury', 'Walkthrough', '4K Video', 'Modern']
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  PORTFOLIO_FEATURED_PROJECT,
  {
    id: 'proj-2',
    slug: 'desert-land-concept',
    title: 'Desert Acreage',
    category: 'Land Tour Concept',
    categoryGroup: 'Land',
    serviceUsed: 'Land & Acreage Aerial Video',
    status: 'DEMO PROJECT',
    badgeType: 'CONCEPT',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-and-a-forest-41586-large.mp4',
    sqft: '45 Acres',
    location: 'Scottsdale, AZ',
    shortDesc: 'A land presentation concept showcasing parcel scale, mountain views, digital boundary overlays, and terrain contours.',
    approach: 'High-altitude drone sweep combined with clear property line graphic overlays to give remote buyers an instantaneous grasp of acreage boundaries and view corridors.',
    highlights: ['Digital boundary overlays', 'Terrain & elevation callouts', 'Mountain view corridors', 'Access road highlighting'],
    exampleDeliverables: ['1x Aerial Boundary Drone Video', '3x High-Altitude Stills', '1x Topo Overlay Graphics Pack'],
    formatOptions: {
      landscape: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-and-a-forest-41586-large.mp4',
      vertical: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-and-a-forest-41586-large.mp4'
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Land', 'Acreage', 'Drone', 'Boundary Overlays']
  },
  {
    id: 'proj-3',
    slug: 'coastal-vacation-home',
    title: 'Coastal Vacation Home',
    category: 'AI Property Video',
    categoryGroup: 'Airbnb',
    serviceUsed: 'Airbnb & Short-Term Rental Media Kit',
    status: 'DEMO PROJECT',
    badgeType: 'DEMO PROJECT',
    thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4',
    sqft: '3,800 sq ft',
    location: 'Malibu, CA',
    shortDesc: 'Short-term rental visual showcase engineered to highlight resort pool amenities, ocean vistas, and open-plan lounge spaces.',
    approach: 'Focused on creating emotional wanderlust by emphasizing outdoor entertaining zones, pool sunset reflections, and guest amenities.',
    highlights: ['Resort-style pool', 'Oceanfront patio', 'Open-plan living', 'Guest amenity focus'],
    exampleDeliverables: ['1x Airbnb Feature Reel (9:16)', '1x 16:9 Overview Video', '10x Optimized Cover Imagery'],
    formatOptions: {
      landscape: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4',
      vertical: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4'
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Airbnb', 'Vacation Rental', 'Coastal', 'Pool']
  },
  {
    id: 'proj-4',
    slug: 'virtual-staging-modern-room',
    title: 'Empty Modern Apartment',
    category: 'Virtual Staging',
    categoryGroup: 'Virtual Staging',
    serviceUsed: 'AI Virtual Staging & Image Enhancement',
    status: 'DEMO PROJECT',
    badgeType: 'VIRTUAL STAGING',
    thumbnail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    sqft: '1,800 sq ft',
    location: 'Tribeca, NY',
    shortDesc: 'Generative AI spatial fill concept populating a vacant downtown condo with modern minimalist furniture and warm lighting.',
    approach: 'Maintains exact structural wall and window placement while digitally introducing warm oak textures, contemporary art, and plush seating.',
    highlights: ['Vacant room transformation', 'Modern Scandinavian aesthetic', 'Realistic depth shadows', '100% architectural fidelity'],
    exampleDeliverables: ['4x High-Res Virtually Staged Images', '1x Before/After Comparison Video'],
    beforeAfterPair: {
      beforeLabel: 'ORIGINAL VACANT ROOM',
      afterLabel: 'ESTATEMOTION VIRTUAL STAGING',
      beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    },
    formatOptions: {},
    galleryImages: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Virtual Staging', 'Interior', 'Condo', 'AI Fill']
  },
  {
    id: 'proj-5',
    slug: 'contemporary-villa-ai',
    title: 'Contemporary Villa',
    category: 'AI Property Images',
    categoryGroup: 'AI Visuals',
    serviceUsed: 'Virtual Twilight & AI Sky Enhancement',
    status: 'DEMO PROJECT',
    badgeType: 'AI-ASSISTED',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    sqft: '5,200 sq ft',
    location: 'Paradise Valley, AZ',
    shortDesc: 'Day-to-dusk virtual twilight conversion converting an overcast daytime capture into a glowing golden hour listing cover photo.',
    approach: 'Adjusts ambient sky color temperature, introduces warm interior window illumination, and cleans pool reflection surfaces.',
    highlights: ['Day-to-Dusk conversion', 'Window glow illumination', 'Sky enhancement', 'HDR contrast balance'],
    exampleDeliverables: ['3x Hero Twilight Image Conversions', '1x Day vs Dusk Comparison Card'],
    beforeAfterPair: {
      beforeLabel: 'ORIGINAL DAYLIGHT PHOTO',
      afterLabel: 'ESTATEMOTION TWILIGHT ENHANCEMENT',
      beforeImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    },
    formatOptions: {},
    galleryImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['AI Visuals', 'Twilight', 'Day to Dusk', 'Sky Replacement']
  },
  {
    id: 'proj-6',
    slug: 'new-development-3d',
    title: 'New Development Concept',
    category: '3D Visualization',
    categoryGroup: '3D',
    serviceUsed: '3D Property & Layout Visualization',
    status: 'CONCEPT PROJECT',
    badgeType: '3D CONCEPT',
    thumbnail: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    sqft: 'Architectural Render',
    location: 'Austin, TX',
    shortDesc: '3D isometric structural floor plan and architectural design render demonstrating spatial layout before ground break.',
    approach: 'Helps developers and investors communicate unbuilt room flow, window placements, and interior proportions clearly.',
    highlights: ['3D Isometric perspective', 'Dimensioned layout callouts', 'Proposed interior textures', 'Unbuilt concept visualization'],
    exampleDeliverables: ['1x 3D Floorplan Model Render', '1x Isometric High-Res Layout Graphic'],
    formatOptions: {},
    galleryImages: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['3D', 'Architectural Render', 'Floorplan', 'Development']
  },
  {
    id: 'proj-7',
    slug: 'downtown-rental-reel',
    title: 'Downtown Loft Reel',
    category: 'Social Property Reel',
    categoryGroup: 'Social Reels',
    serviceUsed: 'Short-Form Property Reels (9:16)',
    status: 'DEMO PROJECT',
    badgeType: 'REEL',
    thumbnail: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-41583-large.mp4',
    verticalVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-41583-large.mp4',
    sqft: '1,400 sq ft',
    location: 'Downtown Seattle, WA',
    shortDesc: 'Fast-paced vertical reel edited specifically for Instagram Reels, TikTok, and YouTube Shorts with trending audio sync.',
    approach: 'Uses snappy cuts, dynamic light movement, animated captions, and realtor lower-third branding to capture mobile viewers in under 20 seconds.',
    highlights: ['9:16 vertical optimization', 'Dynamic caption overlays', 'Audio beatsync', 'Agent branding card'],
    exampleDeliverables: ['1x 15-second Vertical Reel', '1x 30-second Extended Vertical Tour'],
    formatOptions: {
      vertical: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-41583-large.mp4'
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Social Reels', '9:16 Vertical', 'TikTok', 'Instagram']
  },
  {
    id: 'proj-8',
    slug: 'suburban-modern-haven',
    title: 'Suburban Modern Residence',
    category: 'Cinematic Walkthrough',
    categoryGroup: 'Homes',
    serviceUsed: 'AI Property Walkthrough Video',
    status: 'DEMO PROJECT',
    badgeType: 'DEMO PROJECT',
    thumbnail: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-exterior-of-a-luxurious-modern-house-41581-large.mp4',
    sqft: '4,200 sq ft',
    location: 'Denver, CO',
    shortDesc: 'Smooth 4K video walkthrough showcasing residential living spaces, kitchen island flow, and landscaped back yard.',
    approach: 'Focuses on family living comfort, natural sunlight transitions between primary living spaces, and clean architectural lines.',
    highlights: ['Family living flow', 'Chef kitchen showcase', 'Primary suite tour', 'Landscaped patio'],
    exampleDeliverables: ['1x 60s Walkthrough Video (16:9)', '1x 9:16 Social Teaser'],
    formatOptions: {
      landscape: 'https://assets.mixkit.co/videos/preview/mixkit-exterior-of-a-luxurious-modern-house-41581-large.mp4'
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Homes', 'Residential', 'Walkthrough', 'Family']
  }
];

export const DEMO_WORKFLOW_LIBRARY: DemoWorkflowItem[] = [
  {
    id: 'demo-wf-1',
    title: 'Home Walkthrough Demo',
    category: 'Residential Walkthrough',
    serviceName: 'AI Property Walkthrough Video',
    format: '16:9 4K Video + 9:16 Reel',
    description: 'Demonstrates how standard mobile or camera property photographs are transformed into a continuous 4K video walkthrough.',
    originalInput: 'Raw property photos & basic floorplan dimensions',
    aiProcess: 'Spatial motion synthesis, camera path generation & color grading',
    finalOutput: 'Fluid 4K video tour with ambient sound & agent lower-thirds',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-and-interior-41584-large.mp4',
    potentialUseCases: ['MLS Listing Embeds', 'Zillow Video Walkthrough', 'Agent YouTube Channel', 'Client Email Pitch']
  },
  {
    id: 'demo-wf-2',
    title: 'AI Day-to-Dusk Twilight Demo',
    category: 'Virtual Twilight',
    serviceName: 'Virtual Twilight & Sky Enhancements',
    format: 'High-Res Hero Listing Images',
    description: 'Shows how an overcast midday exterior capture is turned into an eye-catching golden hour twilight image.',
    originalInput: 'Midday overcast exterior photo',
    aiProcess: 'Sky replacement, ambient lighting temperature adjustment & window illumination',
    finalOutput: 'Glowing sunset twilight hero photo with warm window illumination',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    potentialUseCases: ['MLS Cover Photo', 'Social Media Carousel Cover', 'Print Marketing Flyers', 'Facebook Ad Banner']
  },
  {
    id: 'demo-wf-3',
    title: 'Land Tour & Acreage Demo',
    category: 'Land & Ranch',
    serviceName: 'Land & Acreage Aerial Video Tours',
    format: '4K Drone Aerial + Graphics',
    description: 'Displays how raw drone footage of vacant acreage is enhanced with digital boundary lines, road markers, and topo details.',
    originalInput: 'Unmarked high-altitude aerial drone video',
    aiProcess: 'Vector boundary mapping, elevation callout overlays & stabilizing',
    finalOutput: '4K land flyover video with clear digital boundary line graphics',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-and-a-forest-41586-large.mp4',
    potentialUseCases: ['LandBroker MLS', 'Out-of-State Buyer Pitches', 'Commercial Land Presentations', 'Social Media Teasers']
  },
  {
    id: 'demo-wf-4',
    title: 'Airbnb Amenity Demo',
    category: 'Short-Term Rental',
    serviceName: 'Airbnb & Short-Term Rental Media Kits',
    format: '9:16 Reel & Cover Set',
    description: 'Showcases how short-term rentals present key amenities like pools, firepits, and views to drive Airbnb bookings.',
    originalInput: 'Amenity photos & host guide notes',
    aiProcess: 'Color saturation balance, feature highlight editing & 9:16 cropping',
    finalOutput: 'High-converting Airbnb cover set and 15-second amenity highlight video',
    thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-a-pool-and-view-of-the-sea-41582-large.mp4',
    potentialUseCases: ['Airbnb Listing Gallery', 'VRBO Cover Photo', 'Direct Booking Site Video', 'Instagram Travel Reels']
  },
  {
    id: 'demo-wf-5',
    title: 'Virtual Staging Demo',
    category: 'Interior Staging',
    serviceName: 'AI Virtual Staging & Image Enhancement',
    format: 'High-Res Staged Photos',
    description: 'Demonstrates empty room generative spatial furniture placement without modifying underlying architectural walls or windows.',
    originalInput: 'Empty vacant room photography',
    aiProcess: 'Generative interior furniture placement, floor reflection & shadow mapping',
    finalOutput: 'Beautifully staged luxury living room image',
    thumbnail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    potentialUseCases: ['Vacant Property Listings', 'Fixer-Upper Visual Potential', 'New Construction Marketing', 'MLS Image Carousel']
  },
  {
    id: 'demo-wf-6',
    title: '3D Floorplan & Dimensional Demo',
    category: '3D Layout',
    serviceName: '3D Property & Layout Visualization',
    format: 'Interactive 3D Render',
    description: 'Converts 2D blueprint drawings or floor measurements into a clean 3D isometric perspective model.',
    originalInput: '2D blueprint floorplan or rough room measurements',
    aiProcess: '3D mesh extrusion, texture assignment & isometric camera setup',
    finalOutput: 'Interactive 3D dimensional floor plan graphic',
    thumbnail: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    potentialUseCases: ['Remote Buyer Presentations', 'Complex Property Layouts', 'Print Listing Brochures', 'Website Embeds']
  },
  {
    id: 'demo-wf-7',
    title: 'Social Reel Demo (9:16)',
    category: 'Social Media',
    serviceName: 'Short-Form Property Reels (9:16)',
    format: '9:16 Vertical HD Video',
    description: 'Demonstrates fast-paced 15–30 second property teaser edits tailored for Instagram Reels, TikTok, and YouTube Shorts.',
    originalInput: 'Horizontal video clips or photo highlights',
    aiProcess: 'Vertical smart crop, audio beat-syncing & animated subtitle generation',
    finalOutput: 'High-engagement vertical reel with agent contact endscreen',
    thumbnail: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-41583-large.mp4',
    potentialUseCases: ['Instagram Reels', 'TikTok Listing Teasers', 'YouTube Shorts', 'WhatsApp Status Stories']
  },
  {
    id: 'demo-wf-8',
    title: 'AI Image Enhancement Demo',
    category: 'Image Polish',
    serviceName: 'Virtual Twilight & Sky Enhancements',
    format: 'HDR Enhanced Imagery',
    description: 'Demonstrates de-cluttering, lawn greening, perspective correction, and HDR light balance.',
    originalInput: 'Dull camera photo with overcast sky and dry lawn',
    aiProcess: 'HDR contrast tone-mapping, lawn color touchup & perspective alignment',
    finalOutput: 'Vibrant, crystal-clear listing photograph with sky enhancement',
    thumbnail: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80',
    potentialUseCases: ['All MLS Listings', 'Marketing Print Materials', 'Social Posts', 'Website Hero Banners']
  }
];
