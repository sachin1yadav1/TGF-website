export interface MediaItem {
  src: string;
  title: string;
  caption?: string;
}

export interface CampaignWork {
  id: string;
  title: string;
  brand: string;
  category: string;
  year: string;
  type: 'video' | 'poster';
  videoUrl?: string;
  posterUrl?: string;
  aspect: 'portrait' | 'landscape';
  description: string;
}

export interface InternationalProject {
  id: string;
  title: string;
  location: string;
  country: string;
  image: string;
  tag: string;
  description: string;
}

export type TeamCategory = 'All' | 'Leadership' | 'Senior Management' | 'Core Team' | 'International Associates';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: Exclude<TeamCategory, 'All'>;
  image: string;
  region?: string;
}

export const BRAND = {
  name: 'The Ganges Factor',
  shortName: 'TGF',
  tagline: 'THE BRAND GROWTH ENGINE',
  missionQuote:
    'Empowering brands to narrate their unique stories and connect their audiences to achieve the end goal – that’s delivering business.',
  subHeadline: 'We know how to build brand awareness best & effectively.',
  subSupporting: 'We can do a lot with a little, to reach the right audience.',
  aboutStory:
    'We are a collective of creative brand builders and marketers that generate strategic Business Results. A versatile entity, skillfully operating in the fields of creativity, technology and everything that makes you stop and stare. We transform a brand’s journey into a vibrant growth platform by crafting meaningful Human Experiences.',
  approachIntro:
    'Every project is different, but we have found that the following approach leads to the most consistently inspiring outcomes:',
  phones: [
    { label: '+91 98113 05705', href: 'tel:+919811305705', primary: true },
    { label: '+91 84509 62290', href: 'tel:+918450962290', primary: false },
    { label: '+91 62913 15049', href: 'tel:+916291315049', primary: false },
  ],
  email: 'amitava@tgf.net.in',
  website: 'https://tgfglobal.co',
  logo: 'https://cdn1.crazyhost.in/tgf/images/logo.png',
  logoFull: 'https://cdn1.crazyhost.in/tgf/images/logo-full.png',
};

export const HERO_STATS = [
  { value: 100, suffix: '+', label: 'Years Combined Experience' },
  { value: 500, suffix: '+', label: 'Brands Handled' },
  { value: 5000, suffix: '+', label: 'Projects Delivered' },
  { value: 14, suffix: '+', label: 'Countries Reached' },
  { value: 9000, suffix: '+', label: 'Cinema Screens' },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Listen',
    desc: 'We start by hearing your brand story, ambitions, audience realities, and business objectives.',
  },
  {
    step: '02',
    title: 'Understand',
    desc: 'Translating category nuance, consumer psychology, and budget realities into sharp strategic clarity.',
  },
  {
    step: '03',
    title: 'Explore',
    desc: 'Uncovering unconventional media, experiential formats, and global partnerships that break clutter.',
  },
  {
    step: '04',
    title: 'Create',
    desc: 'Crafting bold identities, films, spatial concepts, and campaigns that make audiences stop and stare.',
  },
  {
    step: '05',
    title: 'Optimize',
    desc: 'Sharpening reach, frequency, fabrication efficiency, and ROI before a single asset goes live.',
  },
  {
    step: '06',
    title: 'Deploy',
    desc: 'Turnkey execution across 9,000+ cinema screens, pan-India cities, and 14+ international markets.',
  },
  {
    step: '07',
    title: 'Assess',
    desc: 'Measuring impact before, during, and after execution with transparent reporting and business results.',
  },
];

export const INDIA_HUBS = [
  { name: 'Delhi', role: 'North Hub', top: '28%', left: '36%' },
  { name: 'Bhopal', role: 'Central Hub', top: '44%', left: '36%' },
  { name: 'Kolkata', role: 'East Hub', top: '48%', left: '65%' },
  { name: 'Mumbai', role: 'West Hub', top: '59%', left: '26%' },
  { name: 'Bengaluru', role: 'South Hub', top: '76%', left: '37%' },
  { name: 'Chennai', role: 'South Hub', top: '78%', left: '44%' },
];

