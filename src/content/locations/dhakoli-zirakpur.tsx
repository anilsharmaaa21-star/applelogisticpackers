import photo from '@/assets/images/locations/dhakoli-zirakpur.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/dhakoli-zirakpur'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const km = {
  delhi: Math.round(geo.kmTo.Delhi),
  ludhiana: Math.round(geo.kmTo.Ludhiana),
  shimla: Math.round(geo.kmTo.Shimla),
  baltana: Math.round(geo.kmToLocation['/baltana']),
  zirakpur: Math.round(geo.kmToLocation['/zirakpur']),
  panchkula: Math.round(geo.kmToLocation['/panchkula']),
  deraBassi: Math.round(geo.kmToLocation['/dera-bassi']),
};

export const dhakoli: LocationContent = {
  path: '/dhakoli-zirakpur',
  name: 'Dhakoli',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Tricity',
  placeType: 'Place',

  title: 'Packers and Movers in Dhakoli, Zirakpur',
  description:
    'Packers and movers in Dhakoli, Zirakpur, from our branch office on Sushma Square Road. House, office, car and bike shifting. Book a free survey today.',
  primaryKeyword: 'packers and movers in dhakoli',
  keywords: [
    'packers and movers dhakoli',
    'packers and movers dhakoli zirakpur',
    'movers and packers dhakoli',
    'is packers and movers safe',
    'is movers and packers safe',
    'packers and movers process',
    'packers and movers charge',
    'movers and packers price',
    'movers and packers rates',
  ],

  h1: (
    <>
      Packers and Movers in <span>Dhakoli</span>, Zirakpur
    </>
  ),
  kicker: 'Zirakpur, SAS Nagar, Punjab · our branch office is here',
  lead: 'Our branch office is in Dhakoli, at SCO No. 6, Sushma Square Road. From here we pack and move homes, shops, offices, cars and bikes across Dhakoli, Peer Muchalla, Gazipur, Kishanpura and Baltana, with a free survey and a written quote.',
  highlights: [
    'Our branch office is in Dhakoli',
    'Free survey and written quote',
    'Moves timed around the rail crossing',
    'Car and bike transport',
  ],
  photo: {
    image: photo,
    alt: 'Fields in front of apartment blocks in Dhakoli, with a line of hills on the horizon under a cloudy sky',
    caption: 'Dhakoli, Zirakpur',
    author: 'Manojkhurana',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dhakoli,_Zirakpur.jpg',
    position: '50% 55%',
  },

  facts: [
    {
      label: 'Part of Zirakpur since',
      value: '1999',
      note: 'Former village brought into the Zirakpur municipality; now in Wards 8 and 9',
      source: { label: 'Wikipedia: Dhakoli', url: 'https://en.wikipedia.org/wiki/Dhakoli' },
    },
    {
      label: 'PIN code',
      value: '160104',
      note: 'India Post office name: Dhakaoli',
      source: { label: 'Wikipedia: Dhakoli', url: 'https://en.wikipedia.org/wiki/Dhakoli' },
    },
    {
      label: 'Rail crossing',
      value: '20+ trains a day',
      note: 'Dhakoli level crossing at the Kalka-Ambala T-point (2018 report)',
      source: {
        label: 'The Tribune',
        url: 'https://www.tribuneindia.com/news/archive/chandigarh/traffic-jams-a-norm-at-dhakoli-level-crossing-671804',
      },
    },
  ],

  intro: {
    title: (
      <>
        Local packers and movers <span className="hl">in Dhakoli</span>
      </>
    ),
    body: [
      <>
        Dhakoli, also spelt Dhakauli, is a former village on the Panchkula side of Zirakpur, in SAS Nagar (Mohali)
        district. It was brought into the Zirakpur municipality in 1999 and now falls in the town’s Wards 8 and 9,
        with its own police station and a 30-bed Community Health Centre. The old village has Gurdwara Baoli Sahib, and
        local tradition holds that Guru Gobind Singh passed the outskirts of Dhakoli on his way back to Anandpur Sahib
        after the Battle of Bhangani.
      </>,
      <>
        Dhakoli has no separate Census figure, because it is counted within the Zirakpur Municipal Council’s 95,553
        residents (2011). Around the old village are housing societies such as Sushma Crescent, Motia Heights and
        Gulmohar Avenue, colonies such as Green City and Krishna Enclave, and the neighbouring areas of Peer Muchalla,
        Gazipur and Kishanpura. GMADA’s master plan lists Dhakauli among the villages close to the major roads of the
        Zirakpur planning area.
      </>,
      <>
        Our branch office is here, at SCO No. 6, Sushma Square Road, Dhakoli, Zirakpur 160104. By road, Dhakoli is{' '}
        {km.baltana} km from Baltana, {km.zirakpur} km from Zirakpur and {km.panchkula} km from Panchkula, and our head
        office in Manimajra is {fromOffice} km away. A surveyor from the branch can visit for a free pre-move survey at a
        time that suits you, or you can call in at the office to talk through your move. We pack and move flats and
        houses, shift shops and offices, store goods and send cars and bikes to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Flats in Dhakoli’s housing societies and houses in the old village, packed room by room by a crew from our Dhakoli branch.',
    '/office-shifting':
      'Shops and offices in Dhakoli and along the Zirakpur roads, moved after hours so you lose as little trading time as possible.',
    '/warehouse-storage':
      'Short or long-term storage when you leave one flat before the next is ready, arranged through the Dhakoli branch.',
    '/car-transportation':
      'Car carrier pickup from your society or street in Dhakoli, with a photo inspection before the car is loaded.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent alone or with your household goods.',
  },

  localities: {
    title: (
      <>
        Dhakoli and the areas <span className="hl">around our branch</span>
      </>
    ),
    lead: 'We cover every society, colony and lane in Dhakoli and the parts of Zirakpur next to it. These are some of the names.',
    items: [
      'Dhakoli village (old Dhakuli)',
      'Green City',
      'Krishna Enclave',
      'Shanti Enclave',
      'Dee Ess Estate',
      'Sushma Crescent',
      'Sushma Green Vista',
      'Motia Heights',
      'Gulmohar Avenue',
      'Hill View Enclave',
      'Maple Apartments',
      'Peer Muchalla',
      'Gazipur',
      'Kishanpura',
      'Baltana',
    ],
    source: { label: 'GMADA Zirakpur master plan and Wikipedia: Dhakoli', url: 'https://en.wikipedia.org/wiki/Dhakoli' },
  },
  pins: [{ pin: '160104', offices: ['Dhakaoli (Dhakoli)'] }],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Dhakoli</span>
      </>
    ),
    lead: 'Most of the planning for a Dhakoli move comes down to one railway crossing and a few roads that hold water after rain.',
    items: [
      {
        icon: 'clock',
        title: 'The Dhakoli level crossing',
        text: 'The manned crossing at the Kalka-Ambala T-point carries traffic from Panchkula, Zirakpur and Dhakoli, and it stays shut for long spells because over 20 trains a day use the section. A 2018 report found jams of more than 20 minutes at the morning and evening peaks. We time the truck to cross outside them.',
      },
      {
        icon: 'truck',
        title: 'Underpass height',
        text: 'The underpass approved for the crossing has a clear height of 3.35 m. In January 2025 the deputy commissioner cited that height, waterlogging and traffic in asking for an overbridge instead. If an underpass is built, a tall truck may need another route, so we check the layout before choosing the vehicle.',
      },
      {
        icon: 'shield',
        title: 'Drainage after rain',
        text: 'Residents of Dhakoli’s Wards 8 and 9 complained of drainage problems after steady rain in late August 2025. On monsoon moves we keep a plastic sheet over every load, carry goods in by the driest path and keep cartons off wet ground.',
      },
      {
        icon: 'home',
        title: 'Basements next door',
        text: 'In neighbouring Peer Muchalla, rainwater entered houses and housing-society basements again and again in July 2023, and residents blamed runoff from Panchkula Sectors 20 and 21. If your goods are kept in a basement or stilt parking, we pack and lift those first.',
      },
      {
        icon: 'route',
        title: 'Black spots near Dhakoli',
        text: 'SAS Nagar Police list the Dhakoli ROB, the Sekhon Banquet stretch and the Baltana light point as accident black spots in Dhakoli police station’s area. We plan the truck’s stops and turns away from them.',
      },
      {
        icon: 'doc',
        title: 'Society permissions',
        text: 'Dhakoli has many group housing societies, from Sushma Crescent and Sushma Green Vista to Motia Heights and Maple Apartments. Ask your society office early about move permission, the lift booking and any hours for trucks, and pass them on to our branch so the crew arrives in the allowed slot.',
      },
    ],
  },

  extra: {
    id: 'dhakoli-branch',
    toc: 'Our Dhakoli branch',
    eyebrow: 'Local office',
    title: (
      <>
        Our branch office <span className="hl">in Dhakoli</span>
      </>
    ),
    body: [
      <>
        Our Dhakoli branch is at SCO No. 6, Sushma Square Road, Dhakoli, Zirakpur 160104. It is one of only two branch
        offices we run, the other being in Rampur Bushahr, and it works alongside our head office in Manimajra,{' '}
        {fromOffice} km away by road.
      </>,
      <>
        A branch in the same locality helps most on short moves. Baltana is {km.baltana} km away by road, Zirakpur{' '}
        {km.zirakpur} km, Panchkula {km.panchkula} km and Dera Bassi {km.deraBassi} km, so a surveyor can reach most
        nearby addresses quickly and the crew starts the day close to your home. Through the branch you can book a
        free survey, get a written quotation with no hidden charges, and arrange packing, storage, intercity moves or
        car and bike transport.
      </>,
      <>
        If you are weighing a local shift against a move to another city, read our guide to{' '}
        <AppLink href="/blog/local-vs-intercity-moving-services-in-dhakoli">local and intercity moving from Dhakoli</AppLink>.
      </>,
    ],
    points: [
      'Free pre-move survey in Dhakoli and nearby',
      'Written quotation and a GST bill',
      'Open 24×7 for calls and WhatsApp',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Dhakoli</span>
      </>
    ),
    lead: 'From Dhakoli, trucks join NH 5 towards Panchkula and Shimla, NH 7 towards Patiala, or the Ambala-Chandigarh Expressway towards Delhi. These are the road distances on the usual routes.',
    destinations: ['Shimla', 'Ludhiana', 'Dehradun', 'Amritsar', 'Manali', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Jammu', 'Mumbai', 'Pune'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Dhakoli</span>
      </>
    ),
    lead: 'Every Dhakoli quote is written after a survey or a video call, and it lists what is included. These six things decide the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A single room or a 1 BHK goes in a tempo in a short day. A 3 BHK with heavy furniture needs a bigger truck and a larger crew.',
      },
      {
        title: 'Distance',
        text: `A shift to Baltana, Zirakpur or Panchkula is a local job. Dhakoli to Delhi is ${km.delhi} km by road, and an intercity quote covers fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Floors and lift',
        text: 'Society towers with a booked service lift load quickly. A top-floor walk-up, or a long carry from the gate to the tower, takes more time.',
      },
      {
        title: 'Route and timing',
        text: 'Waiting at the Dhakoli level crossing at a busy hour adds time to the day. We plan the route and the loading slot to keep that wait short.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile items. Wooden crates for glass or valuables are quoted separately.',
      },
      {
        title: 'Insurance',
        text: 'Transit insurance, or comprehensive insurance that also covers packing, loading and unloading, is optional and adds to the quote.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers in Dhakoli charge?',
      a: [
        'The cost depends on how much you are moving, the floor and lift at both ends, the packing you need, the distance and the date. A 1 BHK shift to Baltana and a 3 BHK move to Delhi are priced very differently.',
        `Our Dhakoli branch gives a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display}, or send a list or video of your goods on WhatsApp.`,
      ],
    },
    {
      q: 'Where is your office in Dhakoli?',
      a: [
        `Our branch office is at SCO No. 6, Sushma Square Road, Dhakoli, Zirakpur 160104. Our head office is in Manimajra, Chandigarh, about ${fromOffice} km away by road. Call ${SITE.phone.display} before you visit so the right person is there to meet you.`,
      ],
    },
    {
      q: 'Which areas around Dhakoli do you cover?',
      a: [
        'All of Dhakoli, including the old village, Green City, Krishna Enclave, Shanti Enclave, Dee Ess Estate and societies such as Sushma Crescent and Motia Heights, plus neighbouring Peer Muchalla, Gazipur, Kishanpura and Baltana. We cover the rest of Zirakpur, Panchkula and Chandigarh too.',
      ],
    },
    {
      q: 'Will the Dhakoli railway crossing delay my move?',
      a: [
        'It can. Over 20 trains a day use the section, and a 2018 report found jams of more than 20 minutes at the morning and evening peaks. We plan for the truck to cross outside those times, and we check whether an underpass or overbridge has changed the route before choosing the vehicle.',
      ],
    },
    {
      q: 'Is it safe to hire packers and movers?',
      a: [
        'It is safe with a company you can hold to account. Look for a fixed office address, GST registration and a written quotation, and ask about insurance. We are GST registered, rated 4.9 on Google by more than 135 customers, and offer transit insurance as well as comprehensive cover for packing, loading and unloading.',
      ],
    },
    {
      q: 'What is the packers and movers process, step by step?',
      a: [
        'First comes a free survey at home, or a list or video on WhatsApp, and then a written quote. On moving day the crew packs your goods in bubble wrap, foam sheets, stretch film and cartons, loads them with trolleys and straps, and drives them to the new address, where we unload and, if you want, unpack and arrange.',
      ],
    },
    {
      q: 'Do you move households from Dhakoli to Delhi, Ludhiana and Shimla?',
      a: [
        `Yes. By road, Dhakoli is about ${km.delhi} km from Delhi, ${km.ludhiana} km from Ludhiana and ${km.shimla} km from Shimla. Long-distance moves get extra protective packing, updates while the goods are on the road and the option of transit insurance. We also move families further, to Mumbai, Pune and Bengaluru.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Dhakoli?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. They can go with your household goods or on their own, and we collect them from your society parking or the street outside your house.',
      ],
    },
    {
      q: 'Can you store my goods if my new flat is not ready?',
      a: [
        'Yes. We offer short-term and long-term storage, so you can hand over your old flat on time and take delivery when the new one is ready. Give us the likely dates at the survey and we include storage in the written quote.',
      ],
    },
  ],

  reviews: ['Sandeep Kumar', 'Neha Verma'],
  guides: [
    { href: '/blog/local-vs-intercity-moving-services-in-dhakoli', label: 'Local or intercity moving services in Dhakoli' },
    {
      href: '/blog/how-to-identify-genuine-packers-and-movers-vs-fraudulent-ones-in-chandigarh--india',
      label: 'How to tell genuine packers and movers from fraudulent ones',
    },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
    { href: '/blog/best-packing-materials-used-by-top-packers-and-movers', label: 'The packing materials professional movers use' },
  ],
  officeIndex: 1,
  sources: [
    { label: 'Wikipedia: Dhakoli', url: 'https://en.wikipedia.org/wiki/Dhakoli' },
    { label: 'GMADA: Revised Master Plan Zirakpur (report)', url: 'https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf' },
    { label: 'SAS Nagar Police: accident-prone areas', url: 'https://sasnagar.punjabpolice.gov.in/acc_pron_area.php' },
    {
      label: 'The Tribune: traffic jams a norm at Dhakoli level crossing (2018)',
      url: 'https://www.tribuneindia.com/news/archive/chandigarh/traffic-jams-a-norm-at-dhakoli-level-crossing-671804',
    },
    {
      label: 'The Tribune: underpass to come up at Dhakoli level crossing',
      url: 'https://www.tribuneindia.com/news/chandigarh/finally-underpass-to-come-up-at-dhakoli-level-crossing-518886',
    },
    {
      label: 'The Tribune: DC asks civic officials to expedite Dhakoli railway overbridge (January 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/expedite-dhakoli-railway-overbridge-dc-to-civic-officials',
    },
    {
      label: 'The Tribune: drainage woes in Dhakoli and Peer Muchalla (August 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/drainage-woes-plague-dhakoli-peer-muchalla',
    },
    {
      label: 'The Tribune: waterlogging in Peer Muchalla (July 2023)',
      url: 'https://www.tribuneindia.com/news/chandigarh/waterlogging-woes-zirakpur-panchkula-mc-officials-visit-peer-muchalla-530504/amp',
    },
    {
      label: 'The Tribune: health facilities in Zirakpur and the Dhakoli CHC (January 2021)',
      url: 'https://www.tribuneindia.com/news/chandigarh/sad-cong-failed-to-provide-health-facilities-to-zirakpur-people-sanjeev-367442/amp',
    },
    { label: 'Wikipedia: National Highway 5 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: Ambala-Chandigarh Expressway', url: 'https://en.wikipedia.org/wiki/Ambala%E2%80%93Chandigarh_Expressway' },
  ],
  updated: '2026-10-20',
};
