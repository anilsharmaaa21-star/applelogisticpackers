import photo from '@/assets/images/locations/rajpura-panjab.jpg';
import { SITE } from '@/lib/site';
import { GEO, type DestinationName } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/rajpura-panjab'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDhakoli = Math.round(geo.kmToLocation['/dhakoli-zirakpur']);
const toBanur = Math.round(geo.kmToLocation['/banur-panjab']);
const toAmbala = Math.round(geo.kmToLocation['/ambala']);
const toPatiala = Math.round(geo.kmToLocation['/patiala']);
const km = (d: DestinationName) => Math.round(geo.kmTo[d]);

export const rajpura: LocationContent = {
  path: '/rajpura-panjab',
  name: 'Rajpura',
  district: 'Patiala',
  state: 'Punjab',
  region: 'Punjab',
  placeType: 'City',

  title: 'Packers and Movers in Rajpura, Punjab',
  description:
    'Packers and movers in Rajpura for house, office, factory, car and bike shifting in Old Rajpura, the Township and the Focal Point. Get a free survey and quote.',
  primaryKeyword: 'packers and movers in rajpura',
  keywords: [
    'packers and movers rajpura',
    'movers and packers rajpura',
    'best packers and movers in rajpura',
    'packers and movers charge',
    'packers and movers cost',
    'movers and packers charges',
    'how much does packers and movers charges',
    'house shifting rajpura',
    'office shifting rajpura',
    'car transport rajpura',
    'rajpura packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Rajpura</span>
    </>
  ),
  kicker: `Patiala district, Punjab · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office and factory moves, storage, and car and bike transport in Old Rajpura, Rajpura Township, the Focal Point and the villages around them. A free survey, a written quote, and the route checked before every move towards Delhi.',
  highlights: [
    'Free survey in town, Township and villages',
    'Route to Delhi checked before the day',
    'Closed container trucks for factory goods',
    'Written quote with no hidden charges',
  ],
  photo: {
    image: photo,
    alt: 'Yellow Rajpura Junction station board on the platform, with a goods train on the line beside it',
    caption: 'Rajpura Junction railway station',
    author: 'Sid Sharma5911',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rpj_rajpura_junction.jpg',
    position: '60% 50%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '92,301',
      note: 'Rajpura Municipal Council, the town itself; 82,956 in 2001',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://citypopulation.de/en/india/punjab/0314__patiala/' },
    },
    {
      label: 'Tehsil (2011)',
      value: '3,91,011',
      note: 'All of Rajpura tehsil, often misquoted as the town figure; 2,83,334 rural',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://citypopulation.de/en/india/punjab/admin/patiala/00254__rajpura/' },
    },
    {
      label: 'Railway junction',
      value: 'RPJ',
      note: 'Rajpura Junction, where the Bathinda line meets the Ambala-Attari main line',
      source: { label: 'Wikipedia: Rajpura Junction', url: 'https://en.wikipedia.org/wiki/Rajpura_Junction_railway_station' },
    },
    {
      label: 'Highways',
      value: 'NH 44 and NH 7',
      note: 'The Delhi-Amritsar and Zirakpur-Patiala roads, which meet at Rajpura',
      source: { label: 'Wikipedia: National Highway 44', url: 'https://en.wikipedia.org/wiki/National_Highway_44_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        Shifting home or business <span className="hl">in Rajpura</span>
      </>
    ),
    body: [
      <>
        We work as packers and movers in Rajpura from our head office in Manimajra, {fromOffice} km away by road.
        Rajpura is in Patiala district and is the headquarters of one of its three subdivisions and one of its six
        tehsils. NH 44, the Delhi-Amritsar road, meets NH 7 from Zirakpur and Patiala here, and Rajpura Junction is
        where the Bathinda line joins the Ambala-Attari main line.
      </>,
      <>
        Rajpura Municipal Council, which is the town itself, counted 82,956 people in 2001 and 92,301 at the 2011
        Census. The larger figure of 3,91,011 that is sometimes quoted for Rajpura is the whole tehsil, of whom 2,83,334
        live in villages. A move here could be a house in Old Rajpura or Rajpura Township, a home in Ganesh Nagar or on
        the Chandigarh or Patiala road, or a family in a village such as Shamdu or Nalash.
      </>,
      <>
        Rajpura is an industrial town too. Its large and medium units make Vanaspati ghee, power cables, bicycles and
        bicycle parts, and it has an industrial focal point. Larsen &amp; Toubro runs the 1,400 MW coal-fired power plant
        at Nalash, commissioned in 2014, and Chitkara University has its campus at Jansla on the Chandigarh-Patiala
        highway. A 1,099-acre Integrated Manufacturing Cluster is planned at the junction of NH 44 and the old NH 64,
        now NH 7, and an 18.11 km Mohali-Rajpura rail line, sanctioned in September 2024, was at the land-acquisition
        stage in May 2026.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for homes in Old Rajpura, Rajpura Township, Ganesh Nagar and the villages of the tehsil, with help unpacking.',
    '/office-shifting':
      'Offices, shops and factory units in the Focal Point and the market areas, moved in closed container trucks after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage for household goods or stock while the new home or premises is made ready.',
    '/car-transportation':
      'Car carrier pickup from your Rajpura address to any city in India, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, for a student at Chitkara or a family moving cities.',
  },

  localities: {
    title: (
      <>
        Old Rajpura, the Township <span className="hl">and nearby villages</span>
      </>
    ),
    lead: 'We move homes and businesses in both parts of the town, along the highways and in the villages of the tehsil. These are some of the places we cover.',
    items: [
      'Old Rajpura',
      'Rajpura Township',
      'Focal Point',
      'Ganesh Nagar',
      'Old Mirch Mandi',
      'Rajpura-Chandigarh Road',
      'Rajpura-Patiala Road',
      'Nilpur',
      'Shamdu',
      'Nalash',
      'Jansla',
      'Shambhu',
      'Basantpura',
      'Bhapal',
      'Chalheri',
      'Khadauli',
      'Pola',
      'Suhron',
      'Ugani',
    ],
    source: { label: 'Wikipedia: Rajpura, The Tribune and India Post', url: 'https://en.wikipedia.org/wiki/Rajpura' },
  },
  pins: [
    { pin: '140401', offices: ['Rajpura (head post office)', 'IA Rajpura', 'IFP Rajpura (Industrial Focal Point)', 'KSM Rajpura'] },
    {
      pin: '140402',
      offices: [
        'Rajpura Township',
        'Shamdoo (Shamdu)',
        'Basantpura',
        'Bhapal',
        'Bhedwal',
        'Chalheri',
        'Chamaru',
        'Dhankansu Kalan',
        'Khadauli',
        'Kotla',
        'Pola',
        'Suhron',
        'Ugani',
      ],
    },
    {
      pin: '140417',
      offices: ['Shambhu', 'Shambu Kalan', 'Gadapur', 'Jandmangoli', 'Kheri Gurna', 'Nanhera', 'Nogawan', 'Sandharsi', 'Tepla', 'Thuha', 'Untsar'],
    },
    { pin: '140601', offices: ['Jhansla (Jansla)'] },
  ],

  conditions: {
    title: (
      <>
        What affects a move <span className="hl">in Rajpura</span>
      </>
    ),
    lead: 'Highway closures, winter fog, the monsoon and crowded markets can all change a moving day here. We check each of them while planning your date.',
    items: [
      {
        icon: 'route',
        title: 'The Shambhu border',
        text: 'The Shambhu border on NH-44, about 15 km from Rajpura on the Punjab-Haryana line, was closed to traffic from February 2024 during farmer protests. Police diverted Delhi-bound traffic through Banur, Dera Bassi and Ambala, or through Patiala, Pehowa and Kurukshetra. Before any move towards Delhi, we check the crossing and quote the route we will use.',
      },
      {
        icon: 'truck',
        title: 'Market encroachment',
        text: 'Shopkeepers in Rajpura’s market areas name encroachment by hawkers as a major problem. For homes and shops near the markets, we fix a loading point where the truck can stand without blocking the road, start early and bring goods to it on trolleys.',
      },
      {
        icon: 'clock',
        title: 'Winter fog',
        text: 'Dense winter fog affects the area. On 26 December 2023 very dense fog was reported at Patiala and other Punjab districts, and 50 trains were delayed in the Ambala railway division, which includes Rajpura. In December and January we keep the truck off the highway in thick fog and allow extra time for it.',
      },
      {
        icon: 'shield',
        title: 'Monsoon months',
        text: 'Patiala district, which includes Rajpura, gets about 788 mm of rain in a normal year, about 628 mm of it in the monsoon. The monsoon usually sets in during the first week of July and withdraws in the second week of September. On monsoon moves we cover every load with plastic sheets.',
      },
      {
        icon: 'office',
        title: 'Factory and office moves',
        text: 'For a factory or office move in the Focal Point, we visit first to list machines, stock and records, crate fragile equipment in wood and carry goods in closed container trucks. Work can move one section at a time, after hours or over a weekend, so the unit keeps running.',
      },
      {
        icon: 'home',
        title: 'Village homes',
        text: 'The villages of the tehsil, such as Shamdu, Basantpura, Ugani and Shambhu, have their own post offices on PINs 140402 and 140417. Access to village homes differs from house to house, so we check it on a video call or at the survey before choosing the vehicle.',
      },
    ],
  },

  extra: {
    id: 'old-rajpura-and-township',
    toc: 'Old Rajpura and Township',
    eyebrow: 'Know the town',
    title: (
      <>
        Old Rajpura and <span className="hl">Rajpura Township</span>
      </>
    ),
    body: [
      <>
        Rajpura has two distinct parts. Old Rajpura is the historic core, with narrow lanes and traditional housing.
        Rajpura Township is a planned area laid out after independence. The new town grew after 1947 to resettle
        refugees from Bahawalpur, and the population rose from 4,735 in 1941 to 23,310 in 1951. Kasturba Sewa Mandir,
        the refugee resettlement centre of Bibi Amtus Salam, is a landmark from that time.
      </>,
      <>
        The two parts need different planning. In Old Rajpura we look at the lane, the doorway and the stairs at the
        survey, then either carry goods on trolleys to a truck parked on the nearest wider road or use a smaller
        vehicle to shuttle them out.
      </>,
      <>
        Addresses differ too. India Post lists Rajpura Township as its own post office on PIN 140402, while the main
        Rajpura office, IA Rajpura and IFP Rajpura are on 140401. Give us the right PIN and a landmark for both ends,
        so the crew finds the house first time.
      </>,
    ],
    points: [
      'Tell us whether the house is in Old Rajpura or the Township',
      'Send a photo or video of the lane and the entrance',
      'Name a landmark near the house for the driver',
    ],
  },

  routes: {
    title: (
      <>
        Intercity routes <span className="hl">from Rajpura</span>
      </>
    ),
    lead: `Rajpura is where NH 44 and NH 7 meet, so Ludhiana is ${km('Ludhiana')} km away by road and Delhi ${km('Delhi')} km. These are the road distances on the usual routes.`,
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Manali', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: `Closer by, Banur is ${toBanur} km away, Ambala ${toAmbala} km and Patiala ${toPatiala} km. Distances are by road on the usual route. If the Shambhu crossing is closed, Delhi-bound moves take a longer diversion, which we confirm in your quote.`,
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Rajpura</span>
      </>
    ),
    lead: 'We give a written quote for each move after a survey or a video call, because a house in Old Rajpura and one in the Township can take very different time to load. These are the things that change the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A 1 BHK or a student’s room fits in a tempo or mini truck. A large house or a shop with stock needs a full-size truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Moves within Rajpura, or to Banur and Ambala, are short local jobs. Rajpura to Delhi is ${km('Delhi')} km by road, and longer moves also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Route on the day',
        text: 'If the Shambhu crossing is closed, a Delhi-bound truck takes a longer diversion through Banur, Dera Bassi and Ambala or through Patiala, and the extra distance is in the quote.',
      },
      {
        title: 'Access',
        text: 'Narrow lanes in Old Rajpura can mean a longer carry or a smaller shuttle vehicle, and stairs at either end add time.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile things. Wooden crates for glass, machines or valuables are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Weekends, month-ends and the wedding season are busier, and winter fog can slow long drives. Book one to two weeks ahead for the widest choice of dates.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Rajpura?',
      a: [
        'It depends on how much you are moving, the lane, stairs and parking at both ends, the packing you need, the distance and the date. A shift within Rajpura costs much less than a full house going to another state.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'How do I choose the best packers and movers in Rajpura?',
      a: [
        'Ask for a written quotation after a survey or a video call, check that the company is GST registered and offers transit insurance, and read its reviews. We are GST registered, rated 4.9 on Google by more than 135 customers, and give every quote in writing with no hidden charges.',
      ],
    },
    {
      q: 'Which areas of Rajpura do you cover?',
      a: [
        'All of the town, including Old Rajpura, Rajpura Township, Ganesh Nagar, Old Mirch Mandi, the Focal Point and the Chandigarh and Patiala roads, as well as Nilpur and villages such as Shamdu, Nalash, Jansla, Basantpura, Ugani and Shambhu. We also handle short moves from Rajpura to Banur, Ambala and Patiala.',
      ],
    },
    {
      q: 'Is the Shambhu border open for a move from Rajpura to Delhi?',
      a: [
        'Check close to your date. The crossing on NH-44, about 15 km from Rajpura, was closed from February 2024 during farmer protests, and police sent Delhi-bound traffic through Banur, Dera Bassi and Ambala, or through Patiala, Pehowa and Kurukshetra. We confirm the crossing’s status before the move and plan the route around it.',
      ],
    },
    {
      q: 'Do you move households from Rajpura to Delhi and other cities?',
      a: [
        `Yes. Rajpura to Delhi is about ${km('Delhi')} km by road and to Noida ${km('Noida')} km, and we also move families to Ludhiana (${km('Ludhiana')} km), Amritsar (${km('Amritsar')} km), Jaipur (${km('Jaipur')} km), Mumbai, Bengaluru and other cities, with extra protective packing, an agreed delivery date and optional transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Rajpura?',
      a: [
        'Yes. Cars go on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. Either can travel with your household goods or on its own, from your door in Rajpura or in a village nearby.',
      ],
    },
    {
      q: 'Can you move a student’s room at Chitkara University?',
      a: [
        'Yes. Chitkara University’s campus is at Jansla on the Chandigarh-Patiala highway. For a hostel or rented room, we send a tempo or mini truck with a small crew, pack books, clothes and a few pieces of furniture properly, and can store them over the holidays.',
      ],
    },
    {
      q: 'Do you shift factories and offices in Rajpura’s Focal Point?',
      a: [
        'Yes. We move office furniture, records, stock and machines in the Focal Point and the industrial area. We visit the site first, crate fragile equipment, use lifting belts, sliders and ramps for heavy items, and carry goods in closed container trucks, after hours or over a weekend if the unit must keep working.',
      ],
    },
    {
      q: 'Do you have an office in Rajpura?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Rajpura by road, and our branch in Dhakoli, Zirakpur is ${toDhakoli} km away. Our crews cover Rajpura, the Township and the villages of the tehsil from these offices, and you can book a survey on any day of the week.`,
      ],
    },
  ],

  reviews: ['Rohit Sharma', 'Kavita Arora'],
  guides: [
    { href: '/blog/how-to-choose-packers-and-movers-in-india', label: 'How to choose packers and movers in India' },
    {
      href: '/blog/how-to-identify-genuine-packers-and-movers-vs-fraudulent-ones-in-chandigarh--india',
      label: 'How to tell genuine movers from fraudulent ones',
    },
    { href: '/blog/moving-from-chandigarh-to-bangalore-pune-or-delhi-ncr', label: 'Moving to Bengaluru, Pune or Delhi NCR' },
    { href: '/blog/best-packing-materials-used-by-top-packers-and-movers', label: 'Packing materials used by professional movers' },
  ],
  sources: [
    { label: 'Census 2011 town populations, Patiala district (citypopulation.de)', url: 'https://citypopulation.de/en/india/punjab/0314__patiala/' },
    { label: 'Census 2011 Rajpura tehsil (citypopulation.de)', url: 'https://citypopulation.de/en/india/punjab/admin/patiala/00254__rajpura/' },
    { label: 'Wikipedia: Rajpura', url: 'https://en.wikipedia.org/wiki/Rajpura' },
    { label: 'Wikipedia: Patiala district', url: 'https://en.wikipedia.org/wiki/Patiala_district' },
    { label: 'Wikipedia: Rajpura Junction railway station', url: 'https://en.wikipedia.org/wiki/Rajpura_Junction_railway_station' },
    { label: 'Wikipedia: National Highway 44', url: 'https://en.wikipedia.org/wiki/National_Highway_44_(India)' },
    { label: 'Wikipedia: National Highway 7', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
    { label: 'Wikipedia: Rajpura Thermal Power Plant', url: 'https://en.wikipedia.org/wiki/Rajpura_Thermal_Power_Plant' },
    { label: 'Wikipedia: Chitkara University, Punjab', url: 'https://en.wikipedia.org/wiki/Chitkara_University,_Punjab' },
    { label: 'NICDC: Integrated Manufacturing Cluster, Rajpura-Patiala', url: 'https://nicdc.in/projects/12-new-projects/imc-rajpura-patiala-punjab' },
    {
      label: 'The Tribune: Mohali-Rajpura rail link land acquisition (2026)',
      url: 'https://www.tribuneindia.com/news/chandigarh/mohali-rajpura-rail-link-stung-by-centres-rap-punjab-clears-decks-for-land-acquisition/',
    },
    {
      label: 'The Tribune: the Bahawalpuris’ journey to Rajpura',
      url: 'https://www.tribuneindia.com/news/patiala/partition-bahawalpuris-long-journey-to-rajpura-396917/',
    },
    {
      label: 'The Tribune: police divert traffic around the Shambhu border (2024)',
      url: 'https://www.tribuneindia.com/news/punjab/police-divert-traffic-to-avoid-inconvenience-to-commuters-589483',
    },
    { label: 'The Tribune: Rajpura market traders on encroachment', url: 'https://tribuneindia.com/news/ground-zero-rooting-for-revival' },
    {
      label: 'The Tribune: dense fog hits air and rail services (2023)',
      url: 'https://www.tribuneindia.com/news/punjab/north-in-grip-of-dense-fog-air-rail-services-hit-575643/amp',
    },
    {
      label: 'The Tribune: Rajpura development projects approved',
      url: 'https://www.tribuneindia.com/news/patiala/rajpura-set-to-get-facelift-as-key-development-projects-given-nod-492261/amp',
    },
    {
      label: 'ICAR-CRIDA: Patiala district agriculture contingency plan (rainfall)',
      url: 'https://icar-crida.res.in/CP/Punjab/PAU,%20Ludhiana/PUNJAB%2011-Patiala%2030.04.2011.pdf',
    },
  ],
  updated: '2026-10-20',
};