export const FEATURED_CASE_STUDY = {
  eyebrow: 'FEATURED 360° CAMPAIGN',
  title: 'Fujifilm INSTAX × PVR INOX',
  subtitle: 'Real Moments. Bigger Together.',
  summary:
    'Amplified through onscreen advertising, cinema lobby video walls, on-ground activations, and PVR INOX digital assets across India.',
  image: 'https://cdn1.crazyhost.in/tgf/images/work-instax-poster.png',
  videoUrl: 'https://cdn1.crazyhost.in/tgf/videos/INSTAX-PVR26.mp4',
  stats: [
    { value: '3 Mn', label: 'Campaign Footprint' },
    { value: '26', label: 'Cinemas' },
    { value: '50', label: 'Auditoriums' },
    { value: '9', label: 'Cities' },
    { value: '2,000+', label: 'Queries Generated' },
    { value: '200+', label: 'Products Sold' },
  ],
};

export const MARQUEE_ROW_1 = [
  'Media Planning & Buying',
  'Cinema Advertising',
  'Radio Advertising',
  'Out-Of-Home (OOH)',
  'Experiential Marketing',
  'Events & MICE',
];

export const MARQUEE_ROW_2 = [
  'Brand Activation',
  'Global Exhibitions',
  'Creative & Film',
  'Digital Marketing',
  'Virtual Events',
  'Retail Experiences',
];

export type ServicePillarId = 'media' | 'experiential' | 'digital' | 'retail';

export const SERVICE_PILLARS: Array<{
  id: ServicePillarId;
  label: string;
  shortLabel: string;
  index: string;
  tagline: string;
  subLinks: Array<{ label: string; anchor: string }>;
}> = [
  {
    id: 'media',
    label: 'Media Planning & Buying',
    shortLabel: 'Media & Buying',
    index: '01',
    tagline: 'Bypassing traditional clutter with high-recall cinema, radio, OOH & non-traditional media.',
    subLinks: [
      { label: 'Non-Traditional Media', anchor: 'non-traditional' },
      { label: 'Cinema Advertising', anchor: 'cinema' },
      { label: 'Radio Advertising', anchor: 'radio' },
      { label: 'OOH', anchor: 'ooh' },
    ],
  },
  {
    id: 'experiential',
    label: 'Experiential Marketing',
    shortLabel: 'Experiential',
    index: '02',
    tagline: 'Bespoke events, brand activations, global exhibitions, MICE & virtual experiences.',
    subLinks: [
      { label: 'Events & MICE', anchor: 'events' },
      { label: 'Brand Activation', anchor: 'activation' },
      { label: 'Exhibition', anchor: 'exhibition' },
      { label: 'Virtual Events', anchor: 'virtual' },
    ],
  },
  {
    id: 'digital',
    label: 'Creative, Digital & Content',
    shortLabel: 'Creative & Digital',
    index: '03',
    tagline: 'From brand manuals and ad films to hyperlocal DMP targeting, influencers & AI chatbots.',
    subLinks: [
      { label: 'Creative Studio', anchor: 'creative' },
      { label: 'Digital Marketing', anchor: 'digital-mkt' },
      { label: 'Audio & Video Content', anchor: 'av-content' },
    ],
  },
  {
    id: 'retail',
    label: 'Retail Experiences',
    shortLabel: 'Retail',
    index: '04',
    tagline: 'Multi-disciplinary store design, turnkey projects, in-shop branding & POS execution.',
    subLinks: [
      { label: 'Turn Key Projects', anchor: 'retail-section' },
      { label: 'In Shop / Office Branding', anchor: 'retail-section' },
      { label: 'POS Branding', anchor: 'retail-section' },
    ],
  },
];

