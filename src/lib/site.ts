import type { StaticImageData } from 'next/image';
import { ALL_BLOG_PATHS } from '@/content/blog/slugs';

import householdImg from '@/assets/images/household-shifting-chandigarh.jpg';
import officeImg from '@/assets/images/office-shifting-chandigarh.jpg';
import warehouseImg from '@/assets/images/warehouse-storage-aisle.jpg';
import carImg from '@/assets/images/car-bike-transportation.jpg';
import bikeImg from '../../public/brand/work/bullet-motorcycle-packing.jpg';

/**
 * Single source of truth for business details and page content.
 * Everything rendered on the page and in the JSON-LD is read from here,
 * so the visible content and the structured data can never drift apart.
 */
export const SITE = {
  name: 'Apple Logistics Packers and Movers',
  shortName: 'Apple Logistics',
  alternateNames: ['Apple Packers and Movers Chandigarh', 'Apple Logistics Chandigarh'],
  url: 'https://www.applelogisticspackers.in',
  locale: 'en_IN',
  lang: 'en-IN',
  phone: { display: '+91 88727 73000', href: 'tel:+918872773000', schema: '+91-88727-73000' },
  whatsapp: '918872773000',
  email: 'applelogisticspackers@gmail.com',
  gst: '04AZYPV2041B1ZC',
  address: {
    street: 'Shop No. 2245/6, Mari Wala Town, Manimajra',
    landmark: 'near Shivalik Playground for Kids',
    city: 'Chandigarh',
    region: 'Chandigarh',
    postalCode: '160101',
    country: 'IN',
  },
  geo: { lat: 30.7186627, lng: 76.8309578 },
  mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJ15mDDiqTDzkR6g6cfXvi9mg',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ15mDDiqTDzkR6g6cfXvi9mg',
  rating: { value: 4.9, count: 135 },
  stats: { years: 35, clients: 475, cities: 528 },
  social: {
    x: 'https://x.com/applepackmove',
    facebook: 'https://www.facebook.com/profile.php?id=61584145577998',
    instagram: 'https://www.instagram.com/applelogisticspackers/',
    linkedin: 'https://www.linkedin.com/company/applelogisticspackers/',
    pinterest: 'https://in.pinterest.com/applelogisticspackerss/',
  },
  /** Older profile still referenced by Google; kept in `sameAs` only. */
  legacyFacebook: 'https://www.facebook.com/AppleLogisticschadigarh/',
  twitterHandle: '@applepackmove',
  /** Date the home page content was last reviewed (used for sitemap `lastmod`). */
  contentUpdated: '2026-10-20',
} as const;

/** Original brand assets, kept in /public/brand so their URLs stay stable. */
export const BRAND = {
  logo: { src: '/brand/applelogisticspackers-logo.png', width: 474, height: 227 },
  icon192: '/brand/icon-192.png',
  icon512: '/brand/icon-512.png',
  iconMaskable: '/brand/icon-maskable-512.png',
} as const;

export const HOME_TITLE = 'Packers and Movers in Chandigarh | Apple Logistics';
export const HOME_DESCRIPTION =
  'Apple Logistics Packers and Movers Chandigarh: insured house shifting, office relocation, car & bike transport across Tricity & India. Free quote: 88727 73000.';

export const NAV = {
  about: '/about-us',
  services: '/service',
  locations: '/location',
  branches: '/branches',
  portfolio: '/portfolio',
  blog: '/blog',
  contact: '/contact-us',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
  refunds: '/cancellation-refund-policy',
  disclaimer: '/disclaimer',
} as const;

/*
 * Routes built in this app. Everything else (locations, blog) is still served by
 * the current site, so <AppLink> renders those as plain <a> tags (full page
 * loads). Add a path here when its page is rebuilt. Service pages are added
 * below, after SERVICES.
 */
