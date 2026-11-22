import photo from '@/assets/images/locations/baddi.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/baddi'];
const km = (n: number) => Math.round(n);
const fromOffice = km(geo.kmFromHeadOffice);
const toPinjore = km(geo.kmToLocation['/pinjore']);
const toDhakoli = km(geo.kmToLocation['/dhakoli-zirakpur']);
const toDelhi = km(geo.kmTo.Delhi);

export const baddi: LocationContent = {
  path: '/baddi',
  name: 'Baddi',
  district: 'Solan',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'City',

  title: 'Packers and Movers in Baddi',
  description:
    'Packers and movers in Baddi for house, office, factory, car and bike shifting across the BBN belt, from Jharmajri to Barotiwala. Get a free survey and quote.',
  primaryKeyword: 'packers and movers in baddi',
  keywords: [
    'packers and movers baddi',
    'packers and movers baddi himachal pradesh',
    'movers and packers baddi',
    'movers and packers baddi price list',
    'best packers and movers in baddi',
    'house shifting services in baddi',
    'house shifting baddi',
    'home shifting services in baddi',
    'shifting services baddi',
    'office shifting baddi',
    'car transport baddi',
    'bike transport baddi',
    'baddi packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Baddi</span>
    </>
  ),
  kicker: `Solan district, Himachal Pradesh · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office and factory moves, storage, and car and bike transport across Baddi and the Baddi-Barotiwala-Nalagarh belt. We survey first, plan the route around the NH 105 roadworks and give you one written quote.',
  highlights: [
    'Free survey at home, office or plant',
    'Routes planned around NH 105 roadworks',
    'Closed container trucks for business goods',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Green road signs pointing ahead to Baddi and Parwanoo and right to Mallah, at a bend on the old National Highway 22',
    caption: 'Road signs to Baddi on the old NH 22',
    author: 'Manojkhurana',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:National_Highway_22_old_road_to_Pinjore_Kalka_Baddi_Nalagarh_(off_Himalayan_Expressway).jpeg',
    position: '40% 55%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '29,911',
      note: 'Baddi Municipal Council with outgrowth, up from 22,601 in 2001',
      source: { label: 'Census via citypopulation.de', url: 'https://citypopulation.de/en/india/himachalpradesh/0209__solan' },
    },
    {
      label: 'Tehsil',
      value: 'Baddi, Solan',
      note: 'One of Solan district’s seven tehsils, in the Nalagarh subdivision',
      source: { label: 'Wikipedia: Solan district', url: 'https://en.wikipedia.org/wiki/Solan_district' },
    },
    {
      label: 'Elevation',
      value: '426 m',
      note: 'In the Shivalik foothills, on the border with Punjab and Haryana',
      source: { label: 'Wikipedia: Baddi', url: 'https://en.wikipedia.org/wiki/Baddi' },
    },
    {
      label: 'Highway',
      value: 'NH 105',
      note: 'Pinjore to Swarghat, 67 km, through Baddi and Nalagarh',
      source: { label: 'Wikipedia: NH 105', url: 'https://en.wikipedia.org/wiki/National_Highway_105_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        Home, office and factory moves <span className="hl">in Baddi</span>
      </>
    ),
    body: [
      <>
        Baddi sits in the Shivalik foothills at about 426 m, on Himachal Pradesh’s border with Punjab and Haryana. It
        is one of the seven tehsils of Solan district and falls in the Nalagarh subdivision. The town is part of the
        35 km Baddi-Barotiwala-Nalagarh (BBN) corridor, known for pharmaceutical manufacturing, and Cipla, Dr. Reddy’s
        Laboratories, Torrent Pharmaceuticals, Abbott and Glenmark are among the companies with units here. That
        makes Baddi a mix of homes and industrial sites, and packers and movers in Baddi need to handle both.
      </>,
      <>
        The Baddi Municipal Council area, with its outgrowth, had 29,911 residents in 2011, up from 22,601 in 2001,
        and the tehsil as a whole had 90,942. Himachal’s Industries Department lists Industrial Area Baddi, EPIP
        Phase-I at Jharmajri, EPIP Phase-II at Thana, Barotiwala, the Apparel Park at Katha, Lodhimajra and
        Malkumajra (Bhud) among Baddi’s industrial areas. The town has no operating railway station, so household
        goods and stock move by road on NH 105, which runs 67 km from Pinjore in Haryana through Baddi and Nalagarh to
        Swarghat.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Baddi by road, and Pinjore is {toPinjore} km away. We give
        a free pre-move survey at your home, office or plant, pack and move households, shift commercial goods in
        closed container trucks, store goods between leases, and carry cars and bikes to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for homes and staff flats in Baddi, Barotiwala and Nalagarh, with loading, transport and help unpacking.',
    '/office-shifting':
      'Offices, stores and equipment in the EPIP, Barotiwala, Katha and Lodhimajra estates, carried in closed container trucks.',
    '/warehouse-storage':
      'Short or long-term storage for household goods or office furniture between leases or during a transfer.',
    '/car-transportation':
      'Car carrier pickup from Baddi to any city in India, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters wrapped in foam, corrugated sheets and stretch film, moved with your household goods or alone.',
  },

  localities: {
    title: (
      <>
        Industrial areas and villages <span className="hl">across Baddi</span>
      </>
    ),
    lead: 'We cover the town, its industrial estates and the villages along NH 105 up to Nalagarh. These names come from the state’s industrial area lists and local news reports.',
    items: [
      'Industrial Area Baddi',
      'Jharmajri (EPIP Phase-I)',
      'Thana (EPIP Phase-II)',
      'Barotiwala',
      'Katha (Apparel Park)',
      'Lodhimajra',
      'Malkumajra (Bhud)',
      'Sandholi',
      'Chokiwala',
      'Haripur',
      'Malpur',
      'Marrawala',
      'Kalranwali',
      'Kambawala',
      'Dasora Majra',
      'Shitalpur',
      'Nalagarh',
      'Pinjore',
    ],
    source: {
      label: 'HP Industries Department: industrial areas (December 2025)',
      url: 'https://emerginghimachal.hp.gov.in/themes/backend/uploads/plots-status/QPR-31-12-2025.pdf',
    },
  },
  pins: [
    {
      pin: '173205',
      offices: ['Baddi', 'Bhatoli Kalan', 'Bhood (Bhud)', 'Haripur Sandoli', 'Karuana', 'Sai', 'Thana'],
    },
    { pin: '174103', offices: ['Barotiwala', 'Mandhala', 'Surajpur'] },
    { pin: '174101', offices: ['Nalagarh', 'Lodhimajra', 'Manjholi'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Baddi</span>
      </>
    ),
    lead: 'In Baddi the road decides most of the plan: unfinished four-laning, truck traffic, monsoon damage and factory gates. We check all of these during the survey.',
    items: [
      {
        icon: 'route',
        title: 'Unfinished NH 105 four-laning',
        text: 'Four-laning of the 34.5 km Pinjore-Baddi-Nalagarh road began in April 2022 with a September 2024 target. The contractor left after about 45% of the work, and NHAI was re-tendering the rest in December 2025. We check the road before each move and route the truck around the worst stretches.',
      },
      {
        icon: 'clock',
        title: 'Slow stretch to Nalagarh',
        text: 'In September 2025, The Tribune reported that the 17.37 km Baddi-Nalagarh stretch of NH 105 was taking about an hour and a half to drive, and that the road turns to slush in rain. For moves towards Nalagarh, we load early and allow for this when we fix the delivery time.',
      },
      {
        icon: 'office',
        title: 'Factory gates and truck entry',
        text: 'The raised carriageway on NH 105 has blocked truck entry points to some factories. Before an office, store or plant move, we visit the site to find a gate our truck can use, and check the loading bay, the security rules and any timing limits.',
      },
      {
        icon: 'truck',
        title: 'Truck parking and congestion',
        text: 'Truck parking at Jharmajri, Chokiwala and Sandholi cannot hold the area’s whole fleet, and trucks parked along the highways add to congestion on a corridor that carries over 20,000 vehicles a day. We agree where our truck will stand and when it will load before moving day.',
      },
      {
        icon: 'shield',
        title: 'Monsoon flooding',
        text: 'Monsoon rain has flooded the BBN belt more than once, in July and August 2023 and again in September 2025, when buses stuck in slush at Malpur had to be pulled out with a hydra crane. On monsoon moves, we cover goods in plastic sheets and pick a dry window to load.',
      },
      {
        icon: 'pin',
        title: 'Bridges and diversions',
        text: 'Heavy rain in August 2023 damaged the Balad bridge linking Baddi with Haryana, and police sent traffic via Marrawala-Barotiwala and the Shahpur barrier. The Marrawala and Balad bridges were rebuilt in 2024, and new Charnia and Kiratpur bridges opened in August 2025. If a road closes again, we plan the truck on an open route.',
      },
    ],
  },

  extra: {
    id: 'industrial-moves',
    toc: 'Industrial area moves',
    eyebrow: 'Business moves',
    title: (
      <>
        Office and plant moves in <span className="hl">Baddi’s industrial areas</span>
      </>
    ),
    body: [
      <>
        Baddi’s industrial areas are spread along NH 105 and its link roads. The state’s list gives their sizes: EPIP
        Phase-II at Thana covers 252.81 acres, EPIP Phase-I at Jharmajri 198.21 acres, Lodhimajra 114.20 acres,
        Industrial Area Baddi 90.82 acres, Malkumajra at Bhud 74.80 acres and Barotiwala 60.06 acres, and there is
        also the Apparel Park at Katha. Towards Nalagarh, more estates sit at Plassra, Manjholi, Teliwala and other
        villages.
      </>,
      <>
        A move inside or between these estates covers only a few kilometres, and the site decides most of the plan:
        which gate the truck can use since the highway was raised, where it can wait, and what the security desk needs to
        see before it lets a vehicle in. We survey first, pack files, computers, stock and equipment in cartons and
        crates, and carry commercial goods in closed container trucks. Offices can move after hours or over a
        weekend.
      </>,
      <>
        For a step-by-step plan, read our{' '}
        <AppLink href="/blog/office-relocation-checklist-for-businesses">office relocation checklist</AppLink>.
      </>,
    ],
    points: [
      'Ask security about gate passes and vehicle entry for moving day',
      'Label each carton with its department and room at the new site',
      'Back up computers and servers before they are packed',
    ],
  },

  routes: {
    title: (
      <>
        Intercity moves <span className="hl">from Baddi</span>
      </>
    ),
    lead: 'Trucks leave Baddi on NH 105, south to Pinjore for Chandigarh and Delhi, or north through Nalagarh towards Swarghat. These are road distances from Baddi on the usual routes.',
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Amritsar', 'Manali', 'Delhi', 'Noida', 'Jammu', 'Gurugram', 'Jaipur', 'Mumbai', 'Hyderabad'],
    note: 'Distances are by road on the usual route. Roadworks on NH 105 and monsoon damage can add time on the road, so we confirm the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Baddi</span>
      </>
    ),
    lead: 'We quote each move after a survey, because a staff flat in Baddi town and an office inside an EPIP unit need different crews, packing and trucks. These are the things that change the price.',
    items: [
      {
        title: 'Volume and type of goods',
        text: 'A 1 BHK fits a small vehicle. A family house needs a larger truck, and office or plant goods may need a closed container truck.',
      },
      {
        title: 'Distance',
        text: `Short moves within the BBN belt cost less than intercity moves such as Baddi to Delhi, about ${toDelhi} km by road, which also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Road conditions',
        text: 'Roadworks on NH 105 or a monsoon diversion can add hours to a short trip, and the crew’s time is part of the cost.',
      },
      {
        title: 'Site access',
        text: 'A gate the truck cannot use, a long carry from where it stops, or a site that needs passes adds labour and time.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass or valuable equipment are quoted separately.',
      },
      {
        title: 'Timing',
        text: 'After-hours or weekend work for offices, and month-end or festive season dates for homes, can change the price. Book one to two weeks ahead for busy dates.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Baddi?',
      a: [
        'The price depends on the volume of goods, access at both ends, the packing needed, the distance and the date. A staff flat moved within the BBN belt costs far less than a family house moved to Delhi or an office moved to another state.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send photos or a video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Do you cover Jharmajri, Barotiwala and Nalagarh?',
      a: [
        'Yes. We cover Baddi town and the whole BBN belt, including Jharmajri, Thana, Barotiwala, Katha, Lodhimajra, Malkumajra (Bhud), Sandholi, Chokiwala, Haripur, Malpur, Marrawala, Shitalpur and Nalagarh, for both homes and business premises. Tell us the estate or village and a landmark near you when you call, and we will plan the survey.',
      ],
    },
    {
      q: 'Do NH 105 roadworks affect moving day in Baddi?',
      a: [
        'They can. Four-laning of the Pinjore-Baddi-Nalagarh road stalled after about 45% of the work, and in September 2025 the Baddi-Nalagarh stretch was slow to drive and turned to slush in rain. We check the road before the move, plan the route and allow for delays in the timing we agree with you.',
      ],
    },
    {
      q: 'Do you move households from Baddi to Delhi and other cities?',
      a: [
        `Yes. Baddi to Delhi is about ${toDelhi} km by road, Ludhiana ${km(geo.kmTo.Ludhiana)} km, Shimla ${km(geo.kmTo.Shimla)} km, Dehradun ${km(geo.kmTo.Dehradun)} km and Jaipur ${km(geo.kmTo.Jaipur)} km, and we also move families to Mumbai, Hyderabad, Bengaluru and other cities. Long-distance moves get extra protective packing, an agreed delivery date, updates on the way and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you move an office or store in a Baddi industrial area?',
      a: [
        'Yes. We survey the unit first to check the gate a truck can use, the loading bay and the security rules, then plan the crew, the packing and a closed container truck for commercial goods. Offices can move after hours or over a weekend, so the working week is not lost.',
      ],
    },
    {
      q: 'Can you transport my car or bike from Baddi?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. If you are transferring out of Baddi, you can book the vehicle with your house shifting or on its own.',
      ],
    },
    {
      q: 'Do you have an office in Baddi?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Baddi by road, and we have a branch in Dhakoli, Zirakpur, about ${toDhakoli} km away. Our crews cover Baddi, Barotiwala and Nalagarh from these offices, and we can also quote from photos or a video of your goods on WhatsApp.`,
      ],
    },
    {
      q: 'Is there a railway station in Baddi?',
      a: [
        'Not yet. A Chandigarh-Baddi broad-gauge line, sanctioned in 2007-08, is under construction and missed its June 2025 deadline. Its terminal is planned at Shitalpur, next to the Container Corporation of India depot. Until it opens, household moves from Baddi go by road, door to door.',
      ],
    },
    {
      q: 'When is the best time of year to move in Baddi?',
      a: [
        'Outside the monsoon, if you can choose. Heavy rain damaged roads and bridges in the BBN belt in July and August 2023 and flooded major roads in September 2025. If you must move in the rainy season, we cover goods in plastic sheets, watch the forecast and agree a backup date with you.',
      ],
    },
  ],

  reviews: ['Amit Singh', 'Kavita Arora', 'Vikas Mehta'],
  guides: [
    { href: '/blog/baddi-industrial-area-employee-relocation-guide', label: 'Baddi Industrial Area Employee Relocation Guide' },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
    { href: '/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh', label: 'How to get an accurate moving quote' },
    {
      href: '/blog/how-to-identify-genuine-packers-and-movers-vs-fraudulent-ones-in-chandigarh--india',
      label: 'How to tell genuine movers from fraudulent ones',
    },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
  ],
  sources: [
    { label: 'Census 2011 for Baddi and Solan district (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/0209__solan' },
    { label: 'Wikipedia: Baddi', url: 'https://en.wikipedia.org/wiki/Baddi' },
    { label: 'Wikipedia: Solan district (tehsils, BBN corridor)', url: 'https://en.wikipedia.org/wiki/Solan_district' },
    { label: 'Wikipedia: National Highway 105', url: 'https://en.wikipedia.org/wiki/National_Highway_105_(India)' },
    {
      label: 'HP Industries Department: industrial areas and plot status (December 2025)',
      url: 'https://emerginghimachal.hp.gov.in/themes/backend/uploads/plots-status/QPR-31-12-2025.pdf',
    },
    {
      label: 'The Tribune: NH 105 four-laning stuck again (December 2025)',
      url: 'https://www.tribuneindia.com/news/himachal/4-laning-of-nh-105-stuck-again-as-nhai-awaits-cost-approval/amp',
    },
    {
      label: 'The Tribune: Baddi-Nalagarh four-laning becomes a misery (September 2025)',
      url: 'https://www.tribuneindia.com/news/himachal/highway-of-hurdles-baddi-nalagarh-4-laning-becomes-motorists-misery',
    },
    {
      label: 'The Tribune: land identified for a Transport Nagar in Baddi',
      url: 'https://www.tribuneindia.com/news/archive/features/63-bighas-identified-for-transport-nagar-in-baddi-29649',
    },
    {
      label: 'The Tribune: Balad bridge damaged after heavy rain (August 2023)',
      url: 'https://www.tribuneindia.com/news/himachal/pier-collapses-baddi-bridge-suffers-massive-damage-after-heavy-rain-537839',
    },
    {
      label: 'The Tribune: new bridges on NH 105 (August 2025)',
      url: 'https://www.tribuneindia.com/news/himachal/smoother-rides-ahead-as-nh-105-gets-lifeline',
    },
    {
      label: 'The Tribune: rain floods roads in Baddi and Nalagarh (September 2025)',
      url: 'https://www.tribuneindia.com/news/himachal/incessant-rain-in-baddi-nalagarh-inundates-roads-damages-houses/amp',
    },
    {
      label: 'The Tribune: Baddi railway project to miss its deadline',
      url: 'https://www.tribuneindia.com/news/himachal/state-yet-to-provide-its-share-of-funding-baddi-railway-project-to-miss-deadline',
    },
    {
      label: 'The Tribune: survey for the Pinjore-Baddi track',
      url: 'https://www.tribuneindia.com/news/himachal/rlys-to-conduct-survey-for-pinjore-baddi-track-21288',
    },
  ],
  updated: '2026-10-20',
};