export const MEDIA_CONTENT = {
  nonTraditional: {
    title: 'Non-Traditional Media',
    description:
      'Non-traditional media are relatively inexpensive and there is essentially no limit to the creativity to market a brand. It gives a brand a unique identity distinct from those of competing brands, bypassing the clutter of traditional advertising.',
    subtext: 'We help you explore alternative options on limited budgets with greater impact.',
    items: [
      'Cinema Advertising & Activation',
      'OTT Advertising',
      'Radio Advertising',
      'Utility Bills',
      'Golf Course Branding',
      'ATM Advertising',
      'In-film Brand Association',
      'RWA Branding',
    ],
  },
  cinema: {
    title: 'Cinema Advertising',
    heroImage: 'https://cdn1.crazyhost.in/tgf/images/cinema-hero.jpg',
    stat: '9,000+ Cinema Screens Nationwide',
    description:
      'We deliver nationwide reach of more than 9,000 Cinema Screens penetrating deep into all the regions with a plethora of options in On-Screen & Off-Screen Advertising. With low ad avoidance, high brand recall and great monitoring and targeting systems in place.',
    pillars: [
      {
        title: 'ON SCREEN',
        image: 'https://cdn1.crazyhost.in/tgf/images/cinema-onscreen.jpg',
        items: ['Video Ads', 'Slide Show', 'Video Format Conversion', 'Censorship Certification'],
      },
      {
        title: 'OFF SCREEN',
        image: 'https://cdn1.crazyhost.in/tgf/images/cinema-offscreen.jpg',
        items: ['Digital Screen', 'Tent Card', 'Poster', 'Backlit Frames'],
      },
      {
        title: 'ACTIVATION',
        image: 'https://cdn1.crazyhost.in/tgf/images/cinema-activation.jpg',
        items: ['Standee', 'Product Showcase', 'Sampling', 'Sales Driven Activities'],
      },
    ],
  },
  radio: {
    title: 'Radio Advertising',
    image: 'https://cdn1.crazyhost.in/tgf/images/radio-main.jpg',
    benefits: [
      'Reaches a huge audience',
      'Cost effective medium',
      'Integral part of promotion mix',
      'Anywhere & anytime media',
      'One to one connection',
      'Flexible & immediate',
      'Provides a strong platform for CALL-TO-ACTION',
    ],
  },
  ooh: {
    title: 'Out-Of-Home (OOH)',
    formats: ['Traditional', 'Ambient', 'Digital Boards', 'Airport', 'Innovations', 'Bus Branding'],
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-1.jpg', title: 'Large Format Outdoor Campaign', caption: 'High-visibility traditional & ambient billboards' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-2.jpg', title: 'Transit & Urban Visibility', caption: 'Strategic commuter & arterial route dominance' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-3.jpg', title: 'Digital & Ambient Boards', caption: 'Dynamic DOOH & innovative street installations' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/ooh-4.jpg', title: 'Airport & Premium Formats', caption: 'Capturing high-intent affluent audiences' },
    ] as MediaItem[],
  },
};

