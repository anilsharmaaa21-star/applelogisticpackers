import photo from '@/assets/images/locations/rampur-bushahr-himachal.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/rampur-bushahr-himachal'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDelhi = Math.round(geo.kmTo.Delhi);
const toLudhiana = Math.round(geo.kmTo.Ludhiana);

export const rampurBushahr: LocationContent = {
  path: '/rampur-bushahr-himachal',
  name: 'Rampur Bushahr',
  district: 'Shimla',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'City',

  title: 'Packers and Movers in Rampur Bushahr',
  description:
    'Packers and movers in Rampur Bushahr with a branch office in town: house, office, car and bike shifting to Shimla, Chandigarh and Kinnaur. Get a free quote.',
  primaryKeyword: 'packers and movers in rampur bushahr',
  keywords: [
    'packers and movers rampur bushahr',
    'movers and packers rampur bushahr',
    'house shifting rampur bushahr',
    'home shifting services in rampur bushahr',
    'shifting services rampur bushahr',
    'office shifting rampur bushahr',
    'car transport rampur bushahr',
    'bike transport rampur bushahr',
    'rampur bushahr packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Rampur Bushahr</span>
    </>
  ),
  kicker: 'Shimla district, Himachal Pradesh · our branch office is here',
  lead: 'House shifting, office moves, storage, and car and bike transport from our branch office in Rampur Bushahr, for the town, Jhakhri, Sarahan and the road into Kinnaur. One written quote, packing for hill roads, and a route planned around snow and landslides on NH 5.',
  highlights: [
    'Our branch office is in Rampur Bushahr',
    'Free survey in town and nearby villages',
    'Written quote with no hidden charges',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Houses of Rampur Bushahr built up a green hillside above the Sutlej river, with high mountains behind',
    caption: 'Rampur Bushahr and the Sutlej',
    author: 'Harpreetsinghmohali',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rampur_Bushahr_City_Satluj_River.jpg',
    position: '50% 60%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '5,655',
      note: 'Rampur Municipal Council; Rampur tehsil had 77,542',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://citypopulation.de/en/india/himachalpradesh/0211__shimla' },
    },
    {
      label: 'Elevation',
      value: '1,021 m',
      note: 'Rampur town',
      source: { label: 'Wikipedia: Rampur, Himachal Pradesh', url: 'https://en.wikipedia.org/wiki/Rampur,_Himachal_Pradesh' },
    },
    {
      label: 'Highway',
      value: 'NH 5',
      note: 'The Hindustan-Tibet Road, from Shimla through Rampur and on into Kinnaur',
      source: { label: 'Wikipedia: National Highway 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    },
    {
      label: 'PIN code',
      value: '172001',
      note: 'Rampur Bushahr head post office',
      source: { label: 'Wikipedia: Rampur, Himachal Pradesh', url: 'https://en.wikipedia.org/wiki/Rampur,_Himachal_Pradesh' },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or office <span className="hl">in Rampur Bushahr</span>
      </>
    ),
    body: [
      <>
        Rampur Bushahr is where we have our branch office in Himachal Pradesh, at Shop No. 11, Rampur Bushahr 172001.
        The town was the last capital of the Bushahr princely state, whose territory is now split between Kinnaur and
        Shimla districts, and the Padam Palace is still the residence of the Raja of Bushahr. Today Rampur is a
        subdivision and development block of Shimla district, on NH 5 between Shimla and Kinnaur. For packers and
        movers in Rampur Bushahr, that highway decides how almost every move is planned.
      </>,
      <>
        Rampur Municipal Council had 5,655 residents at the 2011 Census, and Rampur tehsil 77,542. Two large hydro
        stations are close by: SJVN’s 1,500 MW Nathpa Jhakri station at Jhakhri, a census town of 4,655 people, with
        its dam upstream at Nathpa, and its 412 MW Rampur station, commissioned in stages up to December 2014, with the
        powerhouse at Bayal. The Mahatma Gandhi Medical Services Complex at Khaneri takes patients from Kinnaur,
        Lahaul-Spiti, parts of Kullu and upper Shimla district, and every November the Lavi fair brings shepherds from
        Kinnaur to sell woollens, dry fruits and herbs.
      </>,
      <>
        Because the branch is here, you can visit the office, or call or WhatsApp, to book a free survey in Rampur and
        the villages around it. From Rampur we move households and offices up NH 5 into Kinnaur and down to Shimla,
        Chandigarh and the plains, and store goods when a move has to wait. Our head office in Manimajra, Chandigarh, is{' '}
        {fromOffice} km away by road. Every move gets a written quote with no hidden charges.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for houses in Rampur town, Datt Nagar, Khaneri and the villages along NH 5, with unpacking at the new home.',
    '/office-shifting':
      'Government, clinic and project offices moved with files and computers labelled by room, after hours where possible.',
    '/warehouse-storage':
      'Short or long-term storage when snow at Narkanda or a landslide on NH 5 holds up the move, or the new home is not ready.',
    '/car-transportation':
      'Car carrier pickup from Rampur to Shimla, Chandigarh, Delhi and other cities, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Rampur town and <span className="hl">the villages around it</span>
      </>
    ),
    lead: (
      <>
        We cover Rampur town and the villages of Rampur tehsil, Jhakhri and Jeori on NH 5, and the Sarahan and Taklech
        areas. For moves further up the highway, see our <AppLink href="/kinnaur">Kinnaur</AppLink> page.
      </>
    ),
    items: [
      'Datt Nagar',
      'Khaneri',
      'Tyawal',
      'Shingla',
      'Ladsa',
      'Gaura',
      'Kinnu',
      'Bahli',
      'Badhal',
      'Racholi',
      'Kumsu',
      'Ranwin',
      'Gopalpur',
      'Nirth',
      'Jhakhri (Jhakri)',
      'Jeori',
      'Sarahan',
      'Taklech (Tacklech)',
      'Lalsa',
    ],
    source: {
      label: 'Census 2011 village list for Rampur tehsil',
      url: 'https://www.census2011.co.in/data/subdistrict/177-rampur-shimla-himachal-pradesh.html',
    },
  },
  pins: [
    {
      pin: '172001',
      offices: [
        'Rampur Bushahr',
        'Padam Nagar (Shimla)',
        'Duttnagar (Datt Nagar)',
        'Khaneri',
        'Nirth',
        'Shingla',
        'Dansa',
        'Barach',
        'Khamadi',
        'Kungal Balti',
        'Lailon',
        'Naula',
        'Sholi',
        'Surad',
        'Thaili Chakti',
      ],
    },
    { pin: '172102', offices: ['Sarahan BSR (Sarahan)', 'Kinnu', 'Dofda', 'Majauli', 'Mashnoo', 'Shahdhar'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Rampur Bushahr</span>
      </>
    ),
    lead: 'Snow at Narkanda on the Shimla side and landslides on the Kinnaur side can both stop NH 5. We check the road before every long move.',
    items: [
      {
        icon: 'clock',
        title: 'Snow at Narkanda',
        text: 'In winter, snow closes NH 5 at Narkanda on the way to Shimla. On 20 February 2025 traffic was diverted from Sainj to Shimla via Luhri. For winter moves to Shimla and the plains, we check the Narkanda stretch the day before and take the diversion if we must.',
      },
      {
        icon: 'flag',
        title: 'Landslides near Jeori',
        text: 'Rain-triggered landslides block NH 5 near Jeori in Rampur subdivision. On 6 September 2021 a slide about 3 km past Jeori stranded vehicles on both sides while JCB machines cleared it. For moves along this stretch in the rains, we keep a spare day in the plan.',
      },
      {
        icon: 'route',
        title: 'One road into Kinnaur',
        text: 'Beyond Rampur, NH 5 has no alternate route into Kinnaur, and a subsidence at Nigulsari in 2023 closed it for about 10 days. For moves to Reckong Peo, Sangla or the project colonies, we confirm the road before loading and can hold goods in storage if it shuts.',
      },
      {
        icon: 'truck',
        title: 'Apple season traffic',
        text: 'Apple-laden trucks crowd NH 5 in the harvest season, and in October 2024 a slide at Negulsari left apple trucks and tourist vehicles stranded on both sides. During the harvest we start loading early and allow more time on the road.',
      },
      {
        icon: 'cal',
        title: 'The Lavi fair',
        text: 'The four-day Lavi fair in mid-November sets up a makeshift market in Rampur town; in 2023 it opened on 11 November. If your move falls during the fair, we plan where the truck stops and when it loads around the market.',
      },
      {
        icon: 'office',
        title: 'Government and project offices',
        text: 'Rampur is a subdivision with an SDM office, Khaneri has the medical services complex, and SJVN runs Nathpa Jhakri from Jhakhri. For office moves here, we visit first to agree the loading time and where the truck can stand.',
      },
    ],
  },

  extra: {
    id: 'rampur-office',
    toc: 'Our Rampur office',
    eyebrow: 'Branch office',
    title: (
      <>
        Our branch office in <span className="hl">Rampur Bushahr</span>
      </>
    ),
    body: [
      <>
        Apple Logistics has three offices: the head office in Manimajra, Chandigarh, a branch in Dhakoli, Zirakpur,
        and this branch at Shop No. 11, Rampur Bushahr 172001. Rampur is the only one of them in Himachal Pradesh, and
        it is on NH 5, the road that links Shimla with Kinnaur.
      </>,
      <>
        You can come to the office to talk through a move, or call or WhatsApp us on {SITE.phone.display}, the same
        number as our other offices, and we arrange a free survey at your home or office in Rampur or the villages
        nearby. For homes further up NH 5 in Kinnaur, we can also quote from a list, photos or a video. The written
        quote, the packing materials and the insurance options are the same as for any move we handle from
        Chandigarh. Before the survey, list the rooms and the large items, note the floor and how close a vehicle can
        get, and have your moving dates ready.
      </>,
    ],
    points: [
      'Shop No. 11, Rampur Bushahr, Himachal Pradesh 172001',
      `Call or WhatsApp ${SITE.phone.display}`,
      'Free survey in Rampur and nearby villages',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Rampur Bushahr</span>
      </>
    ),
    lead: 'NH 5 runs from Rampur to Shimla through Kumarsain, Narkanda and Theog, and on to Chandigarh and the plains. These are the road distances on the usual routes.',
    destinations: ['Shimla', 'Dehradun', 'Ludhiana', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: 'Distances are by road on the usual route. In winter, snow at Narkanda can send traffic on the diversion via Luhri. Time on the road depends on weather, landslides and traffic, so we confirm the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Rampur Bushahr</span>
      </>
    ),
    lead: 'We quote every Rampur move in writing after a free survey, which you can book through our branch here. These are the things that change the price.',
    items: [
      {
        title: 'Direction of the move',
        text: 'A move down to Shimla and the plains crosses the Narkanda stretch; a move up into Kinnaur depends on the one road beyond Rampur. Each has its own risks, and the quote allows for them.',
      },
      {
        title: 'Size of the home',
        text: 'A rented room or a few items is a small load. A family house with heavy furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Local moves around Rampur are priced as short jobs. Our Manimajra office is ${fromOffice} km away and Delhi ${toDelhi} km by road, and long hauls cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Season',
        text: 'Winter snow at Narkanda and monsoon landslides near Jeori can push a date back. A flexible date in those months avoids a rushed move.',
      },
      {
        title: 'Dates in town',
        text: 'The Lavi fair in mid-November and the apple harvest both add traffic. Loading around them can mean an early start or a different day.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile items. For hill roads we recommend it for furniture and appliances; wooden crates for glass or valuables are quoted separately.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Rampur Bushahr?',
      a: [
        'The price depends on the volume of goods, the floors and access at both ends, how much packing you need, the distance and the season, since snow and landslides on NH 5 can change the plan.',
        `Book a free survey through our Rampur Bushahr branch or call ${SITE.phone.display}, and we send a written quotation with no hidden charges.`,
      ],
    },
    {
      q: 'Do you have an office in Rampur Bushahr?',
      a: [
        'Yes. Our branch office is at Shop No. 11, Rampur Bushahr 172001. It is our only office in Himachal Pradesh; the head office is in Manimajra, Chandigarh, and the other branch is in Dhakoli, Zirakpur. You can visit, call or WhatsApp to book a free survey.',
      ],
    },
    {
      q: 'Which areas around Rampur do you cover?',
      a: [
        'Rampur town and the villages of the tehsil, including Datt Nagar, Khaneri, Nirth, Gopalpur, Shingla, Kinnu, Bahli and Racholi, the census town of Jhakhri, Jeori, and the Sarahan and Taklech areas. We also move households up NH 5 into Kinnaur.',
      ],
    },
    {
      q: 'What if snow closes the road at Narkanda?',
      a: [
        'Snow closes NH 5 at Narkanda in winter, and on 20 February 2025 traffic was diverted from Sainj to Shimla via Luhri. We check the road the day before a winter move, take the diversion when it is open, or keep the goods in storage until the road clears.',
      ],
    },
    {
      q: 'Do you move households from Rampur Bushahr to Chandigarh and Delhi?',
      a: [
        `Yes. By road, Rampur Bushahr is about ${fromOffice} km from our Manimajra office in Chandigarh, ${toLudhiana} km from Ludhiana and ${toDelhi} km from Delhi. We also move families to Jaipur, Mumbai, Bengaluru and other cities, with extra protective packing and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you shift goods from Rampur up to Kinnaur?',
      a: [
        'Yes. NH 5 continues from Rampur into Kinnaur, to Reckong Peo, the Sangla valley and the project colonies at Karcham and Wangtoo. It is the only road in, so we confirm it is open before loading and plan a spare day for the trip.',
      ],
    },
    {
      q: 'Can you transport my car or bike from Rampur Bushahr?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. A carrier also saves you the drive over Narkanda in winter. Book them with your house shifting or on their own.',
      ],
    },
    {
      q: 'When is the Lavi fair, and does it affect moving?',
      a: [
        'The Lavi fair is held on the 25th of Kartika, in November, and runs for four days; in 2023 it opened on 11 November. Shepherds from Kinnaur sell woollens, dry fruits and herbs at a makeshift market in town, so during the fair we avoid loading in the market area where we can.',
      ],
    },
    {
      q: 'Do you shift government and project offices in Rampur?',
      a: [
        'Yes. Rampur is a subdivision with an SDM office, and SJVN’s Nathpa Jhakri station is at Jhakhri. We move government and project offices with files and computers labelled by room, after hours where possible, and plan around any gate or security rules.',
      ],
    },
  ],

  reviews: ['Sandeep Kumar', 'Manoj Thakur'],
  guides: [
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Challenges of a hill move: our Shimla guide',
    },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport your car or bike to another city' },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
    { href: '/blog/how-to-choose-packers-and-movers-in-india', label: 'How to choose packers and movers in India' },
  ],
  officeIndex: 2,
  sources: [
    { label: 'Census 2011 town and district population, Shimla (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/0211__shimla' },
    { label: 'Rampur tehsil, Census 2011 (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/admin/shimla/00177__rampur/' },
    { label: 'Census 2011 village list for Rampur tehsil', url: 'https://www.census2011.co.in/data/subdistrict/177-rampur-shimla-himachal-pradesh.html' },
    { label: 'Shimla district administration: subdivisions and blocks', url: 'https://hpshimla.nic.in/subdivision-blocks/' },
    { label: 'Shimla district administration: tehsils', url: 'https://hpshimla.nic.in/tehsil/' },
    { label: 'Shimla district administration: fairs and festivals', url: 'https://hpshimla.nic.in/fair-festivals/' },
    { label: 'Shimla district administration: how to reach', url: 'https://hpshimla.nic.in/how-to-reach/' },
    { label: 'Wikipedia: Rampur, Himachal Pradesh', url: 'https://en.wikipedia.org/wiki/Rampur,_Himachal_Pradesh' },
    { label: 'Wikipedia: Bushahr princely state', url: 'https://en.wikipedia.org/wiki/Bushahr_(princely_state)' },
    { label: 'Wikipedia: National Highway 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'SJVN: Nathpa Jhakri Hydro Power Station', url: 'https://sjvn.nic.in/en/nathpa-jhakri-hydro-power-station' },
    { label: 'SJVN: Rampur Hydro Power Station', url: 'https://sjvn.nic.in/en/rampur-hps' },
    {
      label: 'The Tribune: Khaneri medical facility and the areas it serves',
      url: 'https://www.tribuneindia.com/news/himachal/khaneri-medical-facility-grapples-with-staff-shortage-643084',
    },
    { label: 'The Tribune: Lavi fair opens at Rampur (2023)', url: 'https://www.tribuneindia.com/news/himachal/guv-opens-four-day-lavi-fair-at-rampur-561878' },
    { label: 'The Tribune: landslide blocks NH 5 near Jeori', url: 'https://www.tribuneindia.com/news/himachal/landslide-blocks-rampur-nh-307619' },
    {
      label: 'The Tribune: road link to Kinnaur via NH 5 restored after 10 days',
      url: 'https://www.tribuneindia.com/news/himachal/road-connectivity-to-kinnaur-via-nh-5-restored-after-10-days-545298/amp',
    },
    {
      label: 'The Tribune: Kinnaur cut off after landslip at Negulsari',
      url: 'https://www.tribuneindia.com/news/himachal/kinnaur-cut-off-after-landslip-at-negulsari/amp',
    },
    {
      label: 'The Week: snow closes roads, traffic diverted via Luhri',
      url: 'https://www.theweek.in/wire-updates/national/2025/02/20/nrg10-hp-ld-snow.html',
    },
  ],
  updated: '2026-10-20',
};
