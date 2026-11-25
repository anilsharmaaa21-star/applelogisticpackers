import photo from '@/assets/images/locations/kinnaur.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

/* Road distances for Kinnaur are measured to Reckong Peo, the district headquarters. */
const geo = GEO.locations['/kinnaur'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toShimla = Math.round(geo.kmTo.Shimla);
const toDelhi = Math.round(geo.kmTo.Delhi);
const toLudhiana = Math.round(geo.kmTo.Ludhiana);

export const kinnaur: LocationContent = {
  path: '/kinnaur',
  name: 'Kinnaur',
  district: 'Kinnaur',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'AdministrativeArea',

  title: 'Packers and Movers in Kinnaur',
  description:
    'Packers and movers in Kinnaur for house, office, car and bike shifting in Reckong Peo, Kalpa, Sangla, Bhaba Nagar and along NH 5. Get a free written quote.',
  primaryKeyword: 'packers and movers in kinnaur',
  keywords: [
    'packers and movers kinnaur',
    'movers and packers kinnaur',
    'house shifting kinnaur',
    'home shifting services in kinnaur',
    'shifting services kinnaur',
    'office shifting kinnaur',
    'car transport kinnaur',
    'bike transport kinnaur',
    'kinnaur packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Kinnaur</span>
    </>
  ),
  kicker: `Kinnaur district, Himachal Pradesh · Reckong Peo is ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport across Kinnaur, from Reckong Peo and Kalpa to the Sangla valley, Bhaba Nagar and Pooh. One written quote, packing for a long mountain haul, and a plan built around NH 5.',
  highlights: [
    'Free survey by video call or visit',
    'Moves planned around NH 5 closures',
    'Written quote with no hidden charges',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Snow-covered Kinner Kailash range at dawn, with the snowy village of Kalpa below it',
    caption: 'Kinner Kailash range and Kalpa',
    author: 'Anubhav Agarwal (original), UnpetitproleX (edit)',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kinner_Kailash_Mountain_Range_(edited).jpg',
    position: '50% 60%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '84,121',
      note: 'Whole district; Kinnaur has no statutory town',
      source: { label: 'Kinnaur district administration', url: 'https://hpkinnaur.nic.in/demography/' },
    },
    {
      label: 'Area',
      value: '6,401 sq km',
      note: '13 people per sq km at the 2011 Census',
      source: { label: 'Kinnaur district administration', url: 'https://hpkinnaur.nic.in/demography/' },
    },
    {
      label: 'Elevation',
      value: '2,290 m',
      note: 'Reckong Peo; the district runs from about 1,500 m to over 6,000 m',
      source: { label: 'Wikipedia: Kinnaur district', url: 'https://en.wikipedia.org/wiki/Kinnaur_district' },
    },
    {
      label: 'Highway',
      value: 'NH 5',
      note: 'The Hindustan-Tibet Road, along the Sutlej to Shipki La',
      source: { label: 'Wikipedia: National Highway 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or office <span className="hl">in Kinnaur</span>
      </>
    ),
    body: [
      <>
        Kinnaur borders Tibet to the east. The district covers 6,401 sq km and had 84,121 people at the 2011 Census,
        with no statutory town; Reckong Peo, at about 2,290 m, is the headquarters and the largest market. The old
        Hindustan-Tibet Road, now NH 5, follows the Sutlej through the district to Shipki La. For packers and movers in
        Kinnaur, almost every move depends on that one road.
      </>,
      <>
        Kinnaur was opened to outsiders in 1989 and is known for its apples and chilgoza pine nuts. It also has large
        hydro projects: JSW Hydro Energy runs the 1,091 MW Karcham Wangtoo project and the 300 MW Baspa II project,
        SJVN’s Nathpa Jhakri station has its dam at Nathpa, and Bhaba Nagar was built to house staff of the Bhaba
        project. Nichar tehsil, which includes Bhaba Nagar, had the most people in 2011 (27,683), followed by Kalpa
        (19,190) and Sangla (14,042). A move here could be a family house in Kalpa, staff quarters in a project colony
        or a government office in Reckong Peo.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Reckong Peo by road, and every road distance on this page
        is measured to Reckong Peo; villages up the Sangla valley or in Pooh block are further. Our nearest office is
        the branch at Rampur Bushahr, on NH 5 on the way into Kinnaur. Book a free survey, or send a list, photos or a
        video of your goods on WhatsApp, and we send a written quote with no hidden charges.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing for a long mountain haul, for homes in Reckong Peo, Kalpa, the Sangla valley and the villages along NH 5, with unloading and unpacking at the other end.',
    '/office-shifting':
      'Government, bank and project offices moved with files and computers labelled by room, and timed around the state of the road.',
    '/warehouse-storage':
      'Short or long-term storage when a road closure or a late handover of quarters leaves your goods with nowhere to go.',
    '/car-transportation':
      'Car carrier transport between Kinnaur and the plains after a photo inspection at pickup, so you do not have to drive the mountain road yourself.',
    '/bike-transportation':
      'Bikes packed in foam, corrugated sheets and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Reckong Peo, the valleys and <span className="hl">the NH 5 villages</span>
      </>
    ),
    lead: 'We cover the whole district along NH 5 and its side roads, from Bhaba Nagar, Nathpa and Wangtoo to Reckong Peo, the Sangla valley, Pooh and Nako.',
    items: [
      'Reckong Peo',
      'Kalpa',
      'Powari',
      'Sangla',
      'Chhitkul',
      'Karcham',
      'Wangtoo',
      'Tapri',
      'Sholtu (Kinnaur)',
      'Nichar',
      'Bhaba Nagar',
      'Nathpa',
      'Nigulsari',
      'Moorang',
      'Pooh',
      'Nako',
      'Lippa',
      'Sumra',
      'Kaa',
      'Rali',
    ],
    source: { label: 'Kinnaur district administration', url: 'https://hpkinnaur.nic.in/' },
  },
  pins: [
    { pin: '172107', offices: ['Reckong Peo', 'Powari', 'Kothi', 'Pangi', 'Barang', 'Khawangi', 'Meber', 'Purbani'] },
    { pin: '172108', offices: ['Kalpa', 'Duni', 'Roghi'] },
    { pin: '172106', offices: ['Sangla', 'Chitkul (Chhitkul)', 'Batseri', 'Chansu', 'Kamroo', 'Rakchham'] },
    { pin: '172105', offices: ['Karcham', 'Brua', 'Kilba', 'Sapni', 'Shong'] },
    { pin: '172104', offices: ['Tapri', 'Wangtoo', 'Chagaon', 'Mirro', 'Panvi', 'Ramni', 'Urni', 'Yulla'] },
    { pin: '172103', offices: ['Nichar'] },
    { pin: '172115', offices: ['Bhaba Nagar', 'Nathpa', 'Bari', 'Ponda Solding', 'Sungra'] },
    { pin: '172109', offices: ['Moorang', 'Lippa', 'Jangi', 'Asrang', 'Charang', 'Kunnu', 'Thangi'] },
    { pin: '172111', offices: ['Pooh', 'Pooh Gaon', 'Nako', 'Sumra', 'Chango', 'Dubling', 'Gue', 'Namgia', 'Samdoo', 'Shalkhar'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Kinnaur</span>
      </>
    ),
    lead: 'One highway, long winters and monsoon landslides shape every Kinnaur move. We check the road before the truck leaves the plains and again before it enters the district.',
    items: [
      {
        icon: 'route',
        title: 'One road in',
        text: 'NH 5 is the only road into Kinnaur from the Shimla side, and officials told The Tribune in September 2023 that there is no alternate route. Nigulsari is one of 15 prioritised landslide-prone sites in the district. We keep the moving date flexible and confirm the road on the day.',
      },
      {
        icon: 'flag',
        title: 'Closures that last days',
        text: 'In September 2023 about 400 m of NH 5 at Nigulsari was washed away, and the road stayed shut for about 10 days before reopening one-way. A landslide at Nathpa then closed it for six more days. We build spare days into Kinnaur quotes and can store goods until the road opens.',
      },
      {
        icon: 'clock',
        title: 'Long winters',
        text: 'Winter in Kinnaur lasts from October to May. Buses are often suspended in winter and early spring, and the northern route from Manali through Kaza is closed for most of winter and spring. We check road conditions before every winter move, as the district advises.',
      },
      {
        icon: 'shield',
        title: 'Monsoon landslides',
        text: 'Monsoon rain from July to September ranges from moderate to heavy and causes landslides in parts of the district. On monsoon moves we wrap goods against rain, load them under cover where we can, and keep a spare day between loading and delivery.',
      },
      {
        icon: 'pin',
        title: 'Roads into the side valleys',
        text: 'The Karcham-Sangla-Chitkul road leaves NH 5 at Karcham for the Baspa valley, and the Border Roads Organisation began work on a 40 km Karcham-Chitkul section in 2024. For Sangla and Chhitkul we check the side road separately and size the vehicle to it.',
      },
      {
        icon: 'office',
        title: 'Hydro project colonies',
        text: 'Karcham Wangtoo has its dam at Karcham and its powerhouse at Wangtoo, Baspa II is on the Baspa river, and Bhaba Nagar was built for Bhaba project staff. For moves in or out of project housing, we ask about gate passes and the handover date at the survey.',
      },
    ],
  },

  extra: {
    id: 'permits',
    toc: 'Permits and ID',
    eyebrow: 'Near the border',
    title: (
      <>
        Permits and ID for <span className="hl">moves in Kinnaur</span>
      </>
    ),
    body: [
      <>
        The Kinnaur district website describes the area between the Inner Line and the international border as a
        Protected Area, which foreign nationals may enter only with a permit. Its tourism guide lists villages in Pooh
        block, such as Nako, Sumra and Kaa, among the places foreign groups may visit on a permit. The permit page also
        says that everyone in the notified area must carry valid identity papers, and that military sites are out of
        bounds.
      </>,
      <>
        The district pages do not say that Indian citizens need a permit, and we found no official source that says
        they do. In May 2025 the Ministry of Defence cleared tourism at Shipki La, Lepcha, Giu and Rani Kanda, with
        visitors required to show an Aadhaar card. Our crew and driver carry their ID on every Kinnaur job. If your
        move goes to Pooh block or close to the border, tell us at the survey, and we check the current rules with the
        district administration before we confirm the date.
      </>,
    ],
    points: [
      'Carry your Aadhaar or other photo ID on moving day',
      'Tell us if the address is in Pooh block or near the border',
      'Foreign nationals in the household should check permit rules first',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Kinnaur</span>
      </>
    ),
    lead: `Shimla is ${toShimla} km from Reckong Peo by road, and our Chandigarh office is ${fromOffice} km away. These are the road distances from Reckong Peo on the usual routes.`,
    destinations: ['Shimla', 'Dehradun', 'Ludhiana', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: 'All distances are measured by road from Reckong Peo, the district headquarters; villages up the Sangla valley or in Pooh block are further. A closure on NH 5 can hold a truck for days, so we confirm the delivery date in your quote and keep you updated if the road shuts.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Kinnaur</span>
      </>
    ),
    lead: 'A Kinnaur move is quoted after a survey or a video call, because the village, the side road and the season change the job as much as the size of the home. These are the things that change the price.',
    items: [
      {
        title: 'Where in Kinnaur',
        text: 'Reckong Peo and the villages on NH 5 are the simplest to reach. Sangla, Chhitkul, Pooh and Nako add distance and side roads, and sometimes a smaller vehicle.',
      },
      {
        title: 'Spare days',
        text: 'Because NH 5 has no alternate route, a long closure can keep a loaded truck waiting. Kinnaur quotes allow for this, and storage is available if the wait runs long.',
      },
      {
        title: 'Size of the home',
        text: 'Staff quarters with a few rooms need a small truck. A family house with heavy wooden furniture needs more space and more hands.',
      },
      {
        title: 'Distance',
        text: `Reckong Peo is ${fromOffice} km from our Manimajra office and ${toDelhi} km from Delhi by road. Long hauls cover fuel, tolls and the driver’s days on the road.`,
      },
      {
        title: 'Season',
        text: 'Summer runs from June to September, but the monsoon arrives in July and winter lasts from October to May, so each date is planned against the forecast.',
      },
      {
        title: 'Packing required',
        text: 'Long mountain roads shake a load more than a city move, so we recommend full packing for furniture and appliances. Wooden crates for glass or valuables are quoted separately.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Kinnaur?',
      a: [
        'The price depends on the village and how far it is from NH 5, the volume of goods, the packing, the season, and whether spare days are needed in case of road closures.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Which parts of Kinnaur do you cover?',
      a: [
        'The whole district, including Reckong Peo, Kalpa and Powari, the Sangla valley up to Chhitkul, Karcham, Wangtoo, Tapri and Sholtu, Bhaba Nagar and Nichar, and Moorang, Pooh and Nako. For distant villages we confirm access during the survey and give a written quote that covers the whole route.',
      ],
    },
    {
      q: 'Do Indian citizens need an Inner Line Permit to move goods in Kinnaur?',
      a: [
        'The Kinnaur district website says foreign nationals need a permit to enter the Protected Area between the Inner Line and the border, and that everyone in the notified area must carry valid ID. It does not say Indian citizens need a permit, and we found no official rule saying they do. Carry photo ID, and we check the current rules before any move into Pooh block.',
      ],
    },
    {
      q: 'What happens if NH 5 is closed on moving day?',
      a: [
        'We wait for the road to reopen. NH 5 has no alternate route into Kinnaur, and in 2023 closures lasted about 10 days at Nigulsari and six more at Nathpa. Your goods stay on the truck or in storage, we keep you updated, and we deliver once the road is open again.',
      ],
    },
    {
      q: 'How far is Kinnaur from Shimla, Chandigarh and Delhi?',
      a: [
        `Measured to Reckong Peo, the district headquarters, Shimla is about ${toShimla} km by road, our Manimajra office in Chandigarh ${fromOffice} km, Ludhiana ${toLudhiana} km and Delhi ${toDelhi} km. Villages in the Sangla valley or Pooh block are further. We move households on all these routes, with transit insurance available.`,
      ],
    },
    {
      q: 'Can you transport my car or bike to or from Kinnaur?',
      a: [
        'Yes. Cars go on open or closed car carriers after a photo inspection at pickup, which saves you a long drive on mountain roads, and bikes are packed in foam, corrugated sheets and stretch film. They can travel with your household goods or separately.',
      ],
    },
    {
      q: 'Do you have an office in Kinnaur?',
      a: [
        `No. Our nearest office is our branch at Rampur Bushahr, on NH 5 on the way into Kinnaur, and our head office is in Manimajra, Chandigarh, ${fromOffice} km from Reckong Peo. We survey by video call or in person, and the crew travels up with the vehicle on the agreed day.`,
      ],
    },
    {
      q: 'When is the best time to move to or from Kinnaur?',
      a: [
        'No month is free of risk. Winter lasts from October to May, with buses often suspended in winter and early spring, and monsoon rain from July to September brings landslides. We plan each move against the forecast and the state of NH 5, and keep the date flexible whatever the month.',
      ],
    },
    {
      q: 'Do you move staff at the hydro projects in Kinnaur?',
      a: [
        'Yes. We move households and offices at Karcham, Wangtoo, Nathpa and Bhaba Nagar, and for the Baspa II project. Tell us the colony’s gate and handover rules at the survey, and we time the loading to fit them. Storage is available if the handover and joining dates do not match.',
      ],
    },
  ],

  reviews: ['Kavita Arora', 'Priya Malhotra'],
  guides: [
    {
      href: '/blog/packers-and-movers-in-kinnaur-rates-and-challenges',
      label: 'Packers and Movers in Kinnaur: Rates and Challenges',
    },
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Challenges of a hill move: our Shimla guide',
    },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
    { href: '/blog/vehicle-transport-vs-self-driving-which-is-safer', label: 'Vehicle transport or driving yourself: which is safer' },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
  ],
  sources: [
    { label: 'Kinnaur district administration: demography', url: 'https://hpkinnaur.nic.in/demography/' },
    { label: 'Kinnaur district administration: home page and blocks', url: 'https://hpkinnaur.nic.in/' },
    { label: 'Kinnaur district administration: about the district', url: 'https://hpkinnaur.nic.in/about-district/' },
    { label: 'Kinnaur district administration: how to reach', url: 'https://hpkinnaur.nic.in/how-to-reach/' },
    { label: 'Kinnaur district administration: protected area and permits', url: 'https://hpkinnaur.nic.in/?p=25980' },
    { label: 'Kinnaur district administration: tourism guide', url: 'https://hpkinnaur.nic.in/tourism-guide/' },
    { label: 'Kinnaur tehsils, Census 2011 (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/admin/034__kinnaur/' },
    { label: 'Wikipedia: Kinnaur district', url: 'https://en.wikipedia.org/wiki/Kinnaur_district' },
    { label: 'Wikipedia: Reckong Peo', url: 'https://en.wikipedia.org/wiki/Reckong_Peo' },
    { label: 'Wikipedia: National Highway 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: Karcham Wangtoo Hydroelectric Plant', url: 'https://en.wikipedia.org/wiki/Karcham_Wangtoo_Hydroelectric_Plant' },
    { label: 'Wikipedia: Bhaba Nagar', url: 'https://en.wikipedia.org/wiki/Bhaba_Nagar' },
    { label: 'JSW Energy: hydro compliance report', url: 'https://www.jswenergy.in/wp-content/uploads/2026/02/Hydro-Compliance-Mar25-compressed.pdf' },
    { label: 'SJVN: Nathpa Jhakri Hydro Power Station', url: 'https://sjvn.nic.in/en/nathpa-jhakri-hydro-power-station' },
    {
      label: 'The Tribune: road sinks near Nigulsari, no alternate route to Kinnaur',
      url: 'https://www.tribuneindia.com/news/himachal/vehicular-movement-on-kunnaur-spiti-road-stopped-after-150-meters-road-sinks-near-negulsari-542468/amp',
    },
    {
      label: 'The Tribune: road link to Kinnaur via NH 5 restored after 10 days',
      url: 'https://www.tribuneindia.com/news/himachal/road-connectivity-to-kinnaur-via-nh-5-restored-after-10-days-545298/amp',
    },
    {
      label: 'The Tribune: Tibet road opens to traffic after six days',
      url: 'https://www.tribuneindia.com/news/himachal/tibet-road-opens-to-traffic-after-six-days-558935',
    },
    {
      label: 'The Tribune: Kinnaur cut off after landslip at Negulsari',
      url: 'https://www.tribuneindia.com/news/himachal/kinnaur-cut-off-after-landslip-at-negulsari/amp',
    },
    {
      label: 'The Tribune: tourism allowed in Kinnaur villages on the China border',
      url: 'https://www.tribuneindia.com/news/himachal/centre-allows-tourism-activities-in-kinnaur-villages-on-china-border/amp',
    },
  ],
  updated: '2026-10-20',
};