export const INTERNAL_PATHS = new Set<string>([
  '/',
  NAV.services,
  NAV.about,
  NAV.contact,
  NAV.locations,
  NAV.branches,
  NAV.portfolio,
  NAV.privacy,
  NAV.terms,
  NAV.refunds,
  NAV.disclaimer,
  '/thank-you',
]);

export const LEGAL_LINKS = [
  { href: NAV.privacy, label: 'Privacy Policy' },
  { href: NAV.terms, label: 'Terms & Conditions' },
  { href: NAV.refunds, label: 'Cancellation & Refund Policy' },
  { href: NAV.disclaimer, label: 'Disclaimer' },
] as const;

/** Date the legal pages were last revised. */
export const LEGAL_UPDATED = '2026-10-20';

export type Office = {
  name: string;
  label: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  mapsUrl: string;
};

/** Offices with a street address, as listed on the current contact page. */
export const OFFICES: Office[] = [
  {
    name: 'Head Office – Chandigarh',
    label: 'Head office',
    street: 'Shop No. 2245/6, Mari Wala Town, Shanti Nagar, Manimajra (Sector 13)',
    city: 'Chandigarh',
    region: 'Chandigarh',
    postalCode: '160101',
    mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJ15mDDiqTDzkR6g6cfXvi9mg',
  },
  {
    name: 'Branch – Dhakoli (Zirakpur)',
    label: 'Branch office',
    street: 'SCO No. 6, Sushma Square Road, Dhakoli',
    city: 'Zirakpur',
    region: 'Punjab',
    postalCode: '160104',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SCO+6+Sushma+Square+Road+Dhakoli+Zirakpur+160104',
  },
  {
    name: 'Branch – Rampur Bushahr',
    label: 'Branch office',
    street: 'Shop No. 11, Rampur Bushahr',
    city: 'Rampur Bushahr',
    region: 'Himachal Pradesh',
    postalCode: '172001',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shop+11+Rampur+Bushahr+Himachal+Pradesh+172001',
  },
];

/** Google Maps embed of the head office listing (from the current contact page). */
export const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.990669691768!2d76.8309578!3d30.718662699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f932a0e8399d7%3A0x68f6e27b7d9c0eea!2sApple%20Logistics%20Packers%20and%20movers!5e0!3m2!1sen!2sin!4v1771211387736!5m2!1sen!2sin';

/** Real photos of the company's work (from the current portfolio page), stored in /public/brand/work. */
export const WORK_PHOTOS = [
  { src: '/brand/work/household-goods-packed.jpg', title: 'Household goods packing', alt: 'Furniture and household goods wrapped and boxed by Apple Logistics, ready for loading' },
  { src: '/brand/work/washing-machine-packing.jpg', title: 'Appliance packing', alt: 'Washing machine and appliances packed in corrugated sheets for safe shifting' },
  { src: '/brand/work/house-items-packed-for-shifting.jpg', title: 'Full house packing', alt: 'Complete house contents packed and stacked for a household move' },
  { src: '/brand/work/apple-logistics-moving-truck.jpg', title: 'Our moving truck', alt: 'Apple Logistics branded container truck used for household and office shifting' },
  { src: '/brand/work/bike-packing.jpg', title: 'Bike packing', alt: 'Motorbike wrapped in foam and stretch film before transport' },
  { src: '/brand/work/bullet-motorcycle-packing.jpg', title: 'Bullet packing', alt: 'Bullet motorcycle packed with protective foam for intercity transport' },
] as const;

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  summary: string;
  schemaDescription: string;
  image: StaticImageData;
  alt: string;
};

/*
 * The five services, each with its own page (content in src/content/services).
 * Older service URLs on the previous site are 301-redirected to these in
 * next.config.ts.
 */
