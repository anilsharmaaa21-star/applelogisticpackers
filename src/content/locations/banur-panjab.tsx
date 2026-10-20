import photo from '@/assets/images/locations/banur-panjab.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/banur-panjab'];
const km = (n: number) => Math.round(n);
const fromOffice = km(geo.kmFromHeadOffice);
const toDhakoli = km(geo.kmToLocation['/dhakoli-zirakpur']);
const toRajpura = km(geo.kmToLocation['/rajpura-panjab']);
const toZirakpur = km(geo.kmToLocation['/zirakpur']);
const toDelhi = km(geo.kmTo.Delhi);

export const banur: LocationContent = {
  path: '/banur-panjab',
  name: 'Banur',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Punjab',
  placeType: 'City',

  title: 'Packers and Movers in Banur, Punjab',
  description:
    'Packers and movers in Banur for house, office, car and bike shifting along NH 7 and NH 205A, from Jansla to Tepla. Book a free survey and written quote.',
  primaryKeyword: 'packers and movers in banur',
  keywords: [
    'packers and movers banur',
    'movers and packers banur',
    'banur packers and movers charges',
    'house shifting banur',
    'home shifting services in banur',
    'shifting services banur',
    'office shifting banur',
    'car transport banur',
    'bike transport banur',
    'packers and movers charge',
    'packers and movers estimated cost',
  ],

  h1: (
    <>
      Packers and Movers in <span>Banur</span>
    </>
  ),
  kicker: `SAS Nagar (Mohali), Punjab · ${fromOffice} km from our Manimajra office`,
  lead: `House shifting, office and workshop moves, storage, and car and bike transport in Banur town and the villages around it, from Jansla to Tepla. Our Dhakoli branch is about ${toDhakoli} km away, so a survey is easy to arrange.`,
  highlights: [
    'Free survey in Banur and nearby villages',
    'Written quote with no hidden charges',
    'Routes planned around NH 44 diversions',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'The Banur-Kharar highway at Landran, with cars, a loaded pickup and roadside shops under a cloudy sky',
    caption: 'Banur-Kharar highway at Landran',
    author: 'Biswarup Ganguly',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Banur_Kharar_Highway_-_Landran_-_Mohali_2016-08-05_7093.JPG',
    position: '50% 55%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '18,775',
      note: 'Banur town, municipal council area, in 3,639 households',
      source: { label: 'Wikipedia: Banur (Census of India)', url: 'https://en.wikipedia.org/wiki/Banur' },
    },
    {
      label: 'District',
      value: 'SAS Nagar',
      note: 'Banur’s 32 sub-tehsil villages moved here from Patiala district in 2010',
      source: { label: 'The Tribune, December 2011', url: 'https://www.tribuneindia.com/2011/20111213/cth2.htm' },
    },
    {
      label: 'Highways',
      value: 'NH 7 and NH 205A',
      note: 'Zirakpur-Patiala highway and the 40 km Kharar-Banur-Tepla road',
      source: { label: 'Wikipedia: NH 205A', url: 'https://en.wikipedia.org/wiki/National_Highway_205A_(India)' },
    },
    {
      label: 'Nearest station',
      value: 'Rajpura Jn (RPJ)',
      note: 'Banur itself has no railway station',
      source: { label: 'Wikipedia: Banur', url: 'https://en.wikipedia.org/wiki/Banur' },
    },
  ],

  intro: {
    title: (
      <>
        House and office shifting <span className="hl">in Banur</span>
      </>
    ),
    body: [
      <>
        Banur is a town in SAS Nagar (Mohali) district, on the highway between Zirakpur and Rajpura. If you are
        looking for packers and movers in Banur, its two national highways shape most of the route planning. NH 7, the
        Zirakpur-Rajpura-Patiala road, runs through the town. NH 205A, a 40 km road from Kharar, meets NH 7 near
        Banur and ends at Tepla on NH 44, the main Delhi-Ambala-Ludhiana highway.
      </>,
      <>
        The town had 18,775 residents in 3,639 households at the 2011 Census. The 32 villages of the Banur
        sub-tehsil, which opened on 12 December 2011, had belonged to the Rajpura subdivision of Patiala district
        until they moved to Mohali district the year before. The Banur local planning area, approved in 2010, covers
        31 villages. It keeps an educational zone along the Chandigarh-Patiala highway, where Chitkara University has
        its 70-acre main campus at Jansla, and an industrial zone around the Kharar-Tepla-Banur road.
      </>,
      <>
        So a move here can be a family house in the town, a student or teacher near the Jansla campus, or a workshop
        off NH 205A. Our head office in Manimajra is {fromOffice} km away by road and our Dhakoli branch about{' '}
        {toDhakoli} km, so we can come for a free pre-move survey at a time that suits you. We pack and move homes,
        shift offices, shops and small units, store goods between homes, and carry cars and bikes to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for houses in Banur town and homes in nearby villages such as Jansla and Chhat, with loading, transport and help unpacking.',
    '/office-shifting':
      'Offices, shops, institutes and small units along NH 7 and the Kharar-Tepla road, with stock and equipment carried in closed container trucks.',
    '/warehouse-storage':
      'Short or long-term storage when your new home in Banur, Mohali or Zirakpur is not ready on the day you move out.',
    '/car-transportation':
      'Car carrier pickup from your Banur address to any city in India, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Banur town and the <span className="hl">villages around it</span>
      </>
    ),
    lead: 'We cover the town, the villages and junctions along NH 7 and NH 205A, and moves between Banur and the towns nearby. Banur’s own PIN code is 140601.',
    items: [
      'Banur town',
      'Jansla (Chitkara University)',
      'Chhat (Chhatbir Zoo)',
      'Karala',
      'Nagal Charbar',
      'Landran',
      'Tepla',
      'Shambhu',
      'Rajpura',
      'Zirakpur',
      'Dera Bassi',
      'Mohali',
      'Kharar',
      'Panchkula',
      'Ambala',
      'Patiala',
    ],
    source: { label: 'Wikipedia: Banur and nearby places', url: 'https://en.wikipedia.org/wiki/Banur' },
  },
  pins: [
    { pin: '140601', offices: ['Banur', 'Jhansla (Jansla village)', 'Karala', 'Nagal Charbar', 'Ramgarh'] },
    { pin: '140603', offices: ['Chhatt (Chhat village)', 'Dayalpur Sodhian'] },
    { pin: '140417', offices: ['Tepla', 'Shambhu', 'Shambu Kalan'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Banur</span>
      </>
    ),
    lead: 'Banur is a highway town, so traffic, diversions and the type of site matter more here than city rules. We plan for these during the survey.',
    items: [
      {
        icon: 'route',
        title: 'Diverted highway traffic',
        text: 'When the Shambhu border on NH 44 was closed in February 2024, Punjab Police sent Delhi-bound traffic through Banur, on the Rajpura-Banur-Airport Road-Dera Bassi-Ambala route and the Rajpura-Banur-Zirakpur-Panchkula route. During any NH 44 closure, we expect this extra traffic and time the truck around it.',
      },
      {
        icon: 'truck',
        title: 'Choosing the highway',
        text: 'NH 205A links Banur north to Kharar and south-east to NH 44 at Tepla, while NH 7 runs to Zirakpur and Patiala. For moves towards Ambala and Delhi, we choose between the Tepla and Zirakpur roads on the day, depending on traffic and any diversions.',
      },
      {
        icon: 'office',
        title: 'Industrial zone on NH 205A',
        text: 'The Banur master plan marks the area around the Kharar-Tepla-Banur road as industrial, with farmland kept as a buffer between it and the educational zone. Workshop and factory moves here can include machinery and stock, so we visit first to check loading access, gate timings and the right truck.',
      },
      {
        icon: 'team',
        title: 'Campus moves at Jansla',
        text: 'Chitkara University’s main campus is at Jansla village on the Chandigarh-Patiala highway. For a student room or a small staff flat, we send a smaller vehicle and a smaller crew, and short-term storage can hold your things over a break between terms.',
      },
      {
        icon: 'pin',
        title: 'No railway station',
        text: `Banur has no railway station; the nearest is Rajpura Junction, about ${toRajpura} km away by road. Goods sent by rail would still need a truck at each end, so for household moves we load at your door and drive straight to the new address.`,
      },
      {
        icon: 'cal',
        title: 'Mela at Gugga Mari',
        text: 'Gugga Mari, one of Banur’s landmarks, hosts a three-day mela in the month of Shraavana. If your moving date falls in that month, tell us during the survey, and we will check the mela dates and plan the truck’s route and timing around them.',
      },
    ],
  },

  extra: {
    id: 'short-moves',
    toc: 'Short moves from Banur',
    eyebrow: 'Local moves',
    title: (
      <>
        Short moves between <span className="hl">Banur and nearby towns</span>
      </>
    ),
    body: [
      <>
        Banur sits between the Tricity and Patiala, so many moves from here are short. By road, Rajpura is{' '}
        {toRajpura} km away, Zirakpur {toZirakpur} km, Dera Bassi {km(geo.kmToLocation['/dera-bassi'])} km, Mohali{' '}
        {km(geo.kmToLocation['/mohali'])} km, Kharar {km(geo.kmToLocation['/kharar-chandigarh'])} km and Panchkula{' '}
        {km(geo.kmToLocation['/panchkula'])} km. Ambala is {km(geo.kmToLocation['/ambala'])} km and Patiala{' '}
        {km(geo.kmToLocation['/patiala'])} km.
      </>,
      <>
        On these routes the drive is the short part of the day. Most of the time goes into packing, carrying and
        loading, and that is where furniture gets scratched and glass breaks, so a {toZirakpur} km move to Zirakpur
        gets the same packing as a move to Delhi. The road you take matters more than the distance: NH 205A for
        Landran and Kharar, NH 7 for Zirakpur, Rajpura and Patiala.
      </>,
      <>
        Short moves like these are usually finished in a day, and for a small home within Banur town a tempo is often
        enough. To see what changes the price, read our guide to{' '}
        <AppLink href="/blog/factors-affecting-packers-and-movers-charges">what affects packers and movers charges</AppLink>.
      </>,
    ],
    points: [
      'Share both addresses and floor numbers when you ask for a quote',
      'Ask the new landlord or society about move timings',
      'Keep jewellery, cash and documents with you on the day',
    ],
  },

  routes: {
    title: (
      <>
        Intercity moves <span className="hl">from Banur</span>
      </>
    ),
    lead: 'NH 205A joins NH 44 at Tepla and NH 7 runs to Zirakpur, so trucks from Banur reach NH 44 towards Delhi and Ludhiana, and the road to the hills, directly. These are the road distances on the usual routes.',
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Manali', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: 'Distances are by road on the usual route. When NH 44 is closed at the Shambhu border, traffic is diverted through Banur and Zirakpur, so we confirm the route and the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Banur</span>
      </>
    ),
    lead: 'We do not publish a price list, because a two-room house in Banur town and a workshop on NH 205A need very different crews and trucks. These are the things that change the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A student room or a 1 BHK fits in a tempo. A family house with a full kitchen, beds and almirahs needs a larger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Short trips to Zirakpur, Rajpura or Mohali cost less than intercity moves such as Banur to Delhi, about ${toDelhi} km by road, which also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Access at both ends',
        text: 'Stairs, the walk from the truck to the door and whether a large truck can reach the gate all change how long loading takes.',
      },
      {
        title: 'Machinery and stock',
        text: 'Workshop and factory moves are priced on the size and weight of the machines, how they must be packed and whether a closed container truck is needed.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass, mirrors or valuables are quoted separately.',
      },
      {
        title: 'Date and route',
        text: 'Weekends, month-ends and the festive and wedding seasons are busier. Highway diversions, such as those during NH 44 closures, can also add time on the road.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Banur?',
      a: [
        'The price depends on how much you are moving, the floors and access at both ends, how much packing you need, the distance and the date. A short move from Banur to Zirakpur or Rajpura costs far less than a family move to Delhi or Bengaluru.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or a short video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Which areas in and around Banur do you cover?',
      a: [
        'We cover Banur town and the villages and junctions around it, including Jansla near Chitkara University, Chhat near Chhatbir Zoo, Karala, Nagal Charbar, Landran and Tepla. We also move households between Banur and Zirakpur, Rajpura, Mohali, Kharar, Dera Bassi and Patiala.',
      ],
    },
    {
      q: 'Does highway traffic through Banur affect moving day?',
      a: [
        'It can. When the Shambhu border on NH 44 was closed in February 2024, police diverted Delhi-bound traffic through Banur towards Dera Bassi, Ambala, Zirakpur and Panchkula. We check for closures and diversions before the move and plan the truck’s route and loading time around them.',
      ],
    },
    {
      q: 'Do you move households from Banur to Delhi and other cities?',
      a: [
        `Yes. Banur to Delhi is about ${toDelhi} km by road, Ludhiana ${km(geo.kmTo.Ludhiana)} km, Shimla ${km(geo.kmTo.Shimla)} km and Jaipur ${km(geo.kmTo.Jaipur)} km, and we also move families to Mumbai, Pune, Bengaluru and other cities. Long-distance moves get extra protective packing, an agreed delivery date, updates on the way and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Banur?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. You can book either with your house shifting or on its own, and we collect the vehicle from your Banur address.',
      ],
    },
    {
      q: 'Do you have an office in Banur?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Banur by road, and our nearest branch is in Dhakoli, Zirakpur, about ${toDhakoli} km away. Our crews cover Banur and the villages around it from these offices, and we can also quote from a WhatsApp video of your goods.`,
      ],
    },
    {
      q: 'Can you shift a factory or workshop near Banur?',
      a: [
        'Yes. The Banur master plan sets aside an industrial zone around the Kharar-Tepla-Banur road (NH 205A). For a factory or workshop, we survey the site first and then plan the packing of machinery, tools and stock, the loading access and the truck. Commercial goods travel in closed container trucks.',
      ],
    },
    {
      q: 'Do you help students and staff moving near Chitkara University?',
      a: [
        'Yes. Chitkara University’s main campus is at Jansla, on the Chandigarh-Patiala highway near Banur. For a hostel room or a small flat, we send a smaller vehicle and quote on the volume of goods. If you are away between terms, short-term storage can hold your things until you return.',
      ],
    },
    {
      q: 'Is there a railway station in Banur for sending goods?',
      a: [
        `No. Banur has no railway station, and the nearest is Rajpura Junction, about ${toRajpura} km away by road. Household moves from Banur go door to door by truck, which saves an extra round of loading and unloading at a station.`,
      ],
    },
  ],

  reviews: ['Sandeep Kumar', 'Vikas Mehta', 'Amit Singh'],
  guides: [
    { href: '/blog/factors-affecting-packers-and-movers-charges', label: 'What affects packers and movers charges' },
    {
      href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs',
      label: 'How to declutter before a move and cut the cost',
    },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport a car or bike to another city' },
  ],
  sources: [
    { label: 'Wikipedia: Banur (population, location, landmarks)', url: 'https://en.wikipedia.org/wiki/Banur' },
    {
      label: 'SAS Nagar district population, Census 2011 (citypopulation.de)',
      url: 'https://www.citypopulation.de/en/india/punjab/admin/052__sahibzada_ajit_singh_naga/',
    },
    { label: 'Wikipedia: National Highway 7', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
    { label: 'Wikipedia: National Highway 205A', url: 'https://en.wikipedia.org/wiki/National_Highway_205A_(India)' },
    { label: 'The Tribune: Banur sub-tehsil opens (December 2011)', url: 'https://www.tribuneindia.com/2011/20111213/cth2.htm' },
    { label: 'The Tribune: Banur local planning area approved (February 2010)', url: 'https://www.tribuneindia.com/2010/20100205/cth1.htm' },
    { label: 'Wikipedia: Chitkara University, Punjab', url: 'https://en.wikipedia.org/wiki/Chitkara_University,_Punjab' },
    { label: 'Wikipedia: Chhatbir Zoo', url: 'https://en.wikipedia.org/wiki/Chhatbir_Zoo' },
    {
      label: 'The Tribune: widening of the Mohali-Landran road',
      url: 'https://www.tribuneindia.com/news/chandigarh/work-on-widening-of-mohali-landran-road-begins-36135/amp',
    },
    {
      label: 'The Tribune: police divert traffic during the Shambhu border closure',
      url: 'https://www.tribuneindia.com/news/punjab/police-divert-traffic-to-avoid-inconvenience-to-commuters-589483',
    },
  ],
  updated: '2026-10-20',
};