export const EXPERIENTIAL_CONTENT = {
  intro:
    'We tailor events to strategically fit the brand message. We position the events seamlessly into creative ideas so that the products get the intended eyeballs. We measure the impact and the value of the event before, during and after the execution.',
  heroImage: 'https://cdn1.crazyhost.in/tgf/images/experiential-main.jpg',
  pillars: ['Events', 'Activations & Promotions', 'Exhibitions', 'MICE'],
  events: {
    title: 'Events & MICE',
    description:
      'Welcome to TGF Events, where we don’t just plan events – we craft experiences that leave a lasting impression. As experts in the field of event management, we specialize in curating bespoke occasions tailored to your unique vision and needs.',
    subtext: 'We measure the impact and the value of the event before, during and after the execution.',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-1.jpg', title: 'Grand Stage Production', caption: 'Full-scale corporate & brand event curation' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-2.jpg', title: 'Bespoke Launch Experiences', caption: 'Impactful staging, lighting & audience engagement' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-3.jpg', title: 'Corporate Gala & Summits', caption: 'End-to-end MICE & delegate management' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-4.jpg', title: 'Live Entertainment & Shows', caption: 'Seamless production & show direction' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-5.jpg', title: 'Conference Environments', caption: 'High-impact spatial branding & hospitality' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-6.jpg', title: 'Brand Celebration Events', caption: 'Creating moments audiences remember' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/event-7.jpg', title: 'Pan-India Live Events', caption: 'Multi-city flawless execution' },
    ] as MediaItem[],
  },
  activation: {
    title: 'Brand Activation',
    heroImage: 'https://cdn1.crazyhost.in/tgf/images/activation-main.jpg',
    paragraphs: [
      'Here at TGF, we specialise in brand activations and promotions.',
      'Brand activations and promotions initiate a relationship between the consumer and brand, by providing the opportunity and the motivation for the consumer to engage with the brand.',
      'Activations can take place just about anywhere and virtually in any form – from an in-store sampling promotion to a sidewalk pop-up shop. TGF brings it all together to create brand activations with great results.',
    ],
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-1.jpg', title: 'On-Ground Brand Activation', caption: 'Direct consumer interaction & product trials' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-2.jpg', title: 'Interactive Mall & Pop-Up Setup', caption: 'High-footfall experiential zones' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-3.jpg', title: 'Sampling & Consumer Engagement', caption: 'Driving awareness to immediate action' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-4.jpg', title: 'Promotional Roadshows', caption: 'Scaling brand stories across markets' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/activation-5.jpg', title: 'Retail & Event Pop-Ups', caption: 'Custom fabrication & trained brand ambassadors' },
    ] as MediaItem[],
  },
  exhibition: {
    title: 'Exhibition Management',
    heroImage: 'https://cdn1.crazyhost.in/tgf/images/exhibition-main.jpg',
    intro:
      'TGF is the leading provider of trade promotion solutions, both domestically and internationally. We aim to create impactful exhibitions and events serving as platforms for businesses to showcase offerings, network, and explore growth opportunities.',
    servicesOffered: [
      {
        heading: 'Exhibition Management',
        text: 'Design & Fabrication of stalls, Development of Promotional content, Layout management, Exhibitor support.',
      },
      {
        heading: 'Visitor Management',
        text: 'Targeted segment identification and Social Media Campaigns.',
      },
      {
        heading: 'Conference Program',
        text: 'Speaker identification, Delegate mobilization.',
      },
      {
        heading: 'Onsite Management',
        text: 'Vendor coordination, oversight of sessions and logistics.',
      },
      {
        heading: 'Post-Show Reporting',
        text: 'Analysis of Exhibitor performance, and Visitor feedback.',
      },
    ],
    keyFeatures: [
      {
        heading: 'Promotion of Sector-Specific Trade',
        text: 'Highlighting quality products/services to stakeholders from India and abroad.',
      },
      {
        heading: 'Engagement with Government',
        text: 'Organizing and facilitating collaboration between industries and government bodies.',
      },
      {
        heading: 'Exploration of Export & Investment Opportunities',
        text: 'Identifying export prospects, investment opportunities, and partnerships.',
      },
      {
        heading: 'Facilitating Business Meetings',
        text: 'Organizing B2B meetings to foster trade relationships.',
      },
    ],
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-1.jpg', title: 'Custom Stall Architecture', caption: 'Turnkey exhibition booth design & fabrication' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-2.jpg', title: 'Trade Show Pavilions', caption: 'Immersive spatial storytelling for B2B buyers' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-3.jpg', title: 'Enterprise Showcase Floor', caption: 'High-impact lighting, display & delegate flow' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-4.jpg', title: 'Domestic & Global Expos', caption: 'Full onsite logistics & vendor coordination' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/exhibition-dp1.jpg', title: 'Flagship Pavilion Execution', caption: 'End-to-end delivery from concept to handover' },
    ] as MediaItem[],
  },
  virtualEvents: {
    title: 'Virtual Events',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/virtual-1.jpg', title: '3D Virtual Exhibition Halls', caption: 'Interactive digital trade shows & booths' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/virtual-2.jpg', title: 'Live Global Webcasts', caption: 'Connecting audiences worldwide without borders' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/virtual-3.jpg', title: 'Digital Auditoriums & Stages', caption: 'Keynotes, panels & live Q&A engagement' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/virtual-4.jpg', title: 'Hybrid Event Experiences', caption: 'Blending physical staging with virtual scale' },
    ] as MediaItem[],
  },
};