export const SERVICES: Service[] = [
  {
    slug: '/house-shifting',
    name: 'House Shifting',
    navLabel: 'House Shifting',
    summary: '1, 2 and 3 BHK moves, local, intercity and all-India.',
    schemaDescription: 'Household shifting in Chandigarh with packing, loading, transport, unloading and unpacking.',
    image: householdImg,
    alt: 'Couple arranging their new home after house shifting in Chandigarh',
  },
  {
    slug: '/office-shifting',
    name: 'Office Shifting',
    navLabel: 'Office Shifting',
    summary: 'IT, furniture, files and shop stock, moved after hours.',
    schemaDescription: 'Office, IT equipment and commercial goods relocation with minimal downtime.',
    image: officeImg,
    alt: 'Open-plan office with desks and IT equipment ready for office relocation',
  },
  {
    slug: '/warehouse-storage',
    name: 'Warehouse & Storage',
    navLabel: 'Warehouse & Storage',
    summary: 'Short and long-term storage with pickup and delivery.',
    schemaDescription: 'Short-term and long-term storage for household goods and business stock.',
    image: warehouseImg,
    alt: 'Warehouse aisle with racks of packed cartons in storage',
  },
  {
    slug: '/car-transportation',
    name: 'Car Transportation',
    navLabel: 'Car Transport',
    summary: 'Open and closed carriers, door-to-door across India.',
    schemaDescription: 'Door-to-door car transport on open and closed car carriers.',
    image: carImg,
    alt: 'Car carrier truck transporting cars on the highway',
  },
  {
    slug: '/bike-transportation',
    name: 'Bike Transportation',
    navLabel: 'Bike Transport',
    summary: 'Foam and stretch-film packed bikes, delivered to your door.',
    schemaDescription: 'Bike and scooter transport with protective packing and door-to-door delivery.',
    image: bikeImg,
    alt: 'Royal Enfield Bullet wrapped in foam and stretch film by Apple Logistics for transport',
  },
];

for (const s of SERVICES) INTERNAL_PATHS.add(s.slug);

/** Location pages already rebuilt in this app (content in src/content/locations). */
export const BUILT_LOCATIONS = ['/ludhiana', '/mohali', '/panchkula', '/new-chandigarh', '/zirakpur', '/kharar-chandigarh', '/dhakoli-zirakpur', '/baltana', '/dera-bassi', '/pinjore', '/baddi', '/ambala', '/patiala', '/rajpura-panjab', '/banur-panjab', '/ramgarh-jalandhar', '/shimla', '/dharmshala', '/palampur', '/kinnaur', '/sholtu-kinnaur', '/rampur-bushahr-himachal', '/yamunanagar', '/nalagarh'];
for (const slug of BUILT_LOCATIONS) INTERNAL_PATHS.add(slug);
INTERNAL_PATHS.add('/chandigarh-to-shimla-packers-and-movers');
INTERNAL_PATHS.add('/chandigarh-to-manali-packers-and-movers');
INTERNAL_PATHS.add('/chandigarh-to-jammu-packers-and-movers');
INTERNAL_PATHS.add('/packers-and-movers-chandigarh-to-amritsar');
INTERNAL_PATHS.add('/packers-and-movers-chandigarh-to-yamunanagar');
INTERNAL_PATHS.add('/packers-and-movers-chandigarh-to-kurukshetra');
INTERNAL_PATHS.add('/packers-and-movers-chandigarh-to-karnal');
INTERNAL_PATHS.add('/packers-and-movers-chandigarh-to-dehradun');
INTERNAL_PATHS.add('/new-chandigarh');
INTERNAL_PATHS.add('/branches/new-chandigarh');
INTERNAL_PATHS.add('/students-and-pg-room-shifting-chandigarh-mohali');
INTERNAL_PATHS.add('/blog/chandigarh-to-jammu-packers-and-movers');
INTERNAL_PATHS.add('/chandigarh-to-ropar-packers-and-movers');
INTERNAL_PATHS.add('/ropar');
INTERNAL_PATHS.add('/blog/chandigarh-to-ropar-packers-and-movers');

