export const ORG = {
  name: 'Sky Philanthropy',
  tagline: 'Giving is a Privilege',
  status: '501(c)(3) Charitable Organization',
  ein: '88-1545774',
  paypalUrl: 'https://www.paypal.com/donate/?hosted_button_id=HJ2STXM4MRS52&source=qr',
  paypalEmail: 'SkyPhilanthropy@gmail.com',
  addressLine1: '43 Jacobs Terrace',
  addressLine2: 'Newton, MA 02459',
  phones: [
    { display: '(781) 929-8077', href: 'tel:7819298077' },
    { display: '(857) 919-4832', href: 'tel:8579194832' },
  ],
  facebookUrl: 'https://www.facebook.com/SkyPhilanthropy/',
  youtubeChannelUrl: 'https://www.youtube.com/@EuropeansWorldwide',
  logo: '/images/logo.png',
  heroImage: '/images/hero-volunteers.jpg',
  qrCodeImage: '/images/donate-qr.png',
  festivalPoster: '/images/festival-poster.jpg',
};

export const IMPACT_STATS = [
  {
    value: '25,000+',
    label: 'Children Aided',
    detail: 'Emergency essentials, care & relief',
  },
  {
    value: '60,000+ lbs',
    label: 'Medical & Humanitarian Aid',
    detail: 'Delivered directly to communities in need',
  },
  {
    value: '100,000+',
    label: 'Volunteer Hours',
    detail: 'Grassroots mobilization across Boston & Ukraine',
  },
  {
    value: '501(c)(3)',
    label: 'Tax-Exempt Nonprofit',
    detail: 'Verified EIN 88-1545774 · 100% tax-deductible',
  },
];

export interface ProgramPillar {
  id: string;
  title: string;
  metric: string;
  description: string;
  iconName: 'truck' | 'heart' | 'medical' | 'users' | 'music';
}

export const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    id: 'vehicles',
    title: 'Vehicles & Field Equipment',
    metric: 'Frontline Logistics',
    description:
      'Purchasing cargo trucks, evacuation vehicles, and essential life-saving equipment directly in Ukraine to reach communities in crisis.',
    iconName: 'truck',
  },
  {
    id: 'children',
    title: 'Helping Children in Need',
    metric: '25,000+ Children',
    description:
      'Providing vital humanitarian supplies, clothing, rehabilitation support, and care packages to over 25,000 displaced and vulnerable children.',
    iconName: 'heart',
  },
  {
    id: 'medical',
    title: 'Medical & Humanitarian Aid',
    metric: '60,000+ lbs Shipped',
    description:
      'Coordinating, packing, and shipping over 60,000 pounds of emergency medical supplies and humanitarian essentials to Ukrainian hospitals and clinics.',
    iconName: 'medical',
  },
  {
    id: 'volunteers',
    title: 'Grassroots Volunteer Network',
    metric: '100,000+ Hours',
    description:
      'Mobilizing an extraordinary community of volunteers who have contributed more than 100,000 hours sorting aid, organizing drives, and raising critical funds.',
    iconName: 'users',
  },
  {
    id: 'arts',
    title: 'Music, Arts & Community',
    metric: 'Cultural Bridges',
    description:
      'Transforming and educating communities through cultural programming, benefit concerts, and the Boston Annual Ukrainian Festival.',
    iconName: 'music',
  },
];

export interface Founder {
  id: string;
  name: string;
  role: string;
  email: string;
  image: string;
  shortBio: string;
  fullBio: string[];
  credentials: string[];
}

export const FOUNDERS: Founder[] = [
  {
    id: 'olga-lisovska',
    name: 'Olga Lisovska',
    role: 'Co-Founder',
    email: 'lisovska1@aol.com',
    image: '/images/founder-olga.png',
    shortBio:
      'A native of Kyiv, Ukraine and critically acclaimed classical soprano, Olga brings international artistic leadership and philanthropic vision from Carnegie Hall and Boston opera stages to humanitarian relief.',
    fullBio: [
      'A native of Kyiv, Ukraine, Olga Lisovska holds degrees from Middlebury College, École Normale de Musique de Paris – Alfred Cortot, and Sciences Po (L’Institut d’Études Politiques de Paris) in France.',
      'A critically acclaimed classical soprano, Olga’s career spans performing on prestigious international concert stages—including Carnegie Hall—and producing landmark cultural events and benefit performances.',
      'She has produced award-winning opera productions with Commonwealth Lyric Theater, a Boston-based opera company, as well as Talents of the World’s Annual Music Festival at Carnegie Hall.',
      'Her performances and advocacy have been featured on Ukrainian, Italian, and American television and radio, including the Today Show and WBUR.',
    ],
    credentials: [
      'Middlebury College & Sciences Po Paris',
      'Carnegie Hall Performer & Producer',
      'Featured on Today Show & WBUR',
    ],
  },
  {
    id: 'natasha-sky',
    name: 'Natasha Sky',
    role: 'Co-Founder',
    email: 'natbabushkina@gmail.com',
    image: '/images/founder-natasha.png',
    shortBio:
      'Journalist, architectural designer, community builder, and humanitarian organizer who has sent aid to Ukrainian orphanages since 2014 and mobilized emergency relief across Greater Boston.',
    fullBio: [
      'From earning her first degree in journalism at age 20 from Kyiv University in Ukraine and working as an international reporter for Liberty (USA) and Eva (UK), to earning her second degree in architectural design at the Boston Architectural College, Natasha Sky has built a multifaceted career across real estate, design, and community leadership.',
      'Along the way, she served as an international executive at UPS, taught in the Boston Architectural College summer program, led the IIDA student chapter, and developed, renovated, and designed over 60 residential and commercial properties in Greater Boston.',
      'She is President and Founder of Europeans in Boston / Sky International Center—a community network of over 22,000 members—as well as Europeans Worldwide, All About Ukraine, and Co-Founder of Sky Philanthropy. Collaborating with presidents, ambassadors, consulates, and universities, she produces over 100 community events annually.',
      'Since 2014, Natasha Sky has sent humanitarian aid to Ukrainian orphanages. Following Russia’s full-scale invasion of Ukraine, she and her team focused intensively on delivering emergency medical and humanitarian aid directly to those in need.',
      'An endurance athlete who has completed over 50 duathlons and triathlons, the 550-mile Tour de Cure New England Classic, and the Boston Marathon, Natasha dedicates her energy and optimism to connecting communities and cultivating dignity and hope worldwide.',
    ],
    credentials: [
      'Kyiv University & Boston Architectural College',
      'Founder, Sky International Center (22,000+ Members)',
      'Humanitarian Aid Organizer Since 2014',
    ],
  },
];

