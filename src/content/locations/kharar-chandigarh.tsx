import photo from '@/assets/images/locations/kharar-chandigarh.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/kharar-chandigarh'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const km = {
  delhi: Math.round(geo.kmTo.Delhi),
  ludhiana: Math.round(geo.kmTo.Ludhiana),
  amritsar: Math.round(geo.kmTo.Amritsar),
  mohali: Math.round(geo.kmToLocation['/mohali']),
};

export const kharar: LocationContent = {
  path: '/kharar-chandigarh',
  name: 'Kharar',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Tricity',
  placeType: 'City',

  title: 'Packers and Movers in Kharar, Punjab',
  description:
    'Packers and movers in Kharar for house, student, office, car and bike shifting in Sunny Enclave, Shivalik City and Landran. Get a free written quote today.',
  primaryKeyword: 'packers and movers in kharar',
  keywords: [
    'packers and movers kharar',
    'packers and movers kharar price',
    'packers and movers kharar punjab',
    'packers and movers in kharar punjab',
    'movers and packers kharar',
    'movers and packers kharar rates',
    'movers and packers sunny enclave kharar',
    'kharar movers and packers reviews',
    'best packers and movers kharar',
    'packers and movers cost',
    'how much does packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Kharar</span>
    </>
  ),
  kicker: `SAS Nagar (Mohali), Punjab · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, student moves, office moves, storage, and car and bike transport across Kharar, from Sunny Enclave and Shivalik City to Landran and Gharuan. We plan each move around the flyover, the Kharar-Landran road and the monsoon.',
  highlights: [
    'Free survey anywhere in Kharar',
    'Small moves for students and staff',
    'Monsoon plan for the Kharar-Landran road',
    'Car and bike transport',
  ],
  photo: {
    image: photo,
    alt: 'A truck, cars and roadside shops on the Kharar-Banur highway at Landran',
    caption: 'Kharar-Banur highway at Landran',
    author: 'Biswarup Ganguly',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kharar_Banur_Highway_-_Landran_-_Mohali_2016-08-06_8121.JPG',
    position: '50% 55%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '74,460',
      note: 'Kharar Municipal Council, up from 42,289 in 2001',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/punjab/' },
    },
    {
      label: 'Kharar tehsil (2011)',
      value: '3,29,763',
      note: '1,67,209 of them in rural areas',
      source: { label: 'District administration', url: 'https://sasnagar.nic.in/tehsil/' },
    },
    {
      label: 'Railway station',
      value: 'KARR',
      note: 'Kharar, on the Chandigarh-Mohali-Morinda line',
      source: {
        label: 'Northern Railway station list',
        url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
      },
    },
    {
      label: 'Highway to Himachal',
      value: 'NH 205',
      note: 'Starts at Kharar and runs 183 km via Ropar and Kiratpur Sahib to Swarghat',
      source: { label: 'Wikipedia: NH 205', url: 'https://en.wikipedia.org/wiki/National_Highway_205_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        House and office shifting <span className="hl">in Kharar</span>
      </>
    ),
    body: [
      <>
        Kharar is one of the three tehsils, with Mohali and Dera Bassi, that formed Sahibzada Ajit Singh Nagar district
        in 2006, and the district administration lists it among the district’s important townships. It lies {km.mohali}{' '}
        km by road from Mohali, and it is one of the six Local Planning Areas in GMADA’s Greater Mohali Region.
      </>,
      <>
        The town has grown quickly. The Kharar Municipal Council area had 42,289 residents in 2001 and 74,460 in 2011,
        and Kharar tehsil counted 3,29,763 people, just over half of them in rural areas. Kharar block, with 138
        villages, is the district’s largest administrative unit.
      </>,
      <>
        Kharar is on NH 5 between Ludhiana and Mohali, NH 205 starts here for Ropar and Kiratpur Sahib, and NH 205A runs
        40 km through Banur to Tepla. NHAI’s flyover and elevated road from Balongi to the Khanpur T-point carries traffic between
        Mohali and Kharar. Chandigarh University’s main campus at Gharuan, and colleges at Landran, Jhanjheri, Sahauran
        and Tangori, bring students and staff to the area. VR Punjab Mall, formerly North Country Mall, is in Kharar
        too. The town’s PIN code is 140301, and vehicles registered here carry the PB-27 code.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Kharar by road. We come out for a free pre-move survey, then
        pack and move flats and houses, single rooms for students, shops and offices, and cars and bikes to other
        cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Flats in Sunny Enclave, Shivalik City and the Gillco societies, and houses in Kharar town and the villages around it, packed room by room.',
    '/office-shifting':
      'Shops, showrooms and offices in Kharar town and along the highways, moved after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage between leases, or for students between one term’s room and the next.',
    '/car-transportation':
      'Car carriers from Kharar onto NH 5 towards Ludhiana or back through Mohali, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent home with a student’s room or on their own.',
  },

  localities: {
    title: (
      <>
        Areas of <span className="hl">Kharar</span> we cover
      </>
    ),
    lead: 'We cover Kharar town, the societies along the Kharar-Landran road and the villages and campuses around them. In the PIN table, note that India Post files the main Kharar office under Rupnagar district.',
    items: [
      'Kharar town',
      'Sunny Enclave',
      'Khanpur',
      'Desu Majra',
      'Balongi',
      'Shivalik City',
      'Shivalik Enclave',
      'Gillco Valley (Sector 127)',
      'Gillco Palms (Sector 115)',
      'Sante Majra',
      'Bhago Majra',
      'Landran',
      'Jhanjheri',
      'Sahauran',
      'Gharuan',
      'Mamupur',
      'Sawara',
      'Tangori',
      'Kharar-Banur road',
    ],
    source: { label: 'SAS Nagar Police and The Tribune', url: 'https://sasnagar.punjabpolice.gov.in/acc_pron_area.php' },
  },
  pins: [
    {
      pin: '140301',
      offices: ['Kharar (Rupnagar)', 'T.C.Kharar', 'Cholta Khurd', 'Daun Majra', 'Jandpur', 'Naya Shehar', 'Palheri', 'Radiala', 'Roorkee Pukhta', 'Tewar'],
    },
    { pin: '140307', offices: ['Landran', 'Bhago Majra', 'Jhanjeri', 'Chudiala Sudan', 'Geega Majra', 'Machhlikalan', 'Majatri', 'Rasanheri'] },
    { pin: '140413', offices: ['Gharuan', 'Bajheri', 'Bassian Brahman', 'Garangan', 'Marauli Kalan', 'Sakrulapur'] },
    { pin: '160055', offices: ['Balongi'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Kharar</span>
      </>
    ),
    lead: 'The flyover, the Kharar-Landran road and a few busy junctions shape how a Kharar move is planned. We look at each during the survey.',
    items: [
      {
        icon: 'shield',
        title: 'Kharar-Landran road after rain',
        text: 'After rain in August 2025, the 100 m between the gates of Gillco Valley (Sector 127) and Gillco Palms (Sector 115) took 15 to 20 minutes to drive, and in September the deputy commissioner ordered NHAI to repair the road after its drain overflowed. For homes on this road, we avoid moving straight after heavy rain.',
      },
      {
        icon: 'route',
        title: 'The Mohali-Kharar flyover',
        text: 'The NHAI road from the Balongi light point to the Khanpur T-point mixes elevated and surface sections, with flyovers from Balongi to Sunny Enclave and from the BSNL building to Khanpur. The speed limit is 40 km/h. For Sunny Enclave and Khanpur addresses, we plan where the truck comes down to the surface road.',
      },
      {
        icon: 'flag',
        title: 'Accident black spots',
        text: 'SAS Nagar Police list the Kharar bus stand, the front of Kharar hospital, the Khanpur and Desu Majra turns, the Sante Majra and Jhanjheri bus stops and the Sahauran turn among the district’s black spots. We avoid parking or turning a loaded truck at these points.',
      },
      {
        icon: 'home',
        title: 'Village homes',
        text: 'Kharar block, the district’s largest administrative unit, has 138 villages, and just over half of Kharar tehsil’s people live in rural areas. For a village house we check the approach at the survey, and if the lane is tight for a big truck we use a smaller vehicle for the last stretch.',
      },
      {
        icon: 'truck',
        title: 'The road to Ropar and Himachal',
        text: 'NH 205 begins at Kharar and runs 183 km through Ropar and Kiratpur Sahib to Swarghat; its Kharar-Swarghat section was formerly NH 21. Moves to Ropar, Kiratpur Sahib and on into Himachal can leave Kharar directly on this highway.',
      },
      {
        icon: 'clock',
        title: 'Summer heat and monsoon rain',
        text: 'In nearby Chandigarh, May is the hottest month, with a mean daily maximum of 38.6 °C, and July and August are the wettest, at about 276 mm and 273 mm. We load early on summer days and plan monsoon moves with a back-up date.',
      },
    ],
  },

  extra: {
    id: 'student-moves',
    toc: 'Student moves',
    eyebrow: 'Campus moves',
    title: (
      <>
        Moving students and staff <span className="hl">around Kharar’s campuses</span>
      </>
    ),
    body: [
      <>
        Chandigarh University’s main campus is at Gharuan, on the Chandigarh-Ludhiana highway, and had 37,683 students as
        of fall 2025. Rayat Bahra University is at Sahauran, Chandigarh Group of Colleges has campuses at Landran and
        Jhanjheri, and Shaheed Udham Singh College is at Tangori. A student’s move is usually small: books, clothes, a
        laptop, a mattress and perhaps a bike.
      </>,
      <>
        We size the vehicle to the load, so a single room goes in a tempo without paying for a full truck, and we pack it
        as carefully as a house: books in strong cartons, electronics in bubble wrap and foam, the bike in foam,
        corrugated sheets and stretch film. If you leave at the end of a term and come back to a new room later,
        short-term storage holds your things in between. Sending a bike to another state? Read our guide on{' '}
        <AppLink href="/blog/how-to-safely-transport-your-car-or-bike-to-another-city">
          transporting a car or bike to another city
        </AppLink>
        .
      </>,
    ],
    points: [
      'Book a tempo for a single room or a few items',
      'Carry your laptop, documents and ID yourself',
      'Ask about storage between terms',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Kharar</span>
      </>
    ),
    lead: 'Kharar is on NH 5 towards Ludhiana and at the start of NH 205 towards Ropar, so Punjab and Himachal routes begin on its doorstep. These are the road distances on the usual routes.',
    destinations: ['Ludhiana', 'Amritsar', 'Jammu', 'Shimla', 'Manali', 'Dehradun', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Mumbai', 'Bengaluru'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Kharar</span>
      </>
    ),
    lead: 'A student’s room and a 3 BHK in Shivalik City are very different jobs, so we quote each one in writing. These are the factors that set the price.',
    items: [
      {
        title: 'Size of the load',
        text: 'A single room or a 1 BHK fits a tempo and a short day. A full house with heavy furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Kharar to Mohali (${km.mohali} km) or Chandigarh is a local move. Kharar to Ludhiana is ${km.ludhiana} km and Kharar to Delhi ${km.delhi} km by road, and intercity quotes add fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Floors and lift',
        text: 'A society flat with a booked service lift loads quickly. A walk-up builder floor, or a long carry from the gate, takes longer.',
      },
      {
        title: 'Road and weather',
        text: 'If the Kharar-Landran road is waterlogged on your date, loading can take longer or move to another day, so a flexible date helps in the monsoon.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only fragile things and electronics. Wooden crates for glass or valuables are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Weekends, month-ends and the festive and wedding seasons are busier, so book ahead if your date falls then.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Kharar?',
      a: [
        'Rates depend on the volume of goods, the floors and lift at both ends, the packing you need, the distance and the date. Moving a student’s room to Mohali costs a small part of what a 3 BHK move to Delhi does.',
        `We send a written quotation with no hidden charges after a free survey, or after you share a list or video of your goods on WhatsApp. Call ${SITE.phone.display} to start.`,
      ],
    },
    {
      q: 'Do you cover Sunny Enclave, Shivalik City and the Gillco societies?',
      a: [
        'Yes. We work across Kharar, including Sunny Enclave, Khanpur, Desu Majra, Shivalik City, Shivalik Enclave, Gillco Valley (Sector 127), Gillco Palms (Sector 115), Sante Majra and Kharar town, and out to Landran, Jhanjheri, Sahauran, Gharuan and the villages of Kharar block.',
      ],
    },
    {
      q: 'Does the Kharar-Landran road flood in the monsoon?',
      a: [
        'Parts of it have. After rain in August 2025, the stretch near Shivalik City was waterlogged and the 100 m between the Gillco Valley and Gillco Palms gates took 15 to 20 minutes to cross. In September 2025 the deputy commissioner told NHAI to repair it. We check the road before a monsoon move and keep a back-up slot.',
      ],
    },
    {
      q: 'Do you move students near Chandigarh University and the Landran colleges?',
      a: [
        'Yes. We move single rooms and small loads for students and staff at Chandigarh University in Gharuan, the Chandigarh Group of Colleges at Landran and Jhanjheri, Rayat Bahra University at Sahauran and other colleges nearby, in a tempo sized to the load. A bike can travel with the room.',
      ],
    },
    {
      q: 'Is Kharar part of Chandigarh?',
      a: [
        `No. Kharar is a municipal council town in Punjab’s Sahibzada Ajit Singh Nagar (Mohali) district, and one of the three tehsils the district was formed from in 2006. It is about ${km.mohali} km by road from Mohali, and our head office in Manimajra, Chandigarh, is about ${fromOffice} km away.`,
      ],
    },
    {
      q: 'Can you move my household from Kharar to Ludhiana, Delhi or other cities?',
      a: [
        `Yes. Kharar is about ${km.ludhiana} km from Ludhiana, ${km.amritsar} km from Amritsar and ${km.delhi} km from Delhi by road. We move families to these and other cities across India, with extra packing for long trips, updates on the way and optional transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Kharar?',
      a: [
        'Yes. Cars go on open or closed car carriers after a photo inspection at pickup, and bikes and scooters are packed in foam, corrugated sheets and stretch film. You can send them with your household goods or on their own.',
      ],
    },
    {
      q: 'Do you have an office in Kharar?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, about ${fromOffice} km from Kharar by road, and we have a branch in Dhakoli, Zirakpur. Our crews come to Kharar from these offices for surveys and moves, and the survey is free wherever you live in the town or the villages around it.`,
      ],
    },
    {
      q: 'Where can I read reviews of your moving service?',
      a: [
        'We are rated 4.9 on Google by more than 135 customers, and some of their reviews appear on this page. You can read the rest on our Google listing, and we will answer any questions about how a move works before you book.',
      ],
    },
  ],

  reviews: ['Ritika Saini', 'Vikas Mehta'],
  guides: [
    {
      href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city',
      label: 'How to transport a car or bike to another city safely',
    },
    {
      href: '/blog/how-to-shift-household-items-from-one-city-to-another-in-chandigarh',
      label: 'Shifting household goods from one city to another',
    },
    { href: '/blog/vehicle-transport-vs-self-driving-which-is-safer', label: 'Vehicle transport or driving yourself: which is safer?' },
    {
      href: '/blog/5-tips-to-reduce-moving-expenses-when-using-packers-and-movers-chandigarh',
      label: '5 tips to reduce moving costs',
    },
  ],
  sources: [
    { label: 'Census 2001 and 2011 urban population, Punjab (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/' },
    { label: 'SAS Nagar district administration: history', url: 'https://sasnagar.nic.in/history/' },
    { label: 'SAS Nagar district administration: tehsils', url: 'https://sasnagar.nic.in/tehsil/' },
    {
      label: 'GMADA: Revised Master Plan Zirakpur (Greater Mohali Region planning areas)',
      url: 'https://gmada.gov.in/sites/default/files/documents/Zirakpur_rpt_2011.pdf',
    },
    { label: 'Wikipedia: Kharar', url: 'https://en.wikipedia.org/wiki/Kharar,_SAS_Nagar' },
    { label: 'Wikipedia: Chandigarh University', url: 'https://en.wikipedia.org/wiki/Chandigarh_University' },
    { label: 'Wikipedia: National Highway 5 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: National Highway 205 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_205_(India)' },
    { label: 'Wikipedia: National Highway 205A (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_205A_(India)' },
    {
      label: 'Northern Railway station list',
      url: 'https://nr.indianrailways.gov.in/uploads/files/1624966569958-Station%20name%202021-Model.pdf',
    },
    {
      label: 'The Tribune: NHAI redesigns Mohali-Kharar flyover (2016)',
      url: 'https://www.tribuneindia.com/news/archive/features/nhai-redesigns-mohali-kharar-flyover-266217',
    },
    {
      label: 'The Tribune: another flyover stretch opens to public (December 2020)',
      url: 'https://www.tribuneindia.com/news/chandigarh/another-stretch-opens-to-public-183666',
    },
    {
      label: 'The Tribune: broken, waterlogged Kharar-Landran road (August 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/broken-waterlogged-kharar-landran-road-leaves-commuters-frustrated',
    },
    {
      label: 'The Tribune: DC orders NHAI to repair Kharar-Landran road (September 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/immediately-repair-kharar-landran-road-to-ensure-smooth-traffic-flow-dc-to-nhai-officials',
    },
    { label: 'SAS Nagar Police: accident-prone areas', url: 'https://sasnagar.punjabpolice.gov.in/acc_pron_area.php' },
    { label: 'Wikipedia: Chandigarh (climate)', url: 'https://en.wikipedia.org/wiki/Chandigarh' },
  ],
  updated: '2026-10-20',
};