/** Blog posts already rebuilt in this app (content in src/content/blog). The rest are still on the current site. */
export const BUILT_BLOG_POSTS = ALL_BLOG_PATHS;
INTERNAL_PATHS.add(NAV.blog);
for (const path of BUILT_BLOG_POSTS) INTERNAL_PATHS.add(path);

export const MOVE_TYPES = [
  { value: 'House shifting', label: 'House' },
  { value: '1 BHK shifting', label: '1 BHK' },
  { value: '2 BHK shifting', label: '2 BHK' },
  { value: '3 BHK+ shifting', label: '3 BHK+' },
  { value: 'Office shifting', label: 'Office' },
  { value: 'Storage / warehousing', label: 'Storage' },
  { value: 'Car transport', label: 'Car' },
  { value: 'Bike transport', label: 'Bike' },
  { value: 'Commercial goods', label: 'Commercial' },
] as const;

export type MoveType = (typeof MOVE_TYPES)[number]['value'];

export const WHY_CHOOSE = [
  {
    icon: 'team',
    title: 'Experienced professionals',
    text: 'A trained, experienced team that has handled home, office and vehicle moves of every size for over 35 years.',
  },
  {
    icon: 'box',
    title: 'High-quality packing',
    text: 'Bubble wrap, foam sheets, stretch film and sturdy cartons give your belongings the highest protection.',
  },
  {
    icon: 'home',
    title: '1, 2 & 3 BHK experts',
    text: 'Safe, well-organised household shifting with labelled boxes and room-wise unpacking.',
  },
  {
    icon: 'office',
    title: 'Office & IT relocation',
    text: 'Secure handling of IT equipment, furniture, files and confidential documents on your schedule.',
  },
  {
    icon: 'route',
    title: 'Local & intercity',
    text: 'Tricity shifting and long-distance moves with the best planned route and real-time updates.',
  },
  {
    icon: 'doc',
    title: 'Transparent pricing',
    text: 'A free pre-move survey and an exact written quotation with no hidden charges, ever.',
  },
] as const;

export const STEPS = [
  { title: 'Ask for a quote', text: 'Share your requirements by call, WhatsApp or the form and get an accurate, free quotation.' },
  { title: 'Plan your move', text: 'We build a detailed plan covering packing, transport and logistics so the move is hassle-free.' },
  { title: 'Safe & secure moving', text: 'Our skilled crew packs with top-quality materials and transports your goods with care.' },
  { title: 'Unpack & settle in', text: 'After delivery we help unpack and arrange your things so you feel at home quickly.' },
] as const;

export const TRUST_ITEMS = [
  { icon: 'doc', label: 'GST Registered' },
  { icon: 'shield', label: 'Transit Insurance' },
  { icon: 'clock', label: '24×7 Support' },
  { icon: 'box', label: 'Premium Packing' },
  { icon: 'truck', label: 'Door-to-Door' },
  { icon: 'car', label: 'Closed Carriers' },
] as const;