export const BOARD_OF_DIRECTORS = [
  { name: 'George Svedloff', role: 'Board of Directors' },
  { name: 'Barnaby Myhrum', role: 'Board of Directors' },
];

export const SPONSORS = [
  { name: 'Mass Cultural Council', category: 'Civic & Cultural' },
  { name: 'Boston University', category: 'Education' },
  { name: 'Fidelity Charitable', category: 'Philanthropy' },
  { name: 'The Village Bank', category: 'Banking' },
  { name: 'Ukrainian Federal Credit Union', category: 'Financial' },
  { name: 'WCVB 5 ABC', category: 'Media Partner' },
  { name: 'Brightcove', category: 'Broadcast Partner' },
  { name: 'Sky International Center', category: 'Community' },
  { name: 'BC Tent & Awning', category: 'Event Partner' },
  { name: 'BazaAr Supermarkets', category: 'Community Sponsor' },
  { name: 'Winchester Community Music School', category: 'Arts & Music' },
  { name: 'MAF Productions', category: 'Music, Arts & Fashion' },
  { name: 'KSS Realty Partners', category: 'Corporate Sponsor' },
  { name: 'Rainbow Adult Day Health Care', category: 'Healthcare' },
  { name: 'Kelo Spa & Steam', category: 'Local Sponsor' },
  { name: "Bread 'N' Butter International Foods", category: 'Local Sponsor' },
  { name: 'KHOR', category: 'Beverage Sponsor' },
  { name: 'Boston Annual Ukrainian Festival', category: 'Flagship Event' },
];

export const DONATION_TIERS = [
  {
    amount: 50,
    title: 'Emergency Essentials',
    impact: 'Helps provide hygiene, nutrition, and essential care packages for displaced families and children.',
  },
  {
    amount: 100,
    title: 'Medical Aid Shipment',
    impact: 'Helps fund sorting, packing, and air/ground logistics for critical medical supplies to Ukrainian clinics.',
  },
  {
    amount: 250,
    title: 'Children’s Relief Fund',
    impact: 'Supports rehabilitation centers, winter clothing, and emergency care for children affected by war.',
  },
  {
    amount: 500,
    title: 'Vehicles & Field Equipment',
    impact: 'Contributes directly toward purchasing cargo trucks, evacuation vehicles, and frontline humanitarian gear.',
  },
];

export const VIDEO_STORIES = [
  {
    id: 'JdaVdkUyMXY',
    title: 'Humanitarian Relief & Community Mobilization',
    subtitle: 'Sky Philanthropy & Europeans Worldwide',
    url: 'https://www.youtube.com/watch?v=JdaVdkUyMXY',
    thumbnail: '/images/hero-volunteers.jpg',
  },
  {
    id: 'bX7xMIOAeck',
    title: 'Stand With Ukraine — Voices & Impact',
    subtitle: 'Community Stories & Relief Updates',
    url: 'https://www.youtube.com/watch?v=bX7xMIOAeck',
    thumbnail: 'https://img.youtube.com/vi/bX7xMIOAeck/hqdefault.jpg',
  },
];

export const GALLERY_PHOTOS = [
  {
    src: '/images/gallery-1.png',
    caption: 'Cargo truck procured and delivered for frontline humanitarian logistics in Ukraine',
  },
  {
    src: '/images/gallery-2.png',
    caption: 'Delivering an emergency generator and fuel supplies to the Kyiv Children’s Rehabilitation Center',
  },
  {
    src: '/images/gallery-3.png',
    caption: 'Volunteers rallying support at our Stand With Ukraine table in Greater Boston',
  },
  {
    src: '/images/gallery-4.png',
    caption: 'Community members celebrating Ukrainian heritage at the Boston Annual Ukrainian Festival',
  },
  {
    src: '/images/gallery-5.png',
    caption: 'Traditional Ukrainian folk dance ensemble performing live on the main festival stage',
  },
  {
    src: '/images/letter-1.png',
    caption: 'Young performers singing on stage during our community cultural benefit concert',
  },
];

export const GRATITUDE_LETTERS = [
  {
    src: '/images/letter-4.png',
    title: 'Lviv Regional Center for Emergency Medical Care',
    subtitle: 'Official acknowledgment of emergency medical aid delivery',
  },
  {
    src: '/images/letter-2.png',
    title: 'Kyiv Center for Social-Psychological Rehabilitation of Children',
    subtitle: 'Gratitude for humanitarian support for children in crisis',
  },
  {
    src: '/images/letter-5.png',
    title: 'Rozvytok Hromady Charitable Foundation',
    subtitle: 'Official letterhead confirming verified humanitarian aid receipt',
  },
  {
    src: '/images/letter-3.png',
    title: 'Ukrainian Volunteer & Community Relief Partners',
    subtitle: 'Signed letter of appreciation from frontline volunteer Vlada Solntseva',
  },
];