export const DIGITAL_CONTENT = {
  creative: {
    title: 'Creative Studio',
    image: 'https://cdn1.crazyhost.in/tgf/images/creative-main.png',
    tracks: [
      {
        type: 'Static',
        desc: 'Brand identity with state-of-the-art brand manual, Ads for newspaper, social media, OOH, campaign design, and more.',
      },
      {
        type: 'Dynamic',
        desc: 'Ad Films, interactive experiences, documentaries, and short films crafted to make audiences stop and stare.',
      },
    ],
  },
  digital: {
    title: 'Digital Marketing',
    image: 'https://cdn1.crazyhost.in/tgf/images/digital-main.png',
    capabilities: [
      'Social Media Marketing',
      'Paid & Performance Marketing',
      'Web Design & Development',
      'Proprietary Data Management Platform',
      'Hyperlocal Targeting for Digital Campaigns',
      'Analytics and Monitoring',
      'Influencer, Blogger & Vlogger Marketing',
      'Audio & Video Content',
      'Smart Chat-Bots',
    ],
  },
  avContent: {
    title: 'Audio & Video Content',
    gallery: [
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-1.jpg', title: 'Brand Films & Commercials', caption: 'High-production visual storytelling' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-2.jpg', title: 'Studio Shoot & Production', caption: 'Script-to-screen creative direction' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-3.jpg', title: 'Documentaries & Event Films', caption: 'Capturing energy & human impact' },
      { src: 'https://cdn1.crazyhost.in/tgf/images/av-4.jpg', title: 'Social & Digital Reels', caption: 'Thumb-stopping vertical & widescreen formats' },
    ] as MediaItem[],
  },
};

