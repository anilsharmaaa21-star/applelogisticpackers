import photo from '@/assets/images/locations/panchkula.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/panchkula'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const km = {
  delhi: Math.round(geo.kmTo.Delhi),
  noida: Math.round(geo.kmTo.Noida),
  gurugram: Math.round(geo.kmTo.Gurugram),
  shimla: Math.round(geo.kmTo.Shimla),
  manali: Math.round(geo.kmTo.Manali),
  dehradun: Math.round(geo.kmTo.Dehradun),
};

export const panchkula: LocationContent = {
  path: '/panchkula',
  name: 'Panchkula',
  district: 'Panchkula',
  state: 'Haryana',
  region: 'Tricity',
  placeType: 'City',

  title: 'Packers and Movers in Panchkula, Haryana',
  description:
    'Packers and movers in Panchkula for house, office, car and bike shifting in every sector, MDC and Chandimandir. Book a free survey and get a written quote.',
  primaryKeyword: 'packers and movers in panchkula',
  keywords: [
    'packers and movers panchkula',
    'movers and packers panchkula',
    'packers and movers panchkula price',
    'movers and packers panchkula price',
    'packers and movers panchkula near me',
    'packers and movers panchkula sector 20',
    'packers and movers mdc panchkula',
    'top packers and movers in panchkula',
    'house shifting in panchkula',
    'house shifting services in panchkula',
    'car transport in panchkula',
  ],

  h1: (
    <>
      Packers and Movers in <span>Panchkula</span>
    </>
  ),
  kicker: `Panchkula district, Haryana · ${fromOffice} km from our Manimajra office`,
  lead: `House shifting, office moves, storage, and car and bike transport across Panchkula, from Sector 1 to Mansa Devi Complex and Sectors 24 to 28. Our head office is ${fromOffice} km away in Manimajra, and we plan each move around the monsoon trouble spots and the road north to the hills.`,
  highlights: [
    'Free survey in any sector or MDC',
    `Head office ${fromOffice} km away in Manimajra`,
    'Moves to Shimla and the hills',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Paved path curving between cactus and succulent beds in a Panchkula cactus garden after rain',
    caption: 'Cactus garden, Panchkula',
    author: 'Pankajkukreti03',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Garden_view_of_cactus_garden.jpg',
    position: '50% 60%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '2,11,355',
      note: 'Panchkula (Urban Estate) Municipal Council, Census 2011',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/haryana/' },
    },
    {
      label: 'District population',
      value: '5,61,293',
      note: 'Provisional Census 2011 figure for the 898 sq km district, 55.8% urban',
      source: { label: 'District administration', url: 'https://panchkula.nic.in/demography/' },
    },
    {
      label: 'Army headquarters',
      value: 'Western Command',
      note: 'At Chandimandir Cantonment, inside Panchkula',
      source: { label: 'District administration', url: 'https://panchkula.nic.in/history/' },
    },
    {
      label: 'Railway station',
      value: 'CNDM',
      note: 'Chandi Mandir, on the Ambala-Chandigarh-Kalka line',
      source: {
        label: 'Northern Railway station list',
        url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
      },
    },
  ],

  intro: {
    title: (
      <>
        House and office shifting <span className="hl">in Panchkula</span>
      </>
    ),
    body: [
      <>
        Panchkula was planned and developed by the Haryana government in the 1970s, on a sector system like
        Chandigarh’s. Its name joins panch (five) and kul (canal), possibly after five irrigation canals that carried
        Ghaggar water from Nada Sahib to Mata Mansa Devi. The old Mansa Devi shrine was built in 1815 by Gurbaksh Singh,
        ruler of Manimajra, the same Manimajra where our head office stands today.
      </>,
      <>
        Panchkula district came into existence on 15 August 1995. It covers 898 sq km and had 5,61,293 people at the
        2011 Census (provisional figures), 55.8 percent of them in urban areas, while the Panchkula (Urban Estate)
        Municipal Council counted 2,11,355. Kalka and Pinjore were separated from the Panchkula Municipal Corporation in
        July 2020. A move here might be a house in one of the older sectors, a flat in Mansa Devi Complex, an army
        family leaving Chandimandir Cantonment, or an office in the 74-acre IT Park in Sector 22.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Panchkula by road, so a surveyor can come for a free
        pre-move survey at a time that suits you. We pack and move homes of every size, shift offices and industrial
        units, store goods between homes and carry cars and bikes to other cities. Panchkula is also where the road
        into Himachal begins, and we take household moves from here to Shimla, Manali and Dehradun.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Houses in the older sectors, flats in Mansa Devi Complex and Amravati Enclave, packed room by room and unpacked at the new address on request.',
    '/office-shifting':
      'Offices and units in the Industrial Area, the IT Park in Sector 22 and Barwala Industrial Area, moved after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage for army families between postings, or for anyone whose new home is not ready on moving day.',
    '/car-transportation':
      'Open or closed car carriers from Panchkula to any city in India, with a photo record of the car’s condition at pickup.',
    '/bike-transportation':
      'Bikes and scooters wrapped in foam, corrugated sheets and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Every sector of <span className="hl">Panchkula</span>
      </>
    ),
    lead: 'We cover the whole city, from the low-numbered sectors to MDC, the cantonment, the industrial areas and the villages around them. These are some of the areas people name when they call us.',
    items: [
      'Sector 1',
      'Sector 3',
      'Sector 6',
      'Sector 7',
      'Sector 8',
      'Sector 9',
      'Sector 12A',
      'Sector 14',
      'Sector 15',
      'Sector 17',
      'Sector 19',
      'Sector 20',
      'Sector 21',
      'Sector 22 (IT Park)',
      'Sector 23',
      'Sectors 24 to 28',
      'Sector 31',
      'Mansa Devi Complex (MDC)',
      'Amravati Enclave',
      'Old Panchkula',
      'Chandimandir Cantonment',
      'Madanpur',
      'Moginand',
      'Industrial Area',
      'Barwala',
    ],
    source: { label: 'Panchkula district administration and The Tribune', url: 'https://panchkula.nic.in/public-utility-category/postal/' },
  },
  pins: [
    { pin: '134109', offices: ['Panchkula Sector 8', 'Devi Nagar', 'Railly', 'Suketri'] },
    { pin: '134112', offices: ['Panchkula Sector 4', 'Panchkula Sector 12'] },
    { pin: '134113', offices: ['Sector 15 Panchkula', 'Industrial Estate Panchkula'] },
    { pin: '134114', offices: ['Mansa Devi Sec-5 (MDC)'] },
    { pin: '134116', offices: ['Sector-26 Panchkula'] },
    { pin: '134117', offices: ['Sector 20 Panchkula'] },
    { pin: '134108', offices: ['G.K. Panchkula'] },
    { pin: '134107', offices: ['Chandi Mandir', 'Chandi Mandir Cantt'] },
    { pin: '134118', offices: ['Barwala (Panchkula)', 'Billa', 'Jaloli', 'Mauli', 'Raiwali', 'Ramgarh', 'Rattewali'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Panchkula</span>
      </>
    ),
    lead: 'Monsoon flooding, the cantonment and the toll road north all affect how a Panchkula move is planned. We check each of them during the survey.',
    items: [
      {
        icon: 'shield',
        title: 'Monsoon trouble spots',
        text: 'Heavy rain in late June 2025 flooded streets in the Industrial Area and Sectors 7, 15 and 20, blocked the Sector 8-9 dividing road and caused severe flooding near the Sector 19 under-bridge. On rainy days we route the truck around these spots and cover goods with plastic sheets.',
      },
      {
        icon: 'flag',
        title: 'Villages near the Ghaggar',
        text: 'In July 2025 the swollen Ghaggar broke its banks into low-lying villages, including Chandi Kotla and Chandimandir, and the district administration put up barricades and warning signs near rivers and drains. For homes close to the river, we check the approach road the day before the move.',
      },
      {
        icon: 'clock',
        title: 'Heat, rain and frost',
        text: 'Summer runs from mid-April to the end of June, when temperatures can pass 40 °C, and the monsoon from early July to mid-September. Frost sometimes forms in December and January. We start summer loading early in the morning and keep a spare day in mind for monsoon moves.',
      },
      {
        icon: 'office',
        title: 'Chandimandir Cantonment',
        text: 'Chandimandir Cantonment is the headquarters of the Indian Army’s Western Command. If you are moving in or out, ask the station office what the truck and crew need to enter, and tell us during the survey so the paperwork is ready before the day.',
      },
      {
        icon: 'truck',
        title: 'The toll road to the hills',
        text: 'For moves north to Parwanoo and Shimla we use the Himalayan Expressway, a 27.5 km road from Zirakpur, about 21 km of it in Panchkula, that bypasses Pinjore and Kalka. It has a 14-lane toll plaza at Chandimandir, and the toll goes into your written quote.',
      },
      {
        icon: 'grid',
        title: 'Industrial Area, IT Park and Barwala',
        text: 'Business moves here include units in the Industrial Area, offices in the 74-acre IT Park in Sector 22 and factory units in HSIIDC’s Barwala Industrial Area, which has a 103-acre Phase 1 and a 650-acre Phase 2. We visit these sites first to check loading bays and gate timings.',
      },
    ],
  },

  extra: {
    id: 'panchkula-to-the-hills',
    toc: 'Moving to the hills',
    eyebrow: 'Hill moves',
    title: (
      <>
        Moving from Panchkula to <span className="hl">Shimla and the hills</span>
      </>
    ),
    body: [
      <>
        The road into Himachal starts here. NH 5 runs from Zirakpur through Panchkula, Surajpur and Pinjore to the
        Kalka bypass and on into Himachal Pradesh, and the Himalayan Expressway takes traffic past Pinjore and Kalka to
        Parwanoo. Kalka station, where the Kalka-Shimla line begins, is in Panchkula district too, and so is Morni,
        Haryana’s only hill station.
      </>,
      <>
        By road, Panchkula is {km.shimla} km from Shimla, {km.manali} km from Manali and {km.dehradun} km from Dehradun.
        For Dehradun, NH 7 links Panchkula with Shahzadpur and Naraingarh in Haryana, then Kala Amb and Paonta Sahib in
        Himachal Pradesh.
      </>,
      <>
        A hill move needs firmer packing than a move on the plains, because loads shift on the bends. We also ask about
        the last stretch to your new home before we choose the vehicle. Our article on{' '}
        <AppLink href="/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them">
          the challenges of moving to Shimla
        </AppLink>{' '}
        explains what to expect.
      </>,
    ],
    points: [
      'Tell us about the lane, steps and parking at the new house',
      'Pack medicines and documents in a bag you carry yourself',
      'Ask about storage if the hill house is not ready on time',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Panchkula</span>
      </>
    ),
    lead: 'Panchkula sits at the start of the roads to Shimla and Dehradun, and the Ambala-Chandigarh Expressway is the main road south to Ambala and Delhi. These are the road distances on the usual routes.',
    destinations: ['Shimla', 'Ludhiana', 'Dehradun', 'Amritsar', 'Manali', 'Delhi', 'Noida', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Panchkula</span>
      </>
    ),
    lead: 'We quote every move in writing after a survey, because the price depends on what you have and where it is going. These are the main factors.',
    items: [
      {
        title: 'Size of the home',
        text: 'A 1 BHK flat in MDC needs a small vehicle and a few hours. A large house in an older sector, with a full kitchen and heavy furniture, needs a bigger truck and a larger crew.',
      },
      {
        title: 'Distance',
        text: `Moves within Panchkula, or to Chandigarh, Zirakpur and Mohali, are priced as local jobs. Panchkula to Delhi is ${km.delhi} km by road, so an intercity quote also covers fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Hill routes',
        text: `Shimla is ${km.shimla} km away. A hill move includes the expressway toll at Chandimandir and more time on the road, and access at the new house decides the size of the vehicle.`,
      },
      {
        title: 'Floors and lift',
        text: 'Clearing a third-floor walk-up takes longer than a flat with a service lift, and a long carry from the truck to the door adds time as well.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass tops, mirrors or artwork are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Weekends, month-ends and the festive and wedding seasons fill up first. In the monsoon, a flexible date helps if heavy rain floods the low roads.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Panchkula?',
      a: [
        'It depends on how much you are moving, the floor and lift access at both ends, the packing you want, the distance and the date. Shifting a 1 BHK within Panchkula costs far less than moving a 3 BHK to Delhi or Shimla.',
        `We offer a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display}, or send a list or short video of your goods on WhatsApp, for an exact price.`,
      ],
    },
    {
      q: 'Do you cover Sector 20, MDC and the other sectors of Panchkula?',
      a: [
        'Yes. We move homes and offices across Panchkula, including Sector 20, Mansa Devi Complex (MDC), Amravati Enclave, Old Panchkula, Sectors 12A and 15, Sectors 24 to 28 and villages such as Madanpur and Moginand. We also cover Chandimandir Cantonment, the Industrial Area and Barwala, and moves on to Pinjore and Kalka.',
      ],
    },
    {
      q: 'Which parts of Panchkula flood during the monsoon?',
      a: [
        'In late June 2025, heavy rain put waist-deep water in parts of Sector 26 and at Balmiki Chowk in Sector 12A, flooded streets in Sectors 7, 15 and 20 and caused severe flooding near the Sector 19 under-bridge. When rain is forecast, we plan a route around these spots and wrap goods in plastic sheets before loading.',
      ],
    },
    {
      q: 'Can you shift my household from Panchkula to Delhi, Noida or Gurugram?',
      a: [
        `Yes. Panchkula to Delhi is about ${km.delhi} km by road, Noida about ${km.noida} km and Gurugram about ${km.gurugram} km, leaving on the Ambala-Chandigarh Expressway. Long-distance moves get extra protective packing, updates while your goods are on the road and the option of transit insurance.`,
      ],
    },
    {
      q: 'Do you move households from Panchkula to Shimla and Manali?',
      a: [
        `Yes. Shimla is about ${km.shimla} km by road from Panchkula and Manali about ${km.manali} km. We take the Himalayan Expressway towards Parwanoo, pack goods more firmly for the hill road and check access at the new house before choosing the vehicle.`,
      ],
    },
    {
      q: 'Can you move an army family in or out of Chandimandir Cantonment?',
      a: [
        'Yes. We pack and move households to and from Chandimandir, the headquarters of the Western Command, and on to the next posting anywhere in India. Ask the station office what the truck and crew need for entry and share it with us at the survey, so the move is not held up at the gate.',
      ],
    },
    {
      q: 'Do you shift offices in the IT Park or the Industrial Area?',
      a: [
        'Yes. We move offices, shops and units in the Industrial Area, the IT Park in Sector 22 and Barwala Industrial Area. Commercial goods travel in closed container trucks, and we can work after hours or over a weekend so your staff lose as little working time as possible.',
      ],
    },
    {
      q: 'Can you transport my car or bike from Panchkula?',
      a: [
        'Yes. Cars go on open or closed car carriers after a photo inspection at pickup, and bikes and scooters are packed in foam, corrugated sheets and stretch film. You can book them with your house shifting or on their own.',
      ],
    },
    {
      q: 'Do you have an office in Panchkula?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, about ${fromOffice} km from Panchkula by road, and our branch office is in Dhakoli, Zirakpur. Crews from these two offices cover every sector of Panchkula, and with the head office so close, a survey is easy to fit around your day. We are open 24×7 for calls.`,
      ],
    },
  ],

  reviews: ['Amit Singh', 'Vikas Mehta'],
  guides: [
    { href: '/blog/tips-for-a-safe-move-by-apple-logistics-packers-and-movers-panchkula', label: 'Tips for a safe move in Panchkula' },
    {
      href: '/blog/hidden-charges-to-watch-out-for-in-moving-quotes-panchkulas-honest-moving-guide',
      label: 'Hidden charges to watch for in moving quotes',
    },
    {
      href: '/blog/moving-from-chandigarh-to-mohali-or-panchkula-what-you-need-to-know',
      label: 'Moving from Chandigarh to Mohali or Panchkula',
    },
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'The challenges of moving to Shimla',
    },
  ],
  sources: [
    { label: 'Census 2011 urban population, Haryana (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/haryana/' },
    { label: 'Panchkula district administration: history', url: 'https://panchkula.nic.in/history/' },
    { label: 'Panchkula district administration: demography', url: 'https://panchkula.nic.in/demography/' },
    { label: 'Panchkula district administration: district profile and climate', url: 'https://panchkula.nic.in/district-profile/' },
    { label: 'Panchkula district administration: post offices', url: 'https://panchkula.nic.in/public-utility-category/postal/' },
    { label: 'Wikipedia: Panchkula', url: 'https://en.wikipedia.org/wiki/Panchkula' },
    { label: 'Wikipedia: Himalayan Expressway', url: 'https://en.wikipedia.org/wiki/Himalayan_Expressway' },
    { label: 'Wikipedia: National Highway 5 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: National Highway 7 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
    { label: 'Wikipedia: Ambala-Chandigarh Expressway', url: 'https://en.wikipedia.org/wiki/Ambala%E2%80%93Chandigarh_Expressway' },
    {
      label: 'Northern Railway station list',
      url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
    },
    {
      label: 'The Tribune: waterlogging cripples Panchkula for a second day (June 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/waterlogging-cripples-panchkula-for-second-day-straight',
    },
    {
      label: 'The Tribune: Ghaggar floodwater enters Panchkula villages (July 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/floodwater-from-ghaggar-enters-pkula-villages-as-monsoon-challenges-persist',
    },
    {
      label: 'The Tribune: HSIIDC plans to expand Barwala industrial area',
      url: 'https://www.tribuneindia.com/news/chandigarh/hsiidc-plans-to-expand-barwala-industrial-area-485843/amp',
    },
  ],
  updated: '2026-10-20',
};
