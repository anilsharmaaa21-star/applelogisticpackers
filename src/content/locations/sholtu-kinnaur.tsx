import photo from '@/assets/images/locations/sholtu-kinnaur.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

/*
 * Sholtu is not in OpenStreetMap, so geo.ts uses Tapri (same post office and sub-tehsil, on NH 5) as the
 * reference point. Every distance on this page is measured to Tapri, and the page says so.
 */
const geo = GEO.locations['/sholtu-kinnaur'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toShimla = Math.round(geo.kmTo.Shimla);
const toDelhi = Math.round(geo.kmTo.Delhi);
const toLudhiana = Math.round(geo.kmTo.Ludhiana);
const toReckongPeo = Math.round(geo.kmToLocation['/kinnaur']);

export const sholtu: LocationContent = {
  path: '/sholtu-kinnaur',
  name: 'Sholtu (Kinnaur)',
  district: 'Kinnaur',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'Place',

  title: 'Packers and Movers in Sholtu, Kinnaur',
  description:
    'Packers and movers in Sholtu, Kinnaur for house, office, car and bike shifting at Sholtu Colony, Tapri, Karcham and Wangtoo. Book a free written quote.',
  primaryKeyword: 'packers and movers in sholtu',
  keywords: [
    'packers and movers sholtu',
    'movers and packers sholtu',
    'house shifting sholtu',
    'home shifting services in sholtu',
    'shifting services sholtu',
    'office shifting sholtu',
    'car transport sholtu',
    'bike transport sholtu',
    'sholtu packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Sholtu</span>, Kinnaur
    </>
  ),
  kicker: `Nichar tehsil, Kinnaur, Himachal Pradesh · ${fromOffice} km from our Manimajra office to Tapri`,
  lead: 'House shifting, office moves, storage, and car and bike transport for Sholtu Colony, Tapri, Karcham and Wangtoo. One written quote, packing for the long NH 5 drive, and a moving day planned around the road and the colony’s rules.',
  highlights: [
    'Free survey by video call or visit',
    'Planned around colony gate and handover dates',
    'Written quote with no hidden charges',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'The Hindustan-Tibet Road cut into a rocky mountainside high above the Sutlej river in Kinnaur',
    caption: 'Hindustan-Tibet Road above the Sutlej, Kinnaur',
    author: 'Manojkhurana',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:NH-22,_NATIONAL_HIGHWAY_22,_HINDUSTAN-TIBET_ROAD,_ALONG_RIVER_SATLUJ,_KINNAUR_DISTRICT,_HIMACHAL_PRADESH,_INDIA.JPG',
    position: '50% 50%',
  },

  facts: [
    {
      label: 'PIN code',
      value: '172104',
      note: 'Post office and sub-tehsil Tapri, tehsil Nichar',
      source: { label: 'CBSE affiliation record', url: 'https://saras.cbse.gov.in/SARAS/AffiliatedList/AfflicationDetails/630252' },
    },
    {
      label: 'Nichar tehsil (2011)',
      value: '27,683',
      note: 'The most populous tehsil in Kinnaur; no separate Census figure was found for Sholtu',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://citypopulation.de/en/india/himachalpradesh/admin/034__kinnaur/' },
    },
    {
      label: 'Hydro project',
      value: '1,091 MW',
      note: 'Karcham Wangtoo, run by JSW Hydro Energy',
      source: { label: 'JSW Energy', url: 'https://www.jswenergy.in/wp-content/uploads/2026/02/Hydro-Compliance-Mar25-compressed.pdf' },
    },
    {
      label: 'Highway',
      value: 'NH 5',
      note: 'Tapri, Sholtu’s post office village, is on the Hindustan-Tibet Road',
      source: { label: 'OpenStreetMap', url: 'https://nominatim.openstreetmap.org/search?q=Tapri,+Kinnaur&format=json&addressdetails=1' },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or office <span className="hl">in Sholtu</span>
      </>
    ),
    body: [
      <>
        Sholtu, also called Sholtu Colony, is a village in Nichar tehsil of Kinnaur. It shares its post office and
        sub-tehsil with Tapri (PIN 172104), and JSW Hydro Energy, which runs the Karcham Wangtoo hydro project, has its
        registered office at Sholtu Colony. As packers and movers in Sholtu, we plan around two things: NH 5, and the
        rules of the colony you are moving into or out of.
      </>,
      <>
        Karcham Wangtoo is a 1,091 MW project with its dam at Karcham and its underground powerhouse at Wangtoo. The
        Jaypee Group built it, it was commissioned in 2011, and the JSW Group bought it in 2015; JSW Hydro Energy also
        runs the 300 MW Baspa II project. Jindal Vidya Mandir, a CBSE school run by the Jindal Education Trust, opened
        in Sholtu on 1 May 2008. Nichar tehsil, which takes in Sholtu, Tapri and Bhaba Nagar, had 27,683 people in
        2011, the most of any tehsil in Kinnaur. A move here could be a family leaving project housing, an office
        shifting between the colony and a project site, or a household from Tapri going down to the plains.
      </>,
      <>
        Sholtu is not marked on OpenStreetMap, so the road distances on this page are measured to Tapri, which shares
        its post office and sub-tehsil and sits on NH 5. Tapri is {fromOffice} km from our head office in Manimajra,
        and our branch at Rampur Bushahr is on the same highway, on the way up to Kinnaur. Book a free survey, or send a
        list, photos or a video of your goods on WhatsApp, and we send a written quote with no hidden charges.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for colony quarters and village houses around Tapri, with transport on NH 5 and unpacking at the new home.',
    '/office-shifting':
      'Project and company offices moved between the colony, Karcham and Wangtoo or to the plains, with files and computers labelled by desk.',
    '/warehouse-storage':
      'Short or long-term storage when a handover date and a joining date do not line up, or when the road is shut.',
    '/car-transportation':
      'Car carrier transport from Sholtu to Chandigarh, Delhi and other cities, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Sholtu, Tapri and <span className="hl">the villages around them</span>
      </>
    ),
    lead: 'These are the villages that share Sholtu’s Tapri post office or Nichar tehsil, and the nearby project sites and towns we also serve.',
    items: [
      'Tapri',
      'Jani',
      'Joktarang',
      'Chagaon',
      'Mirro',
      'Panvi',
      'Ramni',
      'Urni',
      'Yulla',
      'Karcham',
      'Wangtoo',
      'Nichar',
      'Bhaba Nagar',
      'Nathpa',
      'Sangla',
      'Reckong Peo',
    ],
    source: { label: 'CBSE record, India Post and OpenStreetMap', url: 'https://saras.cbse.gov.in/SARAS/AffiliatedList/AfflicationDetails/630252' },
  },
  pins: [
    { pin: '172104', offices: ['Tapri (Sholtu’s post office)', 'Wangtoo', 'Chagaon', 'Mirro', 'Panvi', 'Ramni', 'Urni', 'Yulla'] },
    { pin: '172105', offices: ['Karcham', 'Brua', 'Kilba', 'Sapni', 'Shong'] },
    { pin: '172103', offices: ['Nichar'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Sholtu</span>
      </>
    ),
    lead: 'Sholtu depends on NH 5, like the rest of Kinnaur, and a move out of it is a long mountain haul. We plan for both at the survey.',
    items: [
      {
        icon: 'route',
        title: 'NH 5 at Tapri',
        text: 'Tapri, Sholtu’s post office village, is on NH 5, and its bus station stands on the highway at the hamlet of Jani. NH 5 is the only road into Kinnaur from the Shimla side, so we time each move from Sholtu to the state of that one road.',
      },
      {
        icon: 'flag',
        title: 'After a closure',
        text: 'When about 400 m of NH 5 at Nigulsari was washed away in September 2023, the road was shut for about 10 days and reopened one-way, with the Nichar tehsildar overseeing the LPG and fuel tankers going into Kinnaur. After a reopening like that, we let traffic settle before sending a loaded truck.',
      },
      {
        icon: 'clock',
        title: 'Weather on the road',
        text: 'The district notes that buses are often suspended in winter and early spring, and monsoon rain from July to September causes landslides in parts of Kinnaur. In both seasons we fix the date only after checking the road, and keep a day in hand.',
      },
      {
        icon: 'box',
        title: 'A long haul to the plains',
        text: `Tapri is ${toShimla} km from Shimla and ${fromOffice} km from our Manimajra office by road, much of it on mountain highway. We pack for that distance: furniture wrapped in foam and stretch film, appliances in corrugated sheets, and cartons sealed and labelled by room.`,
      },
      {
        icon: 'office',
        title: 'Project sites at Karcham and Wangtoo',
        text: 'The Karcham Wangtoo dam is at Karcham and its powerhouse at Wangtoo, and the operator also runs Baspa II. For office moves between these sites and the colony, we agree site access and a loading time with the site office before the day.',
      },
      {
        icon: 'doc',
        title: 'Permit rules',
        text: 'The protected-area permit list on the Kinnaur district website is for foreign visitors and names places in Pooh block, such as Nako, Sumra and Kaa; no place in Nichar tehsil is on it. Our crew carry their ID on every Kinnaur job, and we suggest you keep yours with you too.',
      },
    ],
  },

  extra: {
    id: 'colony-moves',
    toc: 'Colony moves',
    eyebrow: 'Project housing',
    title: (
      <>
        Moving into or out of <span className="hl">Sholtu Colony</span>
      </>
    ),
    body: [
      <>
        JSW Hydro Energy’s registered office is at Sholtu Colony, P.O. Tapri, and the company runs both Karcham Wangtoo
        and Baspa II. When housing comes with the job, a move has two dates to plan around: the day you must hand back
        your quarters and the day you join at the new posting. Tell us both at the survey, and we work back from them to
        set the packing and loading days.
      </>,
      <>
        Colony moves also depend on the gate. Ask the administration office who may enter with a truck, at what hours,
        and whether goods going out need a gate pass. If your new home is not ready by the handover date, we can keep
        your goods in storage until it is. Families with children at Jindal Vidya Mandir may also want to time the move
        to the school calendar, which the school can confirm.
      </>,
    ],
    points: [
      'Get the colony’s gate pass or entry permission for the truck',
      'Confirm the date you must vacate the quarters',
      'Tell us early if part of the household goes into storage',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Sholtu</span>
      </>
    ),
    lead: `Distances are measured to Tapri on NH 5. Shimla is ${toShimla} km away by road, Reckong Peo ${toReckongPeo} km and our Manimajra office in Chandigarh ${fromOffice} km.`,
    destinations: ['Shimla', 'Dehradun', 'Ludhiana', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Mumbai', 'Pune', 'Bengaluru', 'Hyderabad'],
    note: 'Sholtu is not on OpenStreetMap, so these distances are measured by road to Tapri, which shares its post office and sub-tehsil; add the local drive between Tapri and your address. A closure on NH 5 can hold a truck for days, so we confirm the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Sholtu</span>
      </>
    ),
    lead: 'We quote each Sholtu move in writing after a survey or a video call, because colony rules and the road matter as much as the volume of goods. These are the things that change the price.',
    items: [
      {
        title: 'Distance on NH 5',
        text: `Tapri is ${fromOffice} km from our Manimajra office and ${toDelhi} km from Delhi by road. Long hauls cover fuel, tolls and the driver’s days on the road.`,
      },
      {
        title: 'Road status',
        text: 'If NH 5 is closed or running one-way, the truck may have to wait. The quote allows for spare days, so a closure does not leave you without a plan.',
      },
      {
        title: 'Size of the quarters',
        text: 'Colony quarters with a few rooms need a small truck. A larger house, or an office with furniture and records, needs more space and more hands.',
      },
      {
        title: 'Colony access',
        text: 'Gate hours and entry rules decide when the truck can load. A short loading window can mean a larger crew to finish in time.',
      },
      {
        title: 'Storage between dates',
        text: 'If you leave your quarters before the new home is ready, storage for the gap is quoted as a separate line.',
      },
      {
        title: 'Packing required',
        text: 'For the long mountain drive we recommend full packing of furniture and appliances. Wooden crates for glass or valuables are quoted on their own.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge for a move from Sholtu?',
      a: [
        'The price depends on the volume of goods, the distance from Tapri to your new city, the packing, the colony’s gate rules, and whether spare days or storage are needed.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Do you cover Sholtu Colony, Tapri, Karcham and Wangtoo?',
      a: [
        'Yes. We move homes and offices at Sholtu Colony, Tapri and Jani, Joktarang, Karcham and Wangtoo, the villages served by the Tapri post office such as Chagaon, Ramni, Urni and Yulla, and Nichar and Bhaba Nagar. Give us your exact address when you book, and we plan the vehicle for it.',
      ],
    },
    {
      q: 'Why are your distances for Sholtu measured to Tapri?',
      a: [
        'Sholtu is not marked on OpenStreetMap, which we use to calculate road distances, and no source we checked gives its exact position. Tapri shares Sholtu’s post office and sub-tehsil and sits on NH 5, so we measure to Tapri. Your quote is based on your real pickup address.',
      ],
    },
    {
      q: 'How far is Sholtu from Shimla, Chandigarh and Delhi?',
      a: [
        `Measured to Tapri, Shimla is about ${toShimla} km by road, our Manimajra office in Chandigarh ${fromOffice} km, Ludhiana ${toLudhiana} km and Delhi ${toDelhi} km, while Reckong Peo is ${toReckongPeo} km away. We move households on all these routes, with transit insurance available.`,
      ],
    },
    {
      q: 'Do I need a permit to move goods to or from Sholtu?',
      a: [
        'The protected-area permit rules on the Kinnaur district website are for foreign visitors and list places in Pooh block, such as Nako, Sumra and Kaa; no place in Nichar tehsil, where Sholtu lies, is on that list. The district asks everyone in its notified area to carry valid ID, so keep your photo ID with you on moving day.',
      ],
    },
    {
      q: 'Can you move offices and project staff in Sholtu?',
      a: [
        'Yes. We shift offices with files and computers labelled by desk, and move staff households between Sholtu Colony, Karcham and Wangtoo, or to and from the plains. Share the colony’s gate rules and your handover date at the survey, and we plan the day around them.',
      ],
    },
    {
      q: 'Can you transport my car or bike from Sholtu?',
      a: [
        'Yes. A car carrier saves you the long drive on NH 5: your car is inspected and photographed at pickup and travels on an open or closed carrier. Bikes and scooters are wrapped in foam, corrugated sheets and stretch film, and can go with your household goods.',
      ],
    },
    {
      q: 'Do you have an office in Sholtu?',
      a: [
        'No. Our nearest office is our branch at Rampur Bushahr, on NH 5 on the way up to Kinnaur, and our head office is in Manimajra, Chandigarh. We survey by video call or in person, and send the crew and vehicle up for the move.',
      ],
    },
    {
      q: 'What if NH 5 is closed when we need to move?',
      a: [
        'We wait for it to reopen and keep you informed. NH 5 has no alternate route into Kinnaur, and in September 2023 it was shut for about 10 days at Nigulsari. Your goods stay on the truck or in storage, and if your handover date is fixed, we can pack early and store the goods until the road opens.',
      ],
    },
  ],

  reviews: ['Amit Singh', 'Vikas Mehta'],
  guides: [
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Challenges of a hill move: our Shimla guide',
    },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport your car or bike to another city' },
  ],
  sources: [
    {
      label: 'CBSE affiliation record: Jindal Vidya Mandir, Sholtu (address and PIN)',
      url: 'https://saras.cbse.gov.in/SARAS/AffiliatedList/AfflicationDetails/630252',
    },
    { label: 'Land Matrix: JSW Hydro Energy registered office', url: 'https://landmatrix.org/investor/47078/' },
    { label: 'JSW Energy: hydro compliance report', url: 'https://www.jswenergy.in/wp-content/uploads/2026/02/Hydro-Compliance-Mar25-compressed.pdf' },
    { label: 'Wikipedia: Karcham Wangtoo Hydroelectric Plant', url: 'https://en.wikipedia.org/wiki/Karcham_Wangtoo_Hydroelectric_Plant' },
    { label: 'Wikipedia: Bhaba Nagar', url: 'https://en.wikipedia.org/wiki/Bhaba_Nagar' },
    { label: 'Kinnaur tehsils, Census 2011 (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/admin/034__kinnaur/' },
    { label: 'OpenStreetMap: Tapri and its bus station on NH 5', url: 'https://nominatim.openstreetmap.org/search?q=Tapri,+Kinnaur&format=json&addressdetails=1' },
    { label: 'OpenStreetMap: Karcham Wangtoo project locality', url: 'https://nominatim.openstreetmap.org/search?q=Karcham,+Kinnaur&format=json&addressdetails=1' },
    { label: 'Kinnaur district administration: how to reach', url: 'https://hpkinnaur.nic.in/how-to-reach/' },
    { label: 'Kinnaur district administration: tourism guide and permit list', url: 'https://hpkinnaur.nic.in/tourism-guide/' },
    { label: 'Kinnaur district administration: protected area and ID rules', url: 'https://hpkinnaur.nic.in/?p=25980' },
    { label: 'Wikipedia: Kinnaur district (climate)', url: 'https://en.wikipedia.org/wiki/Kinnaur_district' },
    {
      label: 'The Tribune: road sinks near Nigulsari, no alternate route to Kinnaur',
      url: 'https://www.tribuneindia.com/news/himachal/vehicular-movement-on-kunnaur-spiti-road-stopped-after-150-meters-road-sinks-near-negulsari-542468/amp',
    },
    {
      label: 'The Tribune: road link to Kinnaur via NH 5 restored after 10 days',
      url: 'https://www.tribuneindia.com/news/himachal/road-connectivity-to-kinnaur-via-nh-5-restored-after-10-days-545298/amp',
    },
  ],
  updated: '2026-10-20',
};