export const RETAIL_CONTENT = {
  title: 'Retail Experiences',
  description:
    'TGF offers a plethora of service offerings that create enhanced customer store experiences. We apply a multi-disciplinary approach, providing tailor-made experiences for clients that have tangible, positive and far-reaching impacts on business. From graphic design to architecture to the nuances of industrial design to execution: we blend them all to drive retail experiences that augment brand positioning and allow differentiation from competitors.',
  pillars: [
    { title: 'Turn Key Projects', desc: 'Concept, industrial design, architecture, fabrication, and complete store rollout.' },
    { title: 'In Shop / Office Branding', desc: 'Environmental graphics, spatial identity, and immersive workplace & showroom branding.' },
    { title: 'POS Branding', desc: 'High-conversion point-of-sale displays, fixtures, standees & category visibility.' },
  ],
  gallery: [
    { src: 'https://cdn1.crazyhost.in/tgf/images/retail-1.jpg', title: 'Immersive Store Architecture', caption: 'Tailor-made retail environments built to convert' },
    { src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-1.jpg', title: 'Turnkey Showroom Build', caption: 'End-to-end graphic & industrial design execution' },
    { src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-2.jpg', title: 'In-Shop Branding Systems', caption: 'Cohesive brand presence across touchpoints' },
    { src: 'https://cdn1.crazyhost.in/tgf/images/retail-detail-3.jpg', title: 'POS & Display Innovation', caption: 'High-impact fixtures designed for differentiation' },
    { src: 'https://cdn1.crazyhost.in/tgf/images/retail-2.png', title: 'Retail Rollout Design', caption: 'Precision fabrication & scalable aesthetics' },
    { src: 'https://cdn1.crazyhost.in/tgf/images/retail-3.png', title: 'Office & Brand Spaces', caption: 'Turning spaces into brand storytelling hubs' },
  ] as MediaItem[],
};

export const RECENT_WORK: CampaignWork[] = [
  {
    id: 'instax-evo-2',
    title: 'INSTAX Evo 2 Launch',
    brand: 'Fujifilm INSTAX',
    category: 'Product Launch Film',
    year: '2026',
    type: 'video',
    videoUrl: 'https://cdn1.crazyhost.in/tgf/videos/INSTAX-Evo-2-Launch_2-1.mp4',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/work-instax-poster.png',
    aspect: 'portrait',
    description: 'High-energy experiential product launch film capturing the INSTAX Evo 2 unveiling experience.',
  },
  {
    id: 'instax-pvr',
    title: 'INSTAX × PVR Campaign',
    brand: 'Fujifilm INSTAX',
    category: 'Cinema Activation',
    year: '2026',
    type: 'video',
    videoUrl: 'https://cdn1.crazyhost.in/tgf/videos/INSTAX-PVR26.mp4',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/work-instax-poster.png',
    aspect: 'portrait',
    description: 'Nationwide cinema foyer activation and on-ground engagement across PVR multiplexes.',
  },
  {
    id: 'artize-kolkata',
    title: 'Artize Kolkata 2026',
    brand: 'Artize',
    category: 'Brand Experience',
    year: '2026',
    type: 'video',
    videoUrl: 'https://cdn1.crazyhost.in/tgf/videos/ARTIZE-KOKLATA26.mp4',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/event-1.jpg',
    aspect: 'portrait',
    description: 'Luxury showcase and curated experiential evening produced by TGF in Kolkata.',
  },
  {
    id: 'yokohama-vizag',
    title: 'Yokohama Vizag',
    brand: 'Yokohama',
    category: 'Event & Activation',
    year: '2026',
    type: 'video',
    videoUrl: 'https://cdn1.crazyhost.in/tgf/videos/YOKOHAMA-VIZAG-1.mp4',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/activation-main.jpg',
    aspect: 'portrait',
    description: 'Dynamic regional activation and brand showcase delivered in Visakhapatnam.',
  },
  {
    id: 'marham-instax-film',
    title: 'Marham × INSTAX',
    brand: 'Fujifilm INSTAX',
    category: 'Campaign Film',
    year: '2026',
    type: 'video',
    videoUrl: 'https://cdn1.crazyhost.in/tgf/videos/Marham_instax_v3-1.mp4',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/work-marham-poster.jpg',
    aspect: 'portrait',
    description: 'Creative storytelling collaboration pairing instant photography with emotive film.',
  },
  {
    id: 'instax-campaign-poster',
    title: 'INSTAX Campaign Key Visual',
    brand: 'Fujifilm INSTAX',
    category: 'Campaign Creative',
    year: '2026',
    type: 'poster',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/work-instax-poster.png',
    aspect: 'portrait',
    description: 'Key campaign identity and vertical static asset engineered for digital & cinema rollout.',
  },
  {
    id: 'marham-static-poster',
    title: 'Marham Static 9×16',
    brand: 'Fujifilm INSTAX',
    category: 'Print & Digital Static',
    year: '2026',
    type: 'poster',
    posterUrl: 'https://cdn1.crazyhost.in/tgf/images/work-marham-poster.jpg',
    aspect: 'portrait',
    description: 'Vertical 9×16 campaign poster designed for mobile-first engagement and social amplification.',
  },
];

export const INTERNATIONAL_CITIES = [
  { name: 'London', country: 'United Kingdom', region: 'Europe', x: 46, y: 28 },
  { name: 'Berlin', country: 'Germany', region: 'Europe', x: 52, y: 27 },
  { name: 'Prague', country: 'Czech Republic', region: 'Europe', x: 53.5, y: 31 },
  { name: 'Dubai', country: 'UAE', region: 'Middle East', x: 64, y: 49 },
  { name: 'Muscat', country: 'Oman', region: 'Middle East', x: 66, y: 52.5 },
  { name: 'Dhaka', country: 'Bangladesh', region: 'South Asia', x: 76, y: 50 },
  { name: 'Bangkok', country: 'Thailand', region: 'South East Asia', x: 81, y: 57 },
];

export const INTERNATIONAL_PROJECTS: InternationalProject[] = [
  {
    id: 'sharjah-tourism',
    title: 'Sharjah Tourism',
    location: 'Germany',
    country: 'Germany',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-sharjah.jpg',
    tag: 'Tourism Pavilion',
    description: 'Turnkey exhibition design, creative storytelling, and onsite implementation in Germany.',
  },
  {
    id: 'morocco-pavilion',
    title: 'Morocco Pavilion',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-morocco.jpg',
    tag: 'Country Pavilion',
    description: 'Culturally rich architectural pavilion crafted for high-impact global visitor engagement.',
  },
  {
    id: 'lexus-dubai',
    title: 'Lexus',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-lexus.jpg',
    tag: 'Automotive Showcase',
    description: 'Precision luxury brand installation and experiential display environment in Dubai.',
  },
  {
    id: 'mbzuai',
    title: 'MBZUAI',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-mbzuai.jpg',
    tag: 'Institutional Pavilion',
    description: 'Futuristic showcase for Mohamed bin Zayed University of Artificial Intelligence.',
  },
  {
    id: 'panasonic',
    title: 'Panasonic',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-panasonic.jpg',
    tag: 'Tech Exhibition',
    description: 'Interactive technology showcase zone blending product demos with spatial design.',
  },
  {
    id: 'dusit',
    title: 'Dusit',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-dusit.jpg',
    tag: 'Hospitality',
    description: 'Refined hospitality showcase uniting warm brand aesthetics with turnkey execution.',
  },
  {
    id: 'arab-health-1',
    title: 'Arab Health 2025 (India Pavilion)',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-arab-health-1.jpg',
    tag: 'Global Trade Expo',
    description: 'Flagship India Pavilion showcasing Indian healthcare innovation to global delegates.',
  },
  {
    id: 'arab-health-2',
    title: 'Arab Health 2025 (India Pavilion — View 2)',
    location: 'Dubai, UAE',
    country: 'UAE',
    image: 'https://cdn1.crazyhost.in/tgf/images/intl-arab-health-2.jpg',
    tag: 'Global Trade Expo',
    description: 'B2B meeting zones, sector-specific exhibitor pods & seamless pavilion coordination.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // Leadership
  { id: 'debojit', name: 'Debojit Banerjee', role: 'Founder', category: 'Leadership', image: 'https://cdn1.crazyhost.in/tgf/images/team-debojit.jpg' },
  { id: 'kaustav', name: 'Kaustav Niyogi', role: 'Chief Mentor', category: 'Leadership', image: 'https://cdn1.crazyhost.in/tgf/images/team-kaustav.jpg' },
  { id: 'roheet', name: 'Roheet Chadha', role: 'Co-Founder', category: 'Leadership', image: 'https://cdn1.crazyhost.in/tgf/images/team-roheet.jpg' },

  // Senior Management
  { id: 'neha', name: 'Neha Bajaaj', role: 'Business Head – Media & Brand Solutions', category: 'Senior Management', image: 'https://cdn1.crazyhost.in/tgf/images/team-neha.jpg' },
  { id: 'sumit', name: 'Sumit Singh', role: 'National Head – Agency Business', category: 'Senior Management', image: 'https://cdn1.crazyhost.in/tgf/images/team-sumit.jpg' },
  { id: 'jaydeep', name: 'Jaydeep Mazoomdar', role: 'Business Head & Co Curator – Experiential', category: 'Senior Management', image: 'https://cdn1.crazyhost.in/tgf/images/team-jaydeep.jpg' },
  { id: 'vinay', name: 'Vinay Abraham', role: 'Region Head – South', category: 'Senior Management', image: 'https://cdn1.crazyhost.in/tgf/images/team-vinay.jpg' },

  // Core Team
  { id: 'sanjay', name: 'Sanjay Verma', role: 'National Head – MICE', category: 'Core Team', image: 'https://cdn1.crazyhost.in/tgf/images/team-sanjay.jpg' },
  { id: 'arghya', name: 'Arghya Dey', role: 'National Head – Retail', category: 'Core Team', image: 'https://cdn1.crazyhost.in/tgf/images/team-arghya.jpg' },
  { id: 'ankit', name: 'Ankit Talan', role: 'Creative, Content & Digital', category: 'Core Team', image: 'https://cdn1.crazyhost.in/tgf/images/team-ankit.jpg' },
  { id: 'nikhilesh', name: 'Nikhilesh Datta Banik', role: 'Head – Planning & Strategy', category: 'Core Team', image: 'https://cdn1.crazyhost.in/tgf/images/team-nikhilesh.jpg' },
  { id: 'utkarsh', name: 'Utkarsh Tyagi', role: 'Finance', category: 'Core Team', image: 'https://cdn1.crazyhost.in/tgf/images/team-utkarsh.jpg' },

  // International Associates
  { id: 'gaurav', name: 'Gaurav Gupta', role: 'US & Canada', category: 'International Associates', image: 'https://cdn1.crazyhost.in/tgf/images/team-gaurav.jpg', region: 'North America' },
  { id: 'daniel', name: 'Daniel Kozik', role: 'Europe', category: 'International Associates', image: 'https://cdn1.crazyhost.in/tgf/images/team-daniel.jpg', region: 'Europe' },
  { id: 'philip', name: 'Philip', role: 'South East Asia', category: 'International Associates', image: 'https://cdn1.crazyhost.in/tgf/images/team-philip.jpg', region: 'SE Asia' },
  { id: 'praveen', name: 'Praveen Suri', role: 'GCC & Africa', category: 'International Associates', image: 'https://cdn1.crazyhost.in/tgf/images/team-praveen.jpg', region: 'GCC & Africa' },
];

export const INQUIRY_SERVICES = [
  'Media Planning & Buying',
  'Experiential Marketing',
  'Digital Marketing',
  'Retail in Detail',
  'International Projects',
  'Other',
];
