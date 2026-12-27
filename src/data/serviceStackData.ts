import type { MediaItem } from './siteContent';

export interface ServiceStackItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  italicWord: string;
  description: string;
  highlightMetric?: string;
  highlightLabel?: string;
  capabilities: string[];
  image: string;
  gallery: MediaItem[];
  inquiryLabel: string;
  theme: 'dark' | 'ivory' | 'charcoal' | 'vermilion-tint';
}

export const SERVICE_STACK: ServiceStackItem[] = [
  {
    id: 'non-traditional-media',
    index: '01',
    eyebrow: 'Media Planning & Buying',
    title: 'Non-Traditional',
    italicWord: 'Media',
    description:
      'Bypassing the clutter of conventional advertising with inventive, high-recall formats that deliver a distinct brand identity—even on agile budgets.',
    highlightMetric: '360°',
    highlightLabel: 'Unconventional Reach',
    capabilities: [
      'Cinema Advertising & Activation',
      'OTT Advertising',
      'Radio Advertising',
      'Utility Bills',
      'Golf Course Branding',
      'ATM Advertising',
      'In-film Brand Association',
      'RWA Branding',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/ooh-1.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-1.jpg', title: 'Non-Traditional Outdoor Strategy', caption: 'High-impact ambient & unconventional formats' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/cinema-hero.jpg', title: 'Cinema & OTT Planning', caption: 'Targeted entertainment media ecosystems' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/radio-main.jpg', title: 'Audio & Broadcast Mix', caption: 'Cost-effective mass connection' },
    ],
    inquiryLabel: 'Media Planning & Buying',
    theme: 'dark',
  },
  {
    id: 'cinema-advertising',
    index: '02',
    eyebrow: 'Nationwide Screen Network',
    title: 'Cinema',
    italicWord: 'Advertising',
    description:
      'Nationwide reach penetrating deep into every region with low ad avoidance, unmatched brand recall, and rigorous monitoring and targeting across On-Screen, Off-Screen, and Foyer Activations.',
    highlightMetric: '9,000+',
    highlightLabel: 'Cinema Screens',
    capabilities: [
      'On-Screen: Video Ads & Slide Shows',
      'Video Format Conversion & Censor Certification',
      'Off-Screen: Digital Screens & Tent Cards',
      'Posters & Backlit Frames',
      'Foyer Activation: Standees & Showcases',
      'Sampling & Sales-Driven Activities',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/cinema-onscreen.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/cinema-hero.jpg', title: '9,000+ Cinema Screens', caption: 'Nationwide multiplex & single-screen network' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/cinema-onscreen.jpg', title: 'On-Screen Advertising', caption: 'Video ads, slide shows & censorship certification' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/cinema-offscreen.jpg', title: 'Off-Screen Branding', caption: 'Digital lobby screens, tent cards, posters & backlit frames' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/cinema-activation.jpg', title: 'Lobby Activations', caption: 'Standees, product showcases, sampling & live demos' },
    ],
    inquiryLabel: 'Media Planning & Buying',
    theme: 'ivory',
  },
  {
    id: 'radio-ooh',
    index: '03',
    eyebrow: 'Broadcast & Urban Dominance',
    title: 'Radio &',
    italicWord: 'Out-Of-Home',
    description:
      'Flexible, immediate audio storytelling paired with monumental urban visibility—commanding attention across commutes, airports, transit corridors, and digital streetscapes.',
    highlightMetric: '24/7',
    highlightLabel: 'High-Frequency Presence',
    capabilities: [
      'Radio: Cost-Effective Mass & 1:1 Reach',
      'Strong Call-To-Action Broadcast Mix',
      'OOH: Traditional & Ambient Formats',
      'Digital Boards (DOOH)',
      'Airport Advertising',
      'Innovations & Bus Branding',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/ooh-4.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-1.jpg', title: 'Traditional Large Format OOH', caption: 'High-visibility outdoor hoardings' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-2.jpg', title: 'Urban & Transit Branding', caption: 'Citywide commuter visibility' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-3.jpg', title: 'Digital & Ambient Boards', caption: 'Innovative DOOH & street installations' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-4.jpg', title: 'Airport Media', caption: 'Premium high-intent travel audiences' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/radio-main.jpg', title: 'Radio Campaigns', caption: 'Flexible, anywhere & anytime connection' },
    ],
    inquiryLabel: 'Media Planning & Buying',
    theme: 'charcoal',
  },
  {
    id: 'events-mice',
    index: '04',
    eyebrow: 'Experiential Marketing',
    title: 'Events &',
    italicWord: 'MICE',
    description:
      'We don’t just plan events — we architect bespoke human experiences aligned with your brand message, measuring impact and value before, during, and after every execution.',
    highlightMetric: '5,000+',
    highlightLabel: 'Projects Executed',
    capabilities: [
      'Product Launches & Brand Galas',
      'Corporate Conferences & Summits',
      'Incentive Programs & MICE',
      'End-to-End Show Production',
      'Stage, Lighting & Direction',
      'Pre / During / Post Impact Measurement',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/event-1.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-1.jpg', title: 'Grand Stage Production', caption: 'Full-scale corporate & brand event curation' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-2.jpg', title: 'Bespoke Launch Experiences', caption: 'Impactful staging, lighting & audience engagement' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-3.jpg', title: 'Corporate Galas & Summits', caption: 'End-to-end MICE & delegate management' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-4.jpg', title: 'Live Entertainment', caption: 'Seamless production & show direction' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-5.jpg', title: 'Conference Environments', caption: 'Spatial branding & delegate hospitality' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-6.jpg', title: 'Brand Celebrations', caption: 'Moments engineered to last' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-7.jpg', title: 'Pan-India Execution', caption: 'Multi-city precision' },
    ],
    inquiryLabel: 'Experiential Marketing',
    theme: 'ivory',
  },
  {
    id: 'brand-activation',
    index: '05',
    eyebrow: 'Consumer Engagement',
    title: 'Brand',
    italicWord: 'Activation',
    description:
      'Initiating genuine relationships between consumer and brand—from intimate in-store sampling promotions to high-footfall sidewalk pop-ups and multi-city roadshows.',
    highlightMetric: '500+',
    highlightLabel: 'Brands Activated',
    capabilities: [
      'In-Store & Mall Sampling',
      'Sidewalk Pop-Up Experiences',
      'Multi-City Promotional Roadshows',
      'Interactive Consumer Zones',
      'Custom Fabrication & Staffing',
      'Conversion-Focused On-Ground Trials',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/activation-main.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-main.jpg', title: 'Experiential Brand Activation', caption: 'Creating opportunity & motivation to engage' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-1.jpg', title: 'Live Consumer Touchpoints', caption: 'High-energy on-ground execution' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-2.jpg', title: 'Mall & Pop-Up Installations', caption: 'High-footfall interactive zones' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-3.jpg', title: 'Sampling Promotions', caption: 'Direct product trial & feedback' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-4.jpg', title: 'Regional Roadshows', caption: 'Scaling narratives across cities' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-5.jpg', title: 'Retail Pop-Up Shops', caption: 'End-to-end build & brand ambassadors' },
    ],
    inquiryLabel: 'Experiential Marketing',
    theme: 'dark',
  },
  {
    id: 'exhibitions',
    index: '06',
    eyebrow: 'Domestic & Global Trade',
    title: 'Exhibitions &',
    italicWord: 'Pavilions',
    description:
      'India’s trusted partner for trade promotion solutions domestically and internationally—connecting industry leaders, governments, delegates, and export markets.',
    highlightMetric: '14+',
    highlightLabel: 'Countries Delivered',
    capabilities: [
      'Turnkey Stall Design & Fabrication',
      'Visitor Management & Social Campaigns',
      'Conference Program & Delegate Mobilization',
      'Onsite Logistics & Vendor Coordination',
      'Government & B2B Trade Facilitation',
      'Post-Show Performance Analytics',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/exhibition-1.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-main.jpg', title: 'Flagship Trade Exhibition', caption: 'Domestic & international trade platforms' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-1.jpg', title: 'Custom Stall Architecture', caption: 'Design, fabrication & exhibitor support' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-2.jpg', title: 'Country & Sector Pavilions', caption: 'Showcasing quality offerings globally' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-3.jpg', title: 'Enterprise Showcase Floors', caption: 'Seamless layout & visitor flow' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-4.jpg', title: 'B2B Networking Environments', caption: 'Facilitating export & trade partnerships' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-dp1.jpg', title: 'Turnkey Pavilion Delivery', caption: 'Concept through final handover' },
    ],
    inquiryLabel: 'International Projects',
    theme: 'charcoal',
  },
  {
    id: 'creative-digital',
    index: '07',
    eyebrow: 'Design, Data & Virtual',
    title: 'Creative, Digital',
    italicWord: '& Content',
    description:
      'Uniting brand manuals, ad films, and documentaries with a proprietary Data Management Platform, hyperlocal targeting, influencers, smart chat-bots, and immersive virtual events.',
    highlightMetric: 'DMP',
    highlightLabel: 'Proprietary Data Engine',
    capabilities: [
      'Brand Identity, Manuals & Campaign Design',
      'Ad Films, Documentaries & Short Films',
      'Social Media & Paid Performance Marketing',
      'Web Design, Development & Smart Chat-Bots',
      'Hyperlocal Targeting & Analytics',
      'Influencer, Blogger, Vlogger & Virtual Events',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/av-1.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/creative-main.png', title: 'Creative Studio', caption: 'Static brand identity & dynamic campaign design' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-1.jpg', title: 'Ad Films & Commercials', caption: 'High-production visual storytelling' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-2.jpg', title: 'Studio & Documentary Production', caption: 'Script-to-screen direction' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-3.jpg', title: 'Event & Brand Films', caption: 'Capturing energy & human impact' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-4.jpg', title: 'Digital & Vertical Content', caption: 'Engineered for modern attention' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/virtual-1.jpg', title: '3D Virtual Exhibition Halls', caption: 'Global digital trade shows' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/virtual-2.jpg', title: 'Live Virtual Keynotes', caption: 'Borderless audience engagement' },
    ],
    inquiryLabel: 'Digital Marketing',
    theme: 'ivory',
  },
  {
    id: 'retail-experiences',
    index: '08',
    eyebrow: 'Architecture & Spaces',
    title: 'Retail',
    italicWord: 'Experiences',
    description:
      'Blending graphic design, architecture, industrial design, and precision execution to turn stores, offices, and point-of-sale environments into lasting competitive advantages.',
    highlightMetric: '360°',
    highlightLabel: 'Turnkey Store Rollouts',
    capabilities: [
      'Turnkey Store & Showroom Projects',
      'In-Shop & Corporate Office Branding',
      'POS Displays & Fixture Innovation',
      'Industrial & Environmental Design',
      'Multi-City Fabrication & Installation',
      'Spatial Storytelling That Converts',
    ],
    image: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-1.jpg',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-1.jpg', title: 'Turnkey Showroom Build', caption: 'Architecture, design & execution blended' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-2.jpg', title: 'In-Shop Branding Systems', caption: 'Cohesive spatial identity across touchpoints' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-3.jpg', title: 'POS & Fixture Design', caption: 'High-conversion retail visibility' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/retail-1.jpg', title: 'Immersive Store Experience', caption: 'Built for differentiation & brand recall' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/retail-2.png', title: 'Rollout Systems', caption: 'Scalable retail architecture' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/retail-3.png', title: 'Office & Brand Spaces', caption: 'Transforming workplaces into brand hubs' },
    ],
    inquiryLabel: 'Retail in Detail',
    theme: 'dark',
  },
];
