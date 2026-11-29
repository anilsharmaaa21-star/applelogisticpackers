import photo from '@/assets/images/locations/ludhiana.jpg';
import { SITE } from '@/lib/site';
import { GEO, type DestinationName } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/ludhiana'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toChandigarh = Math.round(geo.kmFromHeadOffice);
const toMohali = Math.round(geo.kmToLocation['/mohali']);
const toPanchkula = Math.round(geo.kmToLocation['/panchkula']);
const toZirakpur = Math.round(geo.kmToLocation['/zirakpur']);
const toJalandhar = Math.round(geo.kmToLocation['/ramgarh-jalandhar']);
const toPatiala = Math.round(geo.kmToLocation['/patiala']);
const km = (d: DestinationName) => Math.round(geo.kmTo[d]);

export const ludhiana: LocationContent = {
  path: '/ludhiana',
  name: 'Ludhiana',
  district: 'Ludhiana',
  state: 'Punjab',
  region: 'Punjab',
  placeType: 'City',

  title: 'Packers and Movers in Ludhiana | Apple Logistics',
  description:
    'Insured house shifting, office relocation and car & bike transport in Ludhiana. Free survey, written quote, no hidden charges. Call +91 88727 73000.',
  primaryKeyword: 'packers and movers in ludhiana',
  keywords: [
    'packers and movers in ludhiana',
    'movers and packers in Ludhiana',
    'house shifting in Ludhiana',
    'office shifting Ludhiana',
    'car transport Ludhiana',
    'bike transport Ludhiana',
    'packers and movers ludhiana charges',
    'best packers and movers ludhiana',
    'ludhiana to chandigarh packers and movers',
    'ludhiana to delhi movers',
  ],

  h1: (
    <>
      Packers and Movers in <span>Ludhiana</span>
    </>
  ),
  kicker: `Ludhiana district, Punjab · ${fromOffice} km from our Manimajra head office`,
  lead: 'Insured house shifting, industrial office relocation, car and bike transportation, and secure storage in Ludhiana. From Sarabha Nagar and Model Town to Pakhowal Road, BRS Nagar and Focal Point, our trained Tricity crews deliver punctual, damage-free moving with transparent written quotes and zero hidden charges.',
  highlights: [
    'Free on-site or WhatsApp video pre-move survey',
    'Dedicated closed container trucks & master carpenters',
    'All-risk transit insurance with zero paperwork hassle',
    'Guaranteed binding written quotes with no hidden fees',
  ],
  photo: {
    image: photo,
    alt: 'Packers and movers in Ludhiana loading household goods',
    caption: 'Historic Ghanta Ghar (Clock Tower), Ludhiana',
    author: 'Ranjity',
    license: 'CC0',
    licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ghanta_Ghar_Ludhiana.jpg',
    position: '50% 50%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '16,18,879',
      note: 'Ludhiana Municipal Corporation, largest industrial city in Punjab',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/punjab/' },
    },
    {
      label: 'District Area',
      value: '3,702 sq km',
      note: 'Ludhiana district, including Ludhiana East, West, Khanna and Jagraon',
      source: { label: 'Ludhiana District Administration', url: 'https://ludhiana.nic.in/' },
    },
    {
      label: 'Highways',
      value: 'NH 44 & NH 5',
      note: 'Grand Trunk Road to Delhi/Amritsar & NH 5 to Chandigarh/Ferozepur',
      source: { label: 'NHAI / MoRTH', url: 'https://morth.nic.in/' },
    },
    {
      label: 'Railway Station',
      value: 'LDH',
      note: 'Ludhiana Junction on Delhi-Amritsar main line',
      source: { label: 'Northern Railway', url: 'https://nr.indianrailways.gov.in/' },
    },
  ],

  intro: {
    title: (
      <>
        Trusted Packers and Movers <span className="hl">Serving Ludhiana</span>
      </>
    ),
    body: [
      <>
        Looking for verified and dependable <strong>packers and movers in Ludhiana</strong>? Apple Logistics Packers and
        Movers brings over 35 years of relocation expertise, backed by a 4.9-star Google rating from 135+ verified client
        reviews. With our central headquarters located in Manimajra, Chandigarh (just {fromOffice} km via the NH 5
        corridor), we serve over 475+ enterprise clients and manage seamless moves across 528+ cities nationwide.
      </>,
      <>
        Ludhiana relocations are executed by our specialized, full-time moving technicians dispatched from our regional
        Tricity operational hub. By combining heavy closed container trucks, certified master carpenters, and multi-layer
        protective packing, we guarantee safe, punctual relocations across both residential and commercial sectors.
      </>,
      <>
        Whether shifting an expansive family kothi in Sarabha Nagar, an apartment in Sunview Enclave on Pakhowal Road,
        a corporate branch on Ferozepur Road, or heavy industrial inventory in Focal Point, our honest approach means you
        receive an itemized, binding written quote with zero surprise surcharges on moving day.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Comprehensive household relocation for 1, 2, 3, and 4 BHK homes in Model Town, Sarabha Nagar, BRS Nagar, and Pakhowal Road with complete furniture dismantling and reassembly.',
    '/office-shifting':
      'Turnkey office and showroom relocation for corporate offices on Ferozepur Road, retail shops in Chaura Bazaar, and industrial machinery in Focal Point with minimal downtime.',
    '/warehouse-storage':
      'Short-term and long-term secure warehouse storage facilities with 24/7 CCTV surveillance, fire-retardant safety, and moisture protection.',
    '/car-transportation':
      'Enclosed multi-car carrier transport from your Ludhiana doorstep to any Indian city, featuring hydraulic ramps, wheel chocks, and full transit insurance.',
    '/bike-transportation':
      'Dedicated two-wheeler packing with multi-layer virgin bubble wrap, high-density foam sheets, and customized wooden crates for safe transit.',
  },

  localities: {
    title: (
      <>
        Colonies and Commercial Hubs <span className="hl">Across Ludhiana</span>
      </>
    ),
    lead: 'We cover every major residential enclave, commercial avenue, and industrial zone across Ludhiana and its surrounding tehsils. Key areas include:',
    items: [
      'Model Town',
      'Sarabha Nagar',
      'BRS Nagar (Bhai Randhir Singh Nagar)',
      'Pakhowal Road',
      'Dugri (Phases 1, 2 & 3)',
      'Ferozepur Road',
      'South City',
      'Sunview Enclave',
      'Rajgadh Estates',
      'Hampton Court',
      'Omaxe Royal Residency',
      'Civil Lines',
      'Mall Road',
      'Ghumar Mandi',
      'Chaura Bazaar',
      'Field Ganj',
      'Focal Point (Phases 1 to 8)',
      'Industrial Area A',
      'Industrial Area B',
      'Chandigarh Road (NH 5)',
      'Dhandari Kalan',
      'Sherpur Chowk',
      'Aggar Nagar',
      'Kitchlu Nagar',
      'Tagore Nagar',
    ],
    source: {
      label: 'Ludhiana Municipal Corporation & India Post',
      url: 'https://mcludhiana.gov.in/',
    },
  },

  pins: [
    {
      pin: '141001',
      offices: ['Ludhiana Head Post Office', 'Civil Lines', 'Chaura Bazaar', 'Kachery', 'Miller Ganj'],
    },
    {
      pin: '141002',
      offices: ['Model Town Ludhiana', 'Atam Nagar', 'Model Town Extension'],
    },
    {
      pin: '141003',
      offices: ['Industrial Area B', 'Gill Road', 'Janta Nagar', 'Shimlapuri'],
    },
    {
      pin: '141008',
      offices: ['Sarabha Nagar', 'Gurdev Nagar', 'PAU (Punjab Agricultural University)'],
    },
    {
      pin: '141012',
      offices: ['BRS Nagar (Bhai Randhir Singh Nagar)', 'Aggar Nagar', 'Barewal Awana'],
    },
    {
      pin: '141013',
      offices: ['Dugri', 'Dugri Phase 1 & 2', 'Urban Estate Dugri'],
    },
  ],

  conditions: {
    title: (
      <>
        Moving in Ludhiana: <span className="hl">What You Should Know</span>
      </>
    ),
    lead: 'Ludhiana is Punjab’s bustling industrial and commercial powerhouse. Successful relocations require deep local knowledge of municipal entry hours, narrow bazaar logistics, and society rules.',
    items: [
      {
        icon: 'truck',
        title: 'Industrial & Business Shifting',
        text: 'As the Manchester of India, Ludhiana houses textile mills, hosiery units, cycle parts manufacturers, and machine tool plants in Focal Point and Industrial Areas A & B. Our specialized fleet handles heavy machinery, commercial showroom stock, and delicate office IT infrastructure with hydraulic loading equipment.',
      },
      {
        icon: 'clock',
        title: 'Municipal Truck Entry Timing Windows',
        text: 'Ludhiana traffic police enforce strict heavy commercial vehicle no-entry hours on prime arteries (such as Ferozepur Road, Mall Road, and Bharat Nagar Chowk) during peak commuter hours (8:00 AM to 11:30 AM and 5:00 PM to 8:30 PM). We plan your truck dispatch to navigate these windows seamlessly.',
      },
      {
        icon: 'doc',
        title: 'High-Rise Society & Gated Colony Rules',
        text: 'Modern residential enclaves along Pakhowal Road and Ferozepur Road (including Sunview Enclave, Hampton Court, and Omaxe Royal Residency) require 24 to 48 hours prior service lift reservations, security gate passes, and designated vehicle parking clearance from the RWA.',
      },
      {
        icon: 'team',
        title: 'Crowded Bazaar Loading Protocols',
        text: 'In dense historic market hubs like Chaura Bazaar, Ghumar Mandi, Field Ganj, and Meena Bazaar, streets are narrow and congested during business hours. We schedule loading between 6:00 AM and 8:30 AM using small pickup tempos before transferring cargo to covered container trucks.',
      },
      {
        icon: 'box',
        title: 'Peak Relocation Seasons in Punjab',
        text: 'Demand surges during month-ends, weekend holidays, and the pre-Diwali festive hosiery production cycle (September to November). Booking your move 1 to 2 weeks in advance secures your preferred vehicle and guarantees our master carpentry crew.',
      },
      {
        icon: 'shield',
        title: 'Extreme Weather Protection',
        text: 'Ludhiana experiences sweltering summers (up to 46°C), intense monsoon downpours, and chilly winter fogs. We deploy 100% waterproof heavy-duty stretch film, moisture-resistant corrugated cartons, and sealed all-weather container trucks to safeguard every consignment.',
      },
    ],
  },

  extra: {
    id: 'process-and-materials',
    toc: 'Process & Materials',
    eyebrow: 'Tested Standards',
    title: (
      <>
        Our 4-Step Moving Process & <span className="hl">Certified Packing</span>
      </>
    ),
    body: [
      <>
        At Apple Logistics, our proven 4-step moving process eliminates relocation anxiety. We begin with <strong>Step 1:
        Ask for a Quote</strong> (via WhatsApp video walkthrough or free on-site survey). In <strong>Step 2: Plan Your
        Move</strong>, our logistics coordinator finalizes vehicle sizing, team allocation, and society permits. During{' '}
        <strong>Step 3: Safe & Secure Moving</strong>, our crew systematically packs, dismantles modular furniture, and
        transits in locked containers. Finally, in <strong>Step 4: Unpack & Settle In</strong>, we place furniture in your
        designated rooms, reassemble beds, and haul away all packaging debris.
      </>,
      <>
        We protect your assets with industrial-grade packing supplies: 80 GSM virgin bubble wrap for electronics and
        glassware, 10–15mm shock-absorbent EPE foam sheets for polished wooden surfaces, 3-layer waterproof stretch film for
        mattresses and sofas, and heavy-duty 5-ply & 7-ply virgin kraft cartons for crockery and pantry goods. For high-value
        marble dining tables, chandeliers, and carved temple mandirs, we construct bespoke reinforced wooden crates.
      </>,
    ],
    points: [
      'Step 1: Free transparent written quotation via video or home survey',
      'Step 2: Custom moving plan with confirmed vehicle size & master carpenter',
      'Step 3: High-density 5-ply boxes, bubble wrap & sealed container transport',
      'Step 4: Systematic unloading, furniture reassembly & clean room setup',
    ],
  },

  routes: {
    title: (
      <>
        Popular Moving Routes <span className="hl">From Ludhiana</span>
      </>
    ),
    lead: `Ludhiana is connected to Chandigarh (${toChandigarh} km), Mohali (${toMohali} km), Panchkula (${toPanchkula} km), Jalandhar (${toJalandhar} km), Patiala (${toPatiala} km), and Delhi (${km('Delhi')} km) via modern 4-to-6 lane expressways. Below are our verified highway transit distances:`,
    destinations: ['Delhi', 'Gurugram', 'Noida', 'Amritsar', 'Jaipur', 'Jammu', 'Shimla', 'Manali', 'Dehradun', 'Mumbai', 'Bengaluru', 'Hyderabad'],
  },

  cost: {
    title: (
      <>
        Packers and Movers Charges <span className="hl">in Ludhiana</span>
      </>
    ),
    lead: 'We provide 100% transparent pricing based on realistic operational variables. Every client receives a binding written quotation with zero hidden charges. Key factors influencing your shifting cost include:',
    items: [
      {
        title: 'Volume of Household Cargo',
        text: 'A 1 BHK apartment requires a compact mini-truck (Tata Ace/Bolero), whereas an expansive 3 or 4 BHK kothi requires a 17ft to 22ft container truck and larger packing crews.',
      },
      {
        title: 'Transit Distance & Toll Clearances',
        text: `Intra-city moves within Ludhiana are priced on base logistics. Intercity moves to Chandigarh (${toChandigarh} km), Mohali (${toMohali} km), or Delhi (${km('Delhi')} km) factor in NH 44 / NH 5 highway tolls and fuel consumption.`,
      },
      {
        title: 'Floor Level & Elevator Accessibility',
        text: 'Ground floor flats or high-rise societies with dedicated service elevators maintain standard rates. Upper floors without elevators requiring manual stairwell carries add modest labor surcharges.',
      },
      {
        title: 'Degree of Packing & Carpentry',
        text: 'Full multi-layer packaging for fragile chinaware and custom master carpentry for hydraulic beds, sliding wardrobes, and wall units are factored into our comprehensive quotes.',
      },
      {
        title: 'Moving Date & Seasonality',
        text: 'Month-ends and holiday weekends experience heavy fleet demand. Scheduling your relocation mid-month often secures flexible time slots and competitive rates.',
      },
      {
        title: 'Transit Insurance & Storage',
        text: 'Optional all-risk transit insurance (covering accidental highway risks) and secure warehouse storage are quoted transparently per requirement.',
      },
    ],
  },

  faqs: [
    {
      q: 'How do I choose the best packers and movers in Ludhiana?',
      a: [
        'Look for verified moving companies with a registered physical office, valid 15-digit GSTIN, full-time trained staff, and genuine customer reviews. Always insist on a written pre-move quotation that details packing supplies, carpentry, and vehicle freight, rather than relying on unverified verbal phone quotes.',
      ],
    },
    {
      q: 'How much do packers and movers in Ludhiana charge?',
      a: [
        'Local shifting charges in Ludhiana typically range from ₹3,200 to ₹6,500 for a 1 BHK, ₹6,500 to ₹12,000 for a 2 BHK, and ₹10,500 to ₹18,000 for a 3 BHK home. Intercity moves to Chandigarh, Mohali, or Delhi vary based on distance, toll taxes, and truck sizing.',
      ],
    },
    {
      q: 'When should I book my move in Ludhiana?',
      a: [
        'It is best to book your move 1 to 2 weeks in advance, particularly if moving during month-end or festive periods. Early booking ensures preferred morning moving slots, dedicated container vehicle reservation, and advance society elevator booking.',
      ],
    },
    {
      q: 'Are goods insured during transit from Ludhiana?',
      a: [
        'Yes. Apple Logistics provides comprehensive all-risk transit insurance for intercity moves originating from Ludhiana. This covers unforeseen transit damage, vehicle overturning, or fire hazards with complete policy documentation and zero hassle.',
      ],
    },
    {
      q: 'Do you move cars and bikes from Ludhiana?',
      a: [
        'Yes. We provide door-to-door car and bike transport from Ludhiana across India. Two-wheelers receive multi-layer bubble wrap and wooden crating, while four-wheelers travel in enclosed hydraulic car carriers equipped with wheel locks and GPS tracking.',
      ],
    },
    {
      q: 'Do you provide packing materials in Ludhiana?',
      a: [
        'Yes. We supply all packing materials including virgin 5-ply cartons, 80 GSM bubble wrap, EPE foam sheets, stretch film, heavy-duty adhesive tapes, and custom-built wooden crates for delicate marble tables and sacred pooja mandirs.',
      ],
    },
    {
      q: 'How long does a Ludhiana to Chandigarh move take?',
      a: [
        'A dedicated household relocation from Ludhiana to Chandigarh (105 km via NH 5) takes approximately 5 to 7 hours from start to finish: 2 hours for packing and loading, 2.5 hours for highway transit, and 2 hours for unloading and reassembly.',
      ],
    },
    {
      q: 'Do you offer warehouse storage in Ludhiana?',
      a: [
        'Yes. We offer secure short-term and long-term warehouse storage facilities. If your new home or commercial property is undergoing renovation, we store your belongings in sanitized, 24/7 CCTV-monitored facilities with complete moisture and pest protection.',
      ],
    },
  ],

  reviews: ['Rohit Sharma', 'Neha Verma', 'Amit Singh'],
  guides: [
    { href: '/blog/10-things-you-must-check-before-hiring-in-ludhiana', label: '10 Things You Must Check Before Hiring in Ludhiana' },
    { href: '/blog/chandigarh-to-ludhiana-same-day-shifting', label: 'Chandigarh to Ludhiana same-day shifting guide & rates' },
    { href: '/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh', label: 'How to get an accurate moving quote' },
    { href: '/blog/best-packing-materials-used-by-top-packers-and-movers', label: 'Best packing materials used by top movers' },
    { href: '/blog/moving-checklist-10-things-to-do-before-the-packers-arrive', label: '10 things to do before movers arrive' },
    { href: '/blog/chandigarh-to-patiala-and-jalandhar-shifting-cost-distance-same-day-options', label: 'Punjab shifting costs and same-day moving options' },
  ],
  sources: [
    { label: 'Census 2011 city population (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/' },
    { label: 'Ludhiana District Administration: About the District', url: 'https://ludhiana.nic.in/about-district/' },
    { label: 'Ludhiana Municipal Corporation Official Portal', url: 'https://mcludhiana.gov.in/' },
    { label: 'Ministry of Road Transport and Highways (MoRTH)', url: 'https://morth.nic.in/' },
    { label: 'Northern Railway - Ludhiana Junction', url: 'https://nr.indianrailways.gov.in/' },
    { label: 'Official Portal of the Government of Punjab', url: 'https://punjab.gov.in/' },
  ],
  updated: '2026-10-30',
};