export const REVIEWS = [
  {
    name: 'Rohit Sharma',
    city: 'Chandigarh',
    text: 'I chose Apple Packers and Movers for my household shifting in Chandigarh and the experience was excellent. The team packed with extreme care, delivered as promised and explained the 1 BHK moving cost clearly, so there were no surprises.',
  },
  {
    name: 'Neha Verma',
    city: 'Mohali',
    text: 'Outstanding service for my 2 BHK shifting. The packing was very good and the staff took care of every fragile item. The moving cost was honest and they walked me through the whole plan beforehand.',
  },
  {
    name: 'Amit Singh',
    city: 'Panchkula',
    text: 'Very satisfied with their office shifting service. Our furniture and IT equipment were moved safely without disturbing our work schedule. Very professional movers for corporate relocation.',
  },
  {
    name: 'Priya Malhotra',
    city: 'Chandigarh',
    text: 'I used their car and bike transport when shifting to another city. Both vehicles were delivered safely without a single scratch. Truly reliable vehicle transport.',
  },
  {
    name: 'Sandeep Kumar',
    city: 'Zirakpur',
    text: 'A completely stress-free household shifting. Very professional from packing to unpacking, and the transparent explanation of charges gave me full confidence.',
  },
  {
    name: 'Manoj Thakur',
    city: 'Chandigarh',
    text: 'I was worried about my furniture and appliances, but thanks to their high-quality packing materials everything arrived perfectly protected. The best packers and movers in Chandigarh for a safe move.',
  },
  {
    name: 'Vikas Mehta',
    city: 'Panchkula',
    text: 'I booked household shifting and bike transport together. Nothing broken, everything safe and delivered on time. Truly dependable movers.',
  },
  {
    name: 'Ritika Saini',
    city: 'Mohali',
    text: 'Polite, punctual and very cooperative staff. They finished my 1 BHK shifting quickly and explained the moving cost thoroughly. Strongly recommended.',
  },
  {
    name: 'Kavita Arora',
    city: 'Chandigarh',
    text: 'Our office shifting was so much easier thanks to them. Great packing, on-time delivery and careful handling of documents and electronics made the relocation smooth.',
  },
] as const;

export type Faq = { q: string; a: string[] };

export const FAQS: Faq[] = [
  {
    q: 'What services do packers and movers in Chandigarh offer?',
    a: [
      'Apple Logistics Packers and Movers Chandigarh offers household shifting (1 BHK, 2 BHK and 3 BHK), office and IT relocation, commercial goods shifting, car and bike transportation in closed carriers, packing and unpacking, loading and unloading, and secure storage. We handle local moves within Chandigarh, Mohali and Panchkula as well as intercity and all-India relocation.',
    ],
  },
  {
    q: 'How do I choose the right packers and movers in Chandigarh?',
    a: [
      'Check online reviews and ratings, confirm the company is registered (for example, a valid GST number), ask whether transit insurance is available, and compare written quotations. A reliable mover will offer a pre-move survey, explain every charge clearly and never add hidden fees later.',
    ],
  },
  {
    q: 'How much do packers and movers in Chandigarh charge?',
    a: [
      'The cost depends on the distance, the volume of goods (1 BHK, 2 BHK, 3 BHK or office), the packing materials required, floor and lift access, the moving date and add-ons such as insurance, storage or vehicle transport. Moves during weekends, month-ends and festive seasons can cost more.',
      'Apple Logistics provides a free pre-move survey and a written quotation with no hidden charges. Call +91 88727 73000 for an exact price.',
    ],
  },
  {
    q: 'Are my goods insured during shifting?',
    a: [
      'Yes, transit insurance is available for your goods. Transit insurance covers damage or loss during transportation, while comprehensive insurance also covers risks during packing, loading and unloading. We explain the options and terms before your move so you can choose the right cover.',
    ],
  },
  {
    q: 'When should I book packers and movers in Chandigarh?',
    a: [
      'Book one to two weeks before your moving date, and earlier if you are moving on a weekend, at month-end or during holidays. Booking early guarantees availability and gives our team time to plan manpower, packing materials and the vehicle. Last-minute bookings may cost more or have limited slots.',
    ],
  },
  {
    q: 'Do you provide packing materials?',
    a: [
      'Yes. We bring all packing materials, including bubble wrap, foam sheets, stretch film, packing paper and sturdy corrugated cartons. Glassware, electronics and other fragile items get special packing techniques so that they reach your new home safely.',
    ],
  },
  {
    q: 'Do you handle office relocation in Chandigarh?',
    a: [
      'Yes. Our office shifting team packs and moves IT equipment, office furniture, files and confidential documents securely. We work to a planned schedule, label every item for organised unpacking and can move outside working hours so your business keeps running.',
    ],
  },
  {
    q: 'How long does a move take?',
    a: [
      'A local move within Chandigarh, Mohali or Panchkula usually takes a few hours to one day, depending on the volume of goods. Intercity and long-distance moves take from one day to several days depending on the destination. We share an estimated timeline after assessing your requirements.',
    ],
  },
  {
    q: 'Do you offer storage facilities?',
    a: [
      'Yes. Apple Logistics offers secure short-term and long-term storage at affordable rates. Storage is useful when your move-out and move-in dates do not match or when you need extra space during a renovation.',
    ],
  },
  {
    q: 'What should I do before hiring packers and movers?',
    a: [
      "Verify the company's registration and customer reviews, decide which services you need, and do not choose a mover on price alone. Always get the estimate in writing, read the terms and insurance conditions, and keep a list of your valuables before packing starts.",
    ],
  },
];

