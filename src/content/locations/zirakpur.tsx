import photo from '@/assets/images/locations/zirakpur.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/zirakpur'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const km = {
  delhi: Math.round(geo.kmTo.Delhi),
  noida: Math.round(geo.kmTo.Noida),
};

export const zirakpur: LocationContent = {
  path: '/zirakpur',
  name: 'Zirakpur',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Tricity',
  placeType: 'City',

  title: 'Packers and Movers in Zirakpur, Punjab',
  description:
    'Packers and movers in Zirakpur for house, shop, car and bike shifting on VIP Road, Patiala Road and beyond. Branch office in Dhakoli. Get a free quote today.',
  primaryKeyword: 'packers and movers in zirakpur',
  keywords: [
    'packers and movers zirakpur',
    'movers and packers zirakpur',
    'packers and movers in zirakpur punjab',
    'packers and movers zirakpur price',
    'movers and packers zirakpur price list',
    'best packers and movers in zirakpur',
    'packers and movers in vip road zirakpur',
    'movers and packers vip road zirakpur',
    'household shifting services zirakpur',
    'local shifting services zirakpur',
    'packers and movers zirakpur contact number',
    'car transport zirakpur',
    'bike transport service zirakpur',
  ],

  h1: (
    <>
      Packers and Movers in <span>Zirakpur</span>
    </>
  ),
  kicker: 'SAS Nagar, Punjab · our branch office is in Dhakoli, Zirakpur',
  lead: 'House shifting, shop and office moves, storage, and car and bike transport across Zirakpur, from VIP Road and Patiala Road to Lohgarh, Bhabat and Singhpura. Our branch office is in Dhakoli, inside Zirakpur, and we time every truck around the town’s busy junctions.',
  highlights: [
    'Branch office in Dhakoli, Zirakpur',
    'Trucks timed around Patiala Chowk peaks',
    'Free survey and written quote',
    'Shop and godown moves',
  ],
  photo: {
    image: photo,
    alt: 'Zirakpur skyline at dusk, with a high-rise hotel, shopping complexes and a car park in the foreground',
    caption: 'Zirakpur skyline',
    author: 'Botjagdeep567',
    license: 'CC0',
    licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zirakpur_Skyline.jpg',
    position: '50% 55%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '95,553',
      note: 'Zirakpur Municipal Council area, Census 2011, in 15 wards',
      source: { label: 'GMADA Revised Master Plan Zirakpur', url: 'https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf' },
    },
    {
      label: 'Planning area',
      value: '38.29 sq km',
      note: 'Zirakpur Local Planning Area in GMADA’s master plan',
      source: { label: 'GMADA Revised Master Plan Zirakpur', url: 'https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf' },
    },
    {
      label: 'Highways',
      value: 'NH 5, NH 7, NH 152',
      note: 'Meet at Zirakpur, towards Shimla, Patiala and Ambala',
      source: { label: 'Wikipedia: Zirakpur', url: 'https://en.wikipedia.org/wiki/Zirakpur' },
    },
    {
      label: 'Railway station',
      value: 'GHG',
      note: 'Ghaggar, on the Ambala-Chandigarh line',
      source: {
        label: 'Northern Railway station list',
        url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
      },
    },
  ],

  intro: {
    title: (
      <>
        Moving home, shop or office <span className="hl">in Zirakpur</span>
      </>
    ),
    body: [
      <>
        For a long time Zirakpur was a group of villages along the Chandigarh-Ambala highway, with fewer than twenty
        thousand people before 2000. It began to grow as Chandigarh expanded, and the growth was fast: the Zirakpur
        Municipal Council area had 25,022 residents at the 2001 Census and 95,553 in 2011. GMADA’s revised master plan
        had to add Rampur and Dayalpura villages to the 38.29 sq km planning area, because growth had outpaced its
        2031 projection of 1,29,038.
      </>,
      <>
        The town lies at the foot of the Shivalik hills in the easternmost part of Punjab, about 12 km from Chandigarh,
        and three highways meet here: NH 5 to Panchkula, Kalka and Shimla, NH 7 (locally Patiala Road) to Banur,
        Rajpura and Patiala, and the Ambala-Chandigarh Expressway to Ambala and Delhi. The Himalayan Expressway to
        Parwanoo starts at Zirakpur too. The SAS Nagar district administration now lists Zirakpur as a tehsil of its
        own, and GMADA puts Chandigarh airport about 4 km from the town.
      </>,
      <>
        Our branch office is in Dhakoli, which is part of Zirakpur, and our head office in Manimajra is {fromOffice} km
        away by road. That keeps a surveyor close to any Zirakpur address for a free pre-move survey. We move flats in
        the housing societies, houses in the old village areas, shops, showrooms and godowns, and cars and bikes to
        other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Flats and houses on VIP Road, Patiala Road and in every colony from Lohgarh to Bhabat, packed room by room and unpacked on request.',
    '/office-shifting':
      'Offices, shops and showrooms, including stock from the Furniture Market in Sector 2 and the godowns near the Airport Zone.',
    '/warehouse-storage':
      'Short or long-term storage when possession of a new flat is delayed or a lease ends before the next one begins.',
    '/car-transportation':
      'Car carriers from Zirakpur onto the Ambala-Chandigarh Expressway, NH 7 or NH 5, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your goods or booked on their own.',
  },

  localities: {
    title: (
      <>
        Areas of <span className="hl">Zirakpur</span> we cover
      </>
    ),
    lead: 'Zirakpur grew out of a ring of villages, and many addresses still carry their names. We cover all of the town, including these areas.',
    items: [
      'VIP Road',
      'Patiala Road',
      'Dhakoli',
      'Baltana',
      'Lohgarh',
      'Bhabat',
      'Gurdev Nagar (Bhabat)',
      'Peer Muchalla',
      'Gazipur',
      'Kishanpura',
      'Bishanpura',
      'Himmatgarh',
      'Singhpura',
      'Nabha',
      'Dayalpura',
      'Chhat',
      'Jarnail Enclave',
      'Hem Vihar',
      'Mamta Enclave',
      'Guru Gobind Singh Nagar',
      'Shalimar Enclave',
      'Kamdhenu Homez',
      'Preet Colony',
      'Harmilap Nagar',
      'Saini Vihar',
    ],
    source: { label: 'GMADA Revised Master Plan Zirakpur and Wikipedia', url: 'https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf' },
  },
  pins: [
    { pin: '140603', offices: ['Zirakpur', 'Chhatt', 'Dayalpur Sodhian'] },
    { pin: '140604', offices: ['Baltana'] },
    { pin: '160104', offices: ['Dhakaoli (Dhakoli)'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Zirakpur</span>
      </>
    ),
    lead: 'Three highways meet in Zirakpur, and in May 2026 The Tribune called it the single most congested pinch-point in the Tricity. Most of our planning here is about timing and where the truck can stand.',
    items: [
      {
        icon: 'clock',
        title: 'Patiala Chowk peak hours',
        text: 'GMADA’s traffic counts at the signalised Patiala Chowk, taken from 9 to 10 am and 5 to 6 pm, recorded 124 to 224 buses and trucks an hour on each approach. We load and leave outside those hours where we can, so the truck does not sit in the queue at the chowk.',
      },
      {
        icon: 'flag',
        title: 'Accident black spots',
        text: 'SAS Nagar Police list Patiala Chowk, the fronts of Metro Mall and Cosmo Plaza, the Lohgarh turn and the Chhat light point among the black spots in Zirakpur police station’s area. We plan where the truck stops and turns so it does not wait at these points.',
      },
      {
        icon: 'shield',
        title: 'Waterlogged market road',
        text: 'In August 2025 the main market near Patiala Chowk was waterlogged, with at least a foot of water on both sides of the road. On monsoon moves we park on higher ground, carry goods in under plastic sheets and keep cartons off wet floors.',
      },
      {
        icon: 'pin',
        title: 'Older village pockets',
        text: 'GMADA found that roads planned for Singhpura, Lohgarh, Dafferpur, Kakrali, Morthikri and Bir Pir Machhalia could not be built because built-up areas had spread over them. In these areas we check at the survey where a truck can park, and send a smaller vehicle for the last stretch if needed.',
      },
      {
        icon: 'truck',
        title: 'Airport Road into Mohali',
        text: 'For moves from Zirakpur to Aerocity or the sectors along Airport Road (PR-7), heavy vehicles are barred between the Sector 66/82 junction and the Airport roundabout from 8 to 11 am and 5 to 8 pm, under an August 2025 order. We deliver to those addresses outside the restricted hours.',
      },
      {
        icon: 'office',
        title: 'Godowns, shops and showrooms',
        text: 'GMADA’s land-use survey recorded about 57.76 hectares of godowns near the Airport Zone and an industrial area of 30 to 35 units at Morthikri. For godown, shop and showroom moves, including the Furniture Market in Sector 2, we use closed container trucks and can work after trading hours.',
      },
    ],
  },

  extra: {
    id: 'zirakpur-junction',
    toc: 'The Zirakpur junction',
    eyebrow: 'Traffic and routes',
    title: (
      <>
        Moving through <span className="hl">the Zirakpur junction</span>
      </>
    ),
    body: [
      <>
        Every long-distance move from Zirakpur joins one of the highways that meet in the town. NH 5 leaves Chandigarh
        here for Panchkula and Kalka, NH 7 comes in from Patiala, Rajpura and Banur, and the four-lane
        Ambala-Chandigarh Expressway, open since December 2009, runs south towards Ambala. The 27.5 km Himalayan
        Expressway to Parwanoo, opened in 2012, starts here as well. GMADA’s planning report described the old highway
        intersection as major and congested, and proposed the PR-10 bypass road to take freight traffic away from it.
      </>,
      <>
        A 19.2 km Zirakpur bypass, from NH 7 (Zirakpur-Patiala) to NH 5 (Zirakpur-Parwanoo), was awarded in March 2026
        and is expected to open in early 2028. Until it does, traffic bound for Himachal shares the town’s roads with
        local traffic, so we time intercity departures for the quieter hours, before the morning peak or after the
        evening one.
      </>,
    ],
    points: [
      'Tell us if your building is on a highway or its service lane',
      'Ask for an early-morning or late-evening loading slot',
      'Moving to Shimla? The Himalayan Expressway starts in Zirakpur',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Zirakpur</span>
      </>
    ),
    lead: 'From Zirakpur, the Ambala-Chandigarh Expressway leads to Delhi, NH 7 to Patiala and NH 5 to Shimla. These are the road distances on the usual routes.',
    destinations: ['Shimla', 'Ludhiana', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Jammu', 'Mumbai', 'Bengaluru', 'Hyderabad'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Zirakpur</span>
      </>
    ),
    lead: 'We do not work from a price list. Two flats in the same society can hold very different loads, so we quote each move in writing. These are the things that change the price.',
    items: [
      {
        title: 'Size of the home',
        text: 'A studio or 1 BHK fits a tempo and a short day. A 3 BHK with a full kitchen and heavy furniture needs a full-size truck and a bigger crew.',
      },
      {
        title: 'Distance',
        text: `Moves within Zirakpur, or to Panchkula, Chandigarh and Mohali, are priced as local jobs. Zirakpur to Delhi is ${km.delhi} km by road, so an intercity quote adds fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Time of day',
        text: 'Loading outside the Patiala Chowk peaks saves time on the road. A delivery on Mohali’s Airport Road has to avoid the heavy-vehicle hours, which can fix the slot for us.',
      },
      {
        title: 'Lift and parking',
        text: 'A booked service lift and a parking spot near the tower make loading quick. A long carry from a distant gate, or stairs in an older house, take longer.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass, mirrors or valuables are quoted separately.',
      },
      {
        title: 'Commercial goods',
        text: 'Shop stock, display units and godown goods need extra packing and a closed container truck, and the quote follows the volume and the handling involved.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Zirakpur?',
      a: [
        'Charges depend on the volume of goods, the floor and lift access at both ends, how much packing you want, the distance and the date. A 1 BHK shift from VIP Road to Dhakoli costs a fraction of a 3 BHK move to Delhi.',
        `After a free survey, or a video call on WhatsApp, we send a written quotation with no hidden charges. Call ${SITE.phone.display} to book one.`,
      ],
    },
    {
      q: 'Do you cover VIP Road, Peer Muchalla and Lohgarh?',
      a: [
        'Yes. We work across Zirakpur, including VIP Road, Patiala Road, Peer Muchalla, Lohgarh, Bhabat, Gazipur, Kishanpura, Singhpura, Nabha, Dayalpura and Chhat, and colonies such as Jarnail Enclave, Hem Vihar and Shalimar Enclave. Dhakoli and Baltana are covered too, and each has its own page with local details.',
      ],
    },
    {
      q: 'What time of day is easiest for a move in Zirakpur?',
      a: [
        'Away from the peaks. GMADA’s counts at Patiala Chowk, taken from 9 to 10 am and 5 to 6 pm, recorded up to 224 buses and trucks an hour on a single approach. We try to load early in the morning or after the evening rush, and agree the slot with you and your society.',
      ],
    },
    {
      q: 'Do you have an office in Zirakpur?',
      a: [
        `Yes. Our branch office is at SCO No. 6, Sushma Square Road, Dhakoli, Zirakpur 160104, and our head office is in Manimajra, Chandigarh, about ${fromOffice} km away by road. Call ${SITE.phone.display} to book a survey or visit the branch, or send a list of your goods on WhatsApp for a quote.`,
      ],
    },
    {
      q: 'Can you move my household from Zirakpur to Delhi or Noida?',
      a: [
        `Yes. Zirakpur to Delhi is about ${km.delhi} km by road and Zirakpur to Noida about ${km.noida} km, starting on the Ambala-Chandigarh Expressway. We also move families to Ludhiana, Jaipur, Mumbai, Bengaluru and other cities, with protective packing and optional transit insurance.`,
      ],
    },
    {
      q: 'Can a moving truck go from Zirakpur to Mohali’s Airport Road at any time?',
      a: [
        'No. Under an August 2025 order, heavy vehicles are barred on Airport Road (PR-7), between the Sector 66/82 junction and the Airport roundabout, from 8 to 11 am and from 5 to 8 pm. For moves from Zirakpur to Aerocity or the sectors along this road, we deliver outside those hours.',
      ],
    },
    {
      q: 'Do you shift shops, showrooms and godowns in Zirakpur?',
      a: [
        'Yes. We move shop stock, display units and godown goods, including from the Furniture Market in Sector 2 and the godown area near the Airport Zone. Commercial goods travel in closed container trucks, and we can work after trading hours to keep the shop’s downtime short.',
      ],
    },
    {
      q: 'Does rain affect moving in Zirakpur?',
      a: [
        'Heavy rain can. In August 2025 the main market near Patiala Chowk had at least a foot of water on both sides of the road. On monsoon moves we cover cartons and furniture with plastic sheets, park as close to the door as the water allows and, if needed, shift the loading to a drier part of the day.',
      ],
    },
    {
      q: 'Can you transport my car or bike from Zirakpur?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. Book them with your house shifting or on their own. From Zirakpur the carrier joins the Ambala-Chandigarh Expressway, NH 7 or NH 5, depending on where the vehicle is going.',
      ],
    },
  ],

  reviews: ['Sandeep Kumar', 'Priya Malhotra'],
  guides: [
    {
      href: '/blog/mohali-aerocity-and-zirakpur-high-rise-lift-booking-and-rwa-rules',
      label: 'Mohali Aerocity & Zirakpur high-rise moves: lift booking and RWA rules',
    },
    { href: '/blog/moving-from-chandigarh-to-bangalore-pune-or-delhi-ncr', label: 'Moving from Chandigarh to Bengaluru, Pune or Delhi NCR' },
    { href: '/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh', label: 'How to get an accurate moving quote' },
    { href: '/blog/factors-affecting-packers-and-movers-charges', label: 'What affects packers and movers charges' },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
  ],
  sources: [
    { label: 'GMADA: Revised Master Plan Zirakpur (report)', url: 'https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf' },
    { label: 'Census 2001 and 2011 urban population, Punjab (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/' },
    { label: 'SAS Nagar district administration', url: 'https://sasnagar.nic.in/' },
    { label: 'Wikipedia: Zirakpur', url: 'https://en.wikipedia.org/wiki/Zirakpur' },
    { label: 'Wikipedia: Himalayan Expressway', url: 'https://en.wikipedia.org/wiki/Himalayan_Expressway' },
    { label: 'Wikipedia: National Highway 5 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: National Highway 7 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
    { label: 'Wikipedia: Ambala-Chandigarh Expressway', url: 'https://en.wikipedia.org/wiki/Ambala%E2%80%93Chandigarh_Expressway' },
    {
      label: 'Northern Railway station list',
      url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
    },
    { label: 'SAS Nagar Police: accident-prone areas', url: 'https://sasnagar.punjabpolice.gov.in/acc_pron_area.php' },
    {
      label: 'The Tribune: Centre clears defence land hurdle for Zirakpur-Panchkula bypass (May 2026)',
      url: 'https://www.tribuneindia.com/news/chandigarh/centre-clears-defence-land-hurdle-for-rs-1983-crore-zirakpur-panchkula-bypass/',
    },
    {
      label: 'The Tribune: heavy vehicle entry restricted on Airport Road during peak hours',
      url: 'https://www.tribuneindia.com/news/chandigarh/heavy-vehicle-entry-restricted-on-airport-road-during-peak-hours',
    },
    {
      label: 'The Tribune: broken and waterlogged roads in Kharar and Zirakpur (August 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/broken-waterlogged-kharar-landran-road-leaves-commuters-frustrated',
    },
  ],
  updated: '2026-10-20',
};
