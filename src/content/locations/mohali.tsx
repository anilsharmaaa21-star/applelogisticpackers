import photo from '@/assets/images/locations/mohali.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/mohali'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDelhi = Math.round(geo.kmTo.Delhi);
const toNoida = Math.round(geo.kmTo.Noida);

export const mohali: LocationContent = {
  path: '/mohali',
  name: 'Mohali',
  officialName: 'Sahibzada Ajit Singh Nagar',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Tricity',
  placeType: 'City',

  title: 'Packers and Movers in Mohali, Punjab',
  description:
    'Packers and movers in Mohali for house, office, car and bike shifting in every phase and sector, from Phase 1 to IT City. Free survey and written quote.',
  primaryKeyword: 'packers and movers in mohali',
  keywords: [
    'movers and packers mohali',
    'house shifting mohali',
    'household shifting in mohali',
    'packers and movers mohali price',
    'movers and packers mohali price list',
    'best packers and movers in mohali',
    'packers and movers in mohali phase 7',
    'packers and movers mohali phase 11',
    'packers and movers mohali 82',
    'packers and movers mohali to delhi',
    'packers and movers mohali to noida',
    'car transport in mohali',
    'bike transport service in mohali',
  ],

  h1: (
    <>
      Packers and Movers in <span>Mohali</span>
    </>
  ),
  kicker: `SAS Nagar, Punjab · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport anywhere in Mohali, from Phase 1 to IT City and Aerocity. One written quote, careful packing, and a crew that plans around Mohali’s truck timings and society rules.',
  highlights: [
    'Free survey in any phase or sector',
    'Written quote with no hidden charges',
    'Trucks timed around the Airport Road restriction',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Floodlit Punjab Cricket Association stadium in Mohali during an evening match',
    caption: 'PCA Stadium, Mohali',
    author: 'DeepArjunSingh',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:PCA_Stadium,_Mohali_1.jpg',
    position: '50% 45%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '1,66,864',
      note: 'S.A.S. Nagar urban area, up from 1,23,484 in 2001',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/punjab/' },
    },
    {
      label: 'District',
      value: 'SAS Nagar',
      note: 'Punjab’s 18th district, formed on 14 April 2006',
      source: { label: 'District administration', url: 'https://sasnagar.nic.in/history/' },
    },
    {
      label: 'IT City',
      value: '1,600 acres',
      note: 'Sectors 82, 82A and 83A',
      source: { label: 'Wikipedia: Mohali', url: 'https://en.wikipedia.org/wiki/Mohali' },
    },
    {
      label: 'Railway station',
      value: 'SASN',
      note: 'SAS Nagar Mohali, on the Chandigarh-Morinda line',
      source: {
        label: 'Northern Railway station list',
        url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
      },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or office <span className="hl">in Mohali</span>
      </>
    ),
    body: [
      <>
        Mohali, officially Sahibzada Ajit Singh Nagar, was planned after the 1966 reorganisation of Punjab, and its
        numbered phases and sectors carry on Chandigarh’s grid. Phase 1 is Sector 55 and Phase 7 is Sector 61. The
        first stage of the city went up to Phase 7, Phase 8 onwards followed from the late 1980s, and GMADA’s master
        plan now runs up to Sector 128.
      </>,
      <>
        The city has grown quickly. The S.A.S. Nagar urban area had 1,23,484 residents in 2001 and 1,66,864 in 2011,
        and the district counted 9,94,628 people at the 2011 Census. A move here could be an older house in Phase 3B2,
        a flat in one of the newer sectors along Airport Road, or a family relocating for a job at IT City or at
        Knowledge City in Sector 81, which houses IISER Mohali and NIPER.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Mohali by road, so our team can come for a free pre-move
        survey at a time that suits you. We pack and move 1 BHK flats and large houses, shift offices in the
        Industrial Area phases and IT City, store goods between homes, and carry cars and bikes to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Room-by-room packing for flats and houses in every phase and sector, with loading, transport and help unpacking at your new home.',
    '/office-shifting':
      'Offices, shops and showrooms, including units in the Industrial Area phases and IT City, moved after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage when your new flat is not ready on the day the old lease ends.',
    '/car-transportation':
      'Car carrier pickup from your Mohali address to any city in India, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters wrapped in foam and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Every phase and sector of <span className="hl">Mohali</span>
      </>
    ),
    lead: 'We move homes and offices across the city and its villages. These are some of the areas people ask us about most often by name.',
    items: [
      'Phase 1 (Sector 55)',
      'Phase 3B2 (Sector 60)',
      'Phase 4 (Sector 59)',
      'Phase 6',
      'Phase 7 (Sector 61)',
      'Phase 8',
      'Phase 11',
      'Sector 62',
      'Sector 66',
      'Sector 68',
      'Sector 71',
      'Sector 76',
      'Sectors 78 to 80',
      'Sector 81 (Knowledge City)',
      'Sectors 82, 82A and 83A (IT City)',
      'Aerocity',
      'Mataur',
      'Sohana',
      'Kumbra',
      'Balongi',
      'Jagatpura',
      'Landran',
    ],
    source: { label: 'GMADA and SAS Nagar district sources', url: 'https://www.gmada.gov.in/en/master-planslocal-planing-area/jda' },
  },
  pins: [
    { pin: '160055', offices: ['Chandigarh Sector 55 (Mohali Phase 1)', 'Chandigarh Sector 56', 'Balongi', 'Daon'] },
    { pin: '160059', offices: ['Chandigarh Sector 59 (Phase 4)', 'Chandigarh Sector 60 (Phase 3B2)'] },
    { pin: '160062', offices: ['Chandigarh Sector 61 (Phase 7)', 'Chandigarh Sector 62', 'Chandigarh Sector 65', 'Chandigarh Sector 67'] },
    { pin: '160071', offices: ['Chandigarh Sector 71'] },
    { pin: '140308', offices: ['Kumbra', 'Mauli Baidwan', 'Sohana'] },
    { pin: '140307', offices: ['Landran', 'Bhago Majra', 'Chudiala Sudan', 'Geega Majra', 'Jhanjeri', 'Machhli Kalan', 'Majatri', 'Rasanheri'] },
    { pin: '160103', offices: ['Naya Gaon (Mohali)'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Mohali</span>
      </>
    ),
    lead: 'A few local rules and conditions decide when a truck can load and how long a move takes. We plan for these during the survey.',
    items: [
      {
        icon: 'clock',
        title: 'Airport Road truck hours',
        text: 'Since 4 August 2025, heavy vehicles have been barred from Airport Road (PR-7), between the Sector 66/82 junction and the Airport roundabout, from 8 to 11 am and from 5 to 8 pm. For homes and offices along this road, we schedule the truck outside those hours.',
      },
      {
        icon: 'home',
        title: 'Society rules for flats',
        text: 'Most group housing societies want notice before a move: a gate pass, a booked service lift and set hours for trucks. Share your society’s rules during the survey, and we plan the crew and timing around them.',
      },
      {
        icon: 'route',
        title: 'Busy junctions',
        text: 'SAS Nagar Police list Airport Chowk, the Kumbra light point, YPS Chowk and the Phase 11 Jagatpura light point among the district’s accident black spots. We plan the truck’s route and timing with these junctions in mind.',
      },
      {
        icon: 'shield',
        title: 'Monsoon moves',
        text: 'Steady rain in late August 2025 left most roads in Mohali and Kharar waterlogged. On monsoon moves, we cover cartons and furniture with plastic sheets and keep the loading point as close to your door as we can.',
      },
      {
        icon: 'box',
        title: 'Summer heat',
        text: 'Summer temperatures in Mohali usually run between 30 and 40 °C and can reach 47 °C. Medicines, candles and electronics are best carried by you or loaded last, so they spend the least time in a hot truck.',
      },
      {
        icon: 'office',
        title: 'Industrial and IT estates',
        text: 'Office and factory moves in the Industrial Area phases and IT City often include machinery, server racks or stock. We visit these sites first, because loading bays, gate timings and security checks differ from one estate to the next.',
      },
    ],
  },

  extra: {
    id: 'chandigarh-to-mohali',
    toc: 'Chandigarh to Mohali',
    eyebrow: 'Local moves',
    title: (
      <>
        Shifting between <span className="hl">Chandigarh and Mohali</span>
      </>
    ),
    body: [
      <>
        Chandigarh and Mohali share a border, so a move between them is a local job, priced and planned like a shift
        within one city. Mohali’s sectors continue Chandigarh’s numbering, which helps with directions on the day:
        Phase 1 is Sector 55, Phase 4 is Sector 59 and Phase 7 is Sector 61.
      </>,
      <>
        Most of these moves are completed in a single day. The packing is the same as for a long-distance move, because
        a short trip still involves stairs, lifts and loading, which is where most damage happens. For a step-by-step
        guide, read our article on{' '}
        <AppLink href="/blog/packers-and-movers-chandigarh-to-mohali">moving from Chandigarh to Mohali</AppLink>.
      </>,
    ],
    points: [
      'Book parking for the truck at both buildings',
      'Check society move timings at both ends',
      'Keep keys, documents and valuables with you on the day',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Mohali</span>
      </>
    ),
    lead: 'People search most for moves from Mohali to Delhi and Noida, but we also move households to the hills and to cities across India. These are the road distances on the usual routes.',
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Pune', 'Bengaluru'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Mohali</span>
      </>
    ),
    lead: 'We do not publish a fixed price list, because two 2 BHK moves in the same sector can differ a lot in volume and access. These are the things that change the price.',
    items: [
      {
        title: 'Size of the home',
        text: 'A 1 BHK flat needs a small vehicle and a short day. A large house with a full kitchen and heavy furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Moves within Mohali, or to Chandigarh, Panchkula and Zirakpur, are priced as local jobs. Intercity moves, such as Mohali to Delhi at ${toDelhi} km by road, also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Floors and lift',
        text: 'Carrying goods down three floors of a walk-up takes longer than using a lift, and a long walk from the truck to the door adds time too.',
      },
      {
        title: 'Truck timing',
        text: 'On Airport Road, the peak-hour truck restriction can decide when we load. Society rules on move hours can do the same.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass or valuables are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Weekends, month-ends and the festive and wedding seasons are busier, so book one to two weeks ahead if your date falls then.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Mohali?',
      a: [
        'The price depends on the volume of goods, the floor and lift access at both ends, how much packing you need, the distance and your moving date. A local 1 BHK move within Mohali costs far less than a 3 BHK move to another state.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list of your items on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Do you have a fixed price list for house shifting in Mohali?',
      a: [
        'No. A fixed list cannot reflect the real differences between moves, such as a third-floor walk-up versus a flat with a lift, or a lightly furnished home versus one with heavy furniture. We quote each move in writing after a survey or a video call on WhatsApp.',
      ],
    },
    {
      q: 'Do you cover Phase 7, Phase 11 and the sectors around IT City?',
      a: [
        'Yes. We move homes and offices in every phase and sector of Mohali, including Phase 7 (Sector 61), Phase 11, Sectors 82, 82A and 83A around IT City, Aerocity and the villages within the city such as Sohana, Kumbra and Mataur.',
      ],
    },
    {
      q: 'Can a moving truck use Airport Road at any time?',
      a: [
        'No. Since 4 August 2025, heavy vehicles are barred on Airport Road (PR-7), between the Sector 66/82 junction and the Airport roundabout, from 8 to 11 am and from 5 to 8 pm. We schedule loading and unloading outside those hours for addresses on or near this road.',
      ],
    },
    {
      q: 'How long does a local move within Mohali take?',
      a: [
        'Most local moves within Mohali, or between Mohali and Chandigarh, are completed in a few hours to one day, depending on the size of the home and the floors involved. For large homes, packing can start a day early so that moving day is shorter.',
      ],
    },
    {
      q: 'Do you move households from Mohali to Delhi, Noida and other cities?',
      a: [
        `Yes. Mohali to Delhi is about ${toDelhi} km by road and Mohali to Noida about ${toNoida} km, and we also move families to Ludhiana, Shimla, Jaipur, Mumbai, Pune, Bengaluru and other cities. Long-distance moves get extra protective packing, an agreed delivery date and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Mohali?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. Both can be booked with your house shifting or on their own.',
      ],
    },
    {
      q: 'Do you have an office in Mohali?',
      a: [
        `Our head office is in Manimajra, Chandigarh, about ${fromOffice} km from Mohali by road, and we have a branch in Dhakoli, Zirakpur. Our crews cover all of Mohali from these offices.`,
      ],
    },
    {
      q: 'What should I tell my housing society before moving day?',
      a: [
        'Ask the society office about its rules for moves: whether you need a gate pass or an NOC, how to book the service lift, and the hours when trucks may enter. Tell us these during the survey so the crew arrives at a time the society allows.',
      ],
    },
  ],

  reviews: ['Neha Verma', 'Ritika Saini'],
  guides: [
    {
      href: '/blog/mohali-aerocity-and-zirakpur-high-rise-lift-booking-and-rwa-rules',
      label: 'Mohali Aerocity & Zirakpur high-rise moves: lift booking and RWA rules',
    },
    { href: '/blog/chandigarh-to-mohali-shifting-cost-for-1bhk-2bhk-and-3bhk', label: 'Chandigarh to Mohali Shifting Cost for 1BHK, 2BHK and 3BHK' },
    { href: '/students-and-pg-room-shifting-chandigarh-mohali', label: 'Students & PG Room Shifting in Chandigarh & Mohali' },
    { href: '/blog/packers-and-movers-in-mohali-pricing-process-tips', label: 'Packers and movers in Mohali: pricing, process and tips' },
    {
      href: '/blog/moving-to-mohali-here-everything-you-need-to-know-about-packers-and-movers',
      label: 'Moving to Mohali: what to know before you hire movers',
    },
    { href: '/blog/packers-and-movers-chandigarh-to-mohali', label: 'Moving from Chandigarh to Mohali' },
    {
      href: '/blog/moving-from-chandigarh-to-mohali-or-panchkula-what-you-need-to-know',
      label: 'Moving from Chandigarh to Mohali or Panchkula',
    },
  ],
  sources: [
    { label: 'Census 2011 urban population (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/' },
    { label: 'SAS Nagar district administration: history and tehsils', url: 'https://sasnagar.nic.in/history/' },
    { label: 'SAS Nagar Police: about the city and Knowledge City', url: 'https://sasnagar.punjabpolice.gov.in/about_sas_nagar.php' },
    { label: 'SAS Nagar Police: accident-prone areas', url: 'https://sasnagar.punjabpolice.gov.in/acc_pron_area.php' },
    {
      label: 'The Tribune: heavy vehicle entry restricted on Airport Road during peak hours',
      url: 'https://www.tribuneindia.com/news/chandigarh/heavy-vehicle-entry-restricted-on-airport-road-during-peak-hours',
    },
    { label: 'The Tribune: monsoon drainage problems in Dhakoli and Mohali', url: 'https://www.tribuneindia.com/news/chandigarh/drainage-woes-plague-dhakoli-peer-muchalla' },
    { label: 'GMADA local planning areas', url: 'https://www.gmada.gov.in/en/master-planslocal-planing-area/jda' },
    { label: 'Wikipedia: Mohali', url: 'https://en.wikipedia.org/wiki/Mohali' },
  ],
  updated: '2026-10-20',
};