export const LOCATIONS = [{ name: 'New Chandigarh', slug: '/new-chandigarh' },
  { name: 'Ludhiana', slug: '/ludhiana' },
  { name: 'Mohali', slug: '/mohali' },
  { name: 'Panchkula', slug: '/panchkula' },
  { name: 'Zirakpur', slug: '/zirakpur' },
  { name: 'Kharar', slug: '/kharar-chandigarh' },
  { name: 'Ropar (Rupnagar)', slug: '/ropar' },
  { name: 'Dhakoli', slug: '/dhakoli-zirakpur' },
  { name: 'Baltana', slug: '/baltana' },
  { name: 'Dera Bassi', slug: '/dera-bassi' },
  { name: 'Pinjore', slug: '/pinjore' },
  { name: 'Baddi', slug: '/baddi' },
  { name: 'Ambala', slug: '/ambala' },
  { name: 'Patiala', slug: '/patiala' },
  { name: 'Rajpura', slug: '/rajpura-panjab' },
  { name: 'Banur', slug: '/banur-panjab' },
  { name: 'Jalandhar', slug: '/ramgarh-jalandhar' },
  { name: 'Shimla', slug: '/shimla' },
  { name: 'Dharamshala', slug: '/dharmshala' },
  { name: 'Palampur', slug: '/palampur' },
  { name: 'Kinnaur', slug: '/kinnaur' },
  { name: 'Sholtu (Kinnaur)', slug: '/sholtu-kinnaur' },
  { name: 'Rampur Bushahr', slug: '/rampur-bushahr-himachal' },
  { name: 'Yamunanagar', slug: '/yamunanagar' },
  { name: 'Nalagarh', slug: '/nalagarh' },
] as const;

export const BRANCHES = ['Jammu',
  'Ropar',
  'Karnal',
  'Hisar',
  'Haridwar',
  'Manali',
  'Jodhpur',
  'Alwar',
  'Udaipur',
  'Surat',
  'Mumbai',
  'Bangalore',
  'Chennai',
] as const;

/** Cities listed as `areaServed` in structured data. */
export const AREA_SERVED = ['Chandigarh', 'Mohali', 'Panchkula', 'New Chandigarh', 'Zirakpur', 'Kharar', 'Dera Bassi', 'Ambala', 'Patiala', 'Shimla', 'Ropar'];

export const absoluteUrl = (path: string) => new URL(path, SITE.url).toString();

/** True when LEGACY_ORIGIN is set, so routes this app doesn't have are served from the previous site. */
export const LEGACY_SITE = process.env.LEGACY_SITE === '1';

/**
 * Whether a link leads somewhere: external links, routes built in this app, or any
 * route while the previous site is still served as a fallback. Without that
 * fallback, links to unbuilt pages (mostly blog posts) would 404.
 */
export function isLiveHref(href: string) {
  if (!href.startsWith('/') || LEGACY_SITE) return true;
  return INTERNAL_PATHS.has(href.split(/[?#]/)[0] || '/');
}

/** Drops links that would 404 (see isLiveHref). */
export const liveLinks = <T extends { href: string }>(links: T[]) => links.filter((l) => isLiveHref(l.href));
