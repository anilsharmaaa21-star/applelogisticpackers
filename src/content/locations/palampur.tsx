import photo from '@/assets/images/locations/palampur.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/palampur'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDelhi = Math.round(geo.kmTo.Delhi);
const toLudhiana = Math.round(geo.kmTo.Ludhiana);
const toAmritsar = Math.round(geo.kmTo.Amritsar);
const toJammu = Math.round(geo.kmTo.Jammu);
const toManali = Math.round(geo.kmTo.Manali);
const toShimla = Math.round(geo.kmTo.Shimla);
const toDharamshala = Math.round(geo.kmToLocation['/dharmshala']);

export const palampur: LocationContent = {
  path: '/palampur',
  name: 'Palampur',
  district: 'Kangra',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'City',

  title: 'Packers and Movers in Palampur',
  description:
    'Packers and movers in Palampur for house, office, car and bike shifting in Tanda, Rajpur, Maranda, Bhawarna and nearby villages. Get a free written quote.',
  primaryKeyword: 'packers and movers in palampur',
  keywords: [
    'packers and movers palampur',
    'packers and movers palampur himachal pradesh',
    'movers and packers palampur',
    'house shifting palampur',
    'home shifting services in palampur',
    'shifting services palampur',
    'office shifting palampur',
    'car transport palampur',
    'bike transport palampur',
    'palampur packers and movers charges',
    'movers and packers for few items',
  ],

  h1: (
    <>
      Packers and Movers in <span>Palampur</span>
    </>
  ),
  kicker: `Kangra, Himachal Pradesh · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport in Palampur and the villages around it, from Tanda and Rajpur to Maranda and Bhawarna. One written quote, rain-proof packing, and a route planned around the works on NH 154.',
  highlights: [
    'Free survey in town and the merged villages',
    'Route checked against NH 154 works',
    'Written quote with no hidden charges',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Rows of tea bushes on a sloping garden in Palampur, with tall trees and mountains behind',
    caption: 'Tea garden in Palampur',
    author: 'UnpetitproleX',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Palampur_tea_plantation,_Himachal_Pradesh,_India.jpg',
    position: '50% 60%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '3,543',
      note: 'Palampur Municipal Council, before 14 panchayats were merged in',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://citypopulation.de/en/india/himachalpradesh/0202__kangra' },
    },
    {
      label: 'Corporation area',
      value: '14.96 sq km',
      note: 'Palampur Municipal Corporation, in 15 wards',
      source: { label: 'Wikipedia: Palampur', url: 'https://en.wikipedia.org/wiki/Palampur' },
    },
    {
      label: 'Elevation',
      value: '1,256 m',
      note: 'Palampur town; other figures put it near 1,300 m',
      source: { label: 'Wikipedia: Palampur', url: 'https://en.wikipedia.org/wiki/Palampur' },
    },
    {
      label: 'Highway',
      value: 'NH 154',
      note: 'The Pathankot-Mandi highway, which runs through the town',
      source: {
        label: 'The Tribune',
        url: 'https://www.tribuneindia.com/news/himachal/3-years-on-palampur-padhar-road-widening-work-held-up',
      },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or office <span className="hl">in Palampur</span>
      </>
    ),
    body: [
      <>
        Palampur is on the Pathankot-Mandi highway (NH 154) in Kangra district, with Kangra and Pathankot to the west and
        Baijnath and Mandi to the east. The gardens around the town grow Kangra tea, which has held Geographical
        Indication status since 2005. For packers and movers in Palampur, the highway and the village roads around the
        town shape most of the planning.
      </>,
      <>
        The town has grown by merger. Palampur Municipal Council had 3,543 residents at the 2011 Census. When 14
        surrounding panchayats were merged to form the Municipal Corporation, the population of the area, counted on
        2011 data, came to 40,385. The wider tehsil is almost all rural: 1,85,733 of its 1,89,276 people lived in rural
        areas in 2011. A move here could be from a house in Tanda or Rajpur, inside the corporation, or from a tehsil
        village such as Andretta or Paror.
      </>,
      <>
        Palampur is also home to Chaudhary Sarwan Kumar Himachal Pradesh Agricultural University, founded on 1 November
        1978, and to the CSIR-Institute of Himalayan Bioresource Technology, and it has a large army presence. A move
        here may follow a new job or a posting, with the dates already set.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Palampur by road. Book a free pre-move survey, or send a
        list, photos or a video of your goods on WhatsApp, and we send a written quote with no hidden charges.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for houses in town and in the merged villages, including homes a short carry from the road, with help unpacking at the other end.',
    '/office-shifting':
      'Offices, shops and institute departments moved after hours, with files and computers labelled by room so they go back in the right place.',
    '/warehouse-storage':
      'Short or long-term storage when army quarters or a new house are not ready on the day you leave the old one.',
    '/car-transportation':
      'Car carrier pickup from Palampur to Chandigarh, Delhi and other cities, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Palampur and the <span className="hl">villages around it</span>
      </>
    ),
    lead: 'We cover the Municipal Corporation wards and the villages of Palampur tehsil. Tanda, Rajpur, Kalu di Hatti, Banuri and Bharmat are inside the corporation; the others are villages and places across the tehsil.',
    items: [
      'Tanda',
      'Rajpur',
      'Kalu di Hatti',
      'Banuri',
      'Bharmat',
      'Maranda',
      'Holta',
      'Ghugar',
      'Aima',
      'Lohna',
      'Bhawarna',
      'Arla',
      'Paror',
      'Saloh',
      'Khalet',
      'Sughar',
      'Rakh',
      'Andretta (Andreta)',
      'Chauki',
    ],
    source: {
      label: 'Census 2011 village list for Palampur tehsil, and The Tribune',
      url: 'https://www.census2011.co.in/data/subdistrict/111-palampur-kangra-himachal-pradesh.html',
    },
  },
  pins: [
    {
      pin: '176061',
      offices: [
        'Palampur',
        'Ghuggar (Ghugar)',
        'Rajpur',
        'Banuri',
        'Chowki Khalet',
        'Bandla Tea Estate',
        'Sungal Tea Estate',
        'Bhadraina',
        'Bindravan',
        'Chandpur',
        'Deogram',
        'Geeta Peeth',
        'Kamlehar',
        'Kandgawal Tikker',
        'Kandi',
        'Menjha',
        'Nachhir',
        'Patti',
        'Rajehar',
        'Saperu',
      ],
    },
    { pin: '176062', offices: ['Auc Palampur'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Palampur</span>
      </>
    ),
    lead: 'Palampur moves depend on the state of NH 154 and on the rain. We plan for both during the survey and confirm the route the day before loading.',
    items: [
      {
        icon: 'route',
        title: 'Four-laning towards Pathankot',
        text: 'Work to four-lane the Pathankot-Mandi highway between Pathankot and Palampur was under way in August 2024, and road conditions vary by section. For moves towards Punjab and Jammu, we check the stretch before the truck sets off.',
      },
      {
        icon: 'flag',
        title: 'Stalled stretch towards Mandi',
        text: 'By August 2024 the widening of the roughly 60 km Palampur-Padhar stretch towards Mandi had been held up for three years over land acquisition. Moves east towards Baijnath and Mandi still use the existing road, and we plan the day with that in mind.',
      },
      {
        icon: 'shield',
        title: 'Heavy rain in July and August',
        text: 'Palampur gets about 2,493 mm of rain a year, with about 710 mm in July and 738 mm in August. On monsoon moves we cover cartons and furniture with plastic sheets and keep the walk from the truck to the door as short as we can.',
      },
      {
        icon: 'truck',
        title: 'Landslides on NH 154',
        text: 'Monsoon landslides block NH 154 in Kangra district; in July 2025 one hit the highway near Chambi in Shahpur. For long-distance moves in the rains, we check the road on the day and keep a spare day in the plan.',
      },
      {
        icon: 'team',
        title: 'Army postings',
        text: 'Palampur has a large army presence. If your move follows a posting order, tell us the date you must vacate and the date you report, and we plan the packing, the transport and any storage around those two dates.',
      },
      {
        icon: 'office',
        title: 'University and institute campuses',
        text: 'The agricultural university’s campus covers 6.49 sq km, and the CSIR-Institute of Himalayan Bioresource Technology is also in Palampur. For campus housing, labs or offices, we ask about gate entry and the estate office’s rules before the move day.',
      },
    ],
  },

  extra: {
    id: 'village-homes',
    toc: 'Village homes',
    eyebrow: 'Merged areas',
    title: (
      <>
        Moving to a home in the <span className="hl">merged villages</span>
      </>
    ),
    body: [
      <>
        Many Palampur addresses are in villages that joined the Municipal Corporation with the merger: Tanda, now Ward
        13 with its own market, and places such as Rajpur, Kalu di Hatti, Banuri and Bharmat. The wider tehsil adds
        villages such as Andretta, Paror, Saloh and Lohna.
      </>,
      <>
        A village house is surveyed differently from a house on the highway. We check how close a truck can get, whether
        a smaller vehicle is needed for the last stretch, and how far the crew will carry goods by hand. A short video of
        the approach from the nearest road, along with the rooms, gives us what we need for an accurate written quote
        without a wasted trip.
      </>,
      <>
        Most of Palampur’s rain falls in July and August, and a path that is easy in dry weather is slower to cross in
        the wet. For monsoon moves to or from a village home we bring extra sheets to cover goods on the carry, and add
        hands if the walk is long. If you are moving between a house in town and one in a village, we look at both ends
        before we quote.
      </>,
    ],
    points: [
      'Send a video of the approach from the nearest road',
      'Tell us if the last stretch is a footpath or steps',
      'Point out heavy items that may need extra hands',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Palampur</span>
      </>
    ),
    lead: `Manali (${toManali} km), Shimla (${toShimla} km) and Jammu (${toJammu} km) are the nearest of the routes below, and our Chandigarh office is ${fromOffice} km away. These are the road distances on the usual routes from Palampur.`,
    destinations: ['Manali', 'Shimla', 'Jammu', 'Amritsar', 'Ludhiana', 'Dehradun', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: 'Distances are by road from Palampur town on the usual route. Highway works on NH 154 and monsoon landslides can add time, so we confirm the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Palampur</span>
      </>
    ),
    lead: 'Every Palampur move is quoted in writing after a survey, since a house on the highway and a village home in Bhawarna can need different vehicles and crews. These are the things that change the price.',
    items: [
      {
        title: 'Access to the house',
        text: 'A house the truck can reach is quick to load. Where the last stretch is a lane or a path, the crew carries goods further, which takes more time.',
      },
      {
        title: 'Size of the load',
        text: 'A few items or a single room goes on a small vehicle. A family house with heavy furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `A move within Palampur, or to Dharamshala ${toDharamshala} km away, is a short job. Moves to Chandigarh (${fromOffice} km) or Delhi (${toDelhi} km) also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Road conditions',
        text: 'Highway works and monsoon landslides can lengthen the drive or force a diversion, and the quote for a long route allows for this.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile items. Wooden crates for glass, mirrors or valuable pieces are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'July and August are the wettest months. Weekends, month-ends and the wedding season are busier, so book one to two weeks ahead.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Palampur?',
      a: [
        'The cost depends on the volume of goods, how close a vehicle can get to each house, how much packing you need, the distance and the date. Moving a few items costs far less than moving a full family house.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Which areas in and around Palampur do you cover?',
      a: [
        'All of Palampur town and the merged villages of the Municipal Corporation, such as Tanda, Rajpur, Kalu di Hatti, Banuri and Bharmat, and villages across the tehsil, including Maranda, Holta, Ghugar, Bhawarna, Andretta, Paror and Lohna. For a village house, a short video of the approach from the road helps us quote.',
      ],
    },
    {
      q: 'Is the highway through Palampur under construction?',
      a: [
        'In 2024 four-laning was under way on NH 154 between Pathankot and Palampur, while the roughly 60 km Palampur-Padhar stretch towards Mandi had been stalled for three years over land acquisition. Conditions differ by section, so we check the route for each move and allow for diversions on long journeys.',
      ],
    },
    {
      q: 'Do you move households from Palampur to Chandigarh, Delhi and other cities?',
      a: [
        `Yes. Palampur is about ${fromOffice} km by road from our Manimajra office in Chandigarh and ${toDelhi} km from Delhi. Ludhiana is ${toLudhiana} km away, Amritsar ${toAmritsar} km and Jammu ${toJammu} km. Long-distance moves get extra protective packing, an agreed delivery date and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you move just a few items from Palampur?',
      a: [
        'Yes. A few pieces of furniture, a student’s room or a handful of cartons can go on a small vehicle, and a full house gets a truck sized to the load. Either way you get a written quote first, and the same packing standard.',
      ],
    },
    {
      q: 'Can you transport my car or bike from Palampur?',
      a: [
        'Yes. Your car goes on an open or closed car carrier after we inspect and photograph it at pickup. Bikes and scooters are wrapped in foam, corrugated sheets and stretch film. Book them with your household move or on their own, to any city.',
      ],
    },
    {
      q: 'Do you have an office in Palampur?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km away by road, with branches in Dhakoli (Zirakpur) and Rampur Bushahr. We plan Palampur moves from Chandigarh, quote from a free survey or a WhatsApp video, and send the crew and vehicle on the agreed day.`,
      ],
    },
    {
      q: 'Do you handle moves for army families and institute staff in Palampur?',
      a: [
        'Yes. Palampur has a large army presence, and the agricultural university and the CSIR-Institute of Himalayan Bioresource Technology are both here. Tell us your vacating and joining dates, and any gate or estate office rules, and we plan packing, transport and, if needed, storage around them.',
      ],
    },
    {
      q: 'When is the wettest time to move in Palampur?',
      a: [
        'July and August. Palampur gets about 2,493 mm of rain a year, around 710 mm of it in July and 738 mm in August, and monsoon landslides can block NH 154. If you must move then, we wrap goods against rain and keep a spare day in the plan.',
      ],
    },
  ],

  reviews: ['Vikas Mehta', 'Rohit Sharma'],
  guides: [
    {
      href: '/blog/packers-and-movers-in-palampur-charges-cost-factors-rates',
      label: 'Packers and Movers in Palampur Charges: Cost Factors & Rates',
    },
    {
      href: '/blog/how-to-choose-the-best-packers-and-movers-in-palampur',
      label: 'How to Choose Packers and Movers in Palampur: 7-Point Checklist',
    },
    {
      href: '/blog/best-packers-and-movers-in-palampur-guide',
      label: 'Best Packers and Movers in Palampur: Complete Guide',
    },
    {
      href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs',
      label: 'How to declutter before a move and cut shifting costs',
    },
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Challenges of a hill move: our Shimla guide',
    },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport your car or bike to another city' },
    { href: '/blog/packing-materials-for-safe-moving', label: 'Packing materials for a safe move' },
  ],
  sources: [
    { label: 'Census 2011 town and district population, Kangra (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/0202__kangra' },
    { label: 'Palampur tehsil, Census 2011 (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/admin/kangra/00111__palampur/' },
    { label: 'Census 2011 village list for Palampur tehsil', url: 'https://www.census2011.co.in/data/subdistrict/111-palampur-kangra-himachal-pradesh.html' },
    {
      label: 'Citizen Matters: Palampur, Solan and Mandi become municipal corporations',
      url: 'https://citizenmatters.in/himachal-pradesh-palampur-solan-mandi-new-municipal-corporations/',
    },
    {
      label: 'The Tribune: Tanda villages merged with the Palampur MC',
      url: 'https://www.tribuneindia.com/news/himachal/palapur-ward-watch-tanda-villages-merged-with-mc-but-no-end-to-locals-woes-611924',
    },
    {
      label: 'The Tribune: Palampur-Padhar road widening held up',
      url: 'https://www.tribuneindia.com/news/himachal/3-years-on-palampur-padhar-road-widening-work-held-up',
    },
    {
      label: 'The Tribune: landslide blocks highway at Shahpur',
      url: 'https://www.tribuneindia.com/news/himachal/landslide-blocks-highway-damages-shops-in-shahpur-mla-seeks-relief/',
    },
    { label: 'Kangra district administration: Palampur tea garden', url: 'https://hpkangra.nic.in/tourist-place/palampur-tea-garden/' },
    {
      label: 'Wikipedia: CSK Himachal Pradesh Agricultural University',
      url: 'https://en.wikipedia.org/wiki/Chaudhary_Sarwan_Kumar_Himachal_Pradesh_Krishi_Vishvavidyalaya',
    },
    { label: 'CSIR-Institute of Himalayan Bioresource Technology', url: 'https://www.ihbt.res.in/' },
    { label: 'Wikipedia: Palampur (climate, wards and railway station)', url: 'https://en.wikipedia.org/wiki/Palampur' },
  ],
  updated: '2026-10-20',
};
