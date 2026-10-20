import photo from '@/assets/images/locations/baltana.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/baltana'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const km = {
  delhi: Math.round(geo.kmTo.Delhi),
  dehradun: Math.round(geo.kmTo.Dehradun),
  jaipur: Math.round(geo.kmTo.Jaipur),
  dhakoli: Math.round(geo.kmToLocation['/dhakoli-zirakpur']),
  panchkula: Math.round(geo.kmToLocation['/panchkula']),
};

export const baltana: LocationContent = {
  path: '/baltana',
  name: 'Baltana',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Tricity',
  placeType: 'Place',

  title: 'Packers and Movers in Baltana, Zirakpur',
  description: `Packers and movers in Baltana, Zirakpur for house shifting, small moves, car and bike transport. Our Dhakoli branch is ${km.dhakoli} km away. Get a free quote.`,
  primaryKeyword: 'packers and movers in baltana',
  keywords: [
    'packers and movers baltana',
    'movers and packers baltana',
    'packers and movers charge',
    'packers and movers process',
    'movers and packers price',
    'movers and packers for few items',
    'do movers and packers pack for you',
  ],

  h1: (
    <>
      Packers and Movers in <span>Baltana</span>, Zirakpur
    </>
  ),
  kicker: `Zirakpur, SAS Nagar, Punjab · ${fromOffice} km from our Manimajra office`,
  lead: `House shifting, small moves of a few items, storage, and car and bike transport from every colony in Baltana. Our Dhakoli branch office is ${km.dhakoli} km away, and we plan each move around the Sukhna Choe and the Baltana bridge.`,
  highlights: [
    `Dhakoli branch office ${km.dhakoli} km away`,
    'Single rooms and a few items',
    'Monsoon plan for the Baltana bridge',
    'Free survey and written quote',
  ],
  photo: {
    image: photo,
    alt: 'Aerial view of Baltana’s houses beside the Zirakpur-Panchkula-Kalka highway',
    caption: 'Baltana and the Zirakpur-Panchkula-Kalka highway from the air',
    author: 'Biswarup Ganguly',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Baltana_-_Zirakpur-Panchkula-Kalka_Highway_-_Aerial_View_-_Mohali_2016-08-04_5856.JPG',
    position: '50% 50%',
  },

  facts: [
    {
      label: 'Zirakpur sectors',
      value: '1 and 3',
      note: 'Baltana’s colonies are listed under these sectors of Zirakpur',
      source: { label: 'Wikipedia: Zirakpur', url: 'https://en.wikipedia.org/wiki/Zirakpur' },
    },
    {
      label: 'PIN code',
      value: '140604',
      note: 'India Post sub post office: Baltana',
      source: { label: 'India Post', url: 'https://www.indiapost.gov.in/' },
    },
    {
      label: 'Zirakpur MC (2011)',
      value: '95,553',
      note: 'Whole municipal council, which includes Baltana; Baltana has no separate Census figure',
      source: {
        label: 'Census 2011 via citypopulation.de',
        url: 'https://www.citypopulation.de/en/india/punjab/sahibzada_ajit_singh_naga/0341714000__zirakpur/',
      },
    },
    {
      label: 'New choe bridge',
      value: '100 m',
      note: 'High-level bridge over the Sukhna Choe; work began on 14 May 2025',
      source: {
        label: 'The Tribune',
        url: 'https://www.tribuneindia.com/news/chandigarh/punjab-local-government-minister-pays-surprise-visit-to-zirakpurs-baltana-inspects-sukhna-choe/amp',
      },
    },
  ],

  intro: {
    title: (
      <>
        House shifting and local moves <span className="hl">in Baltana</span>
      </>
    ),
    body: [
      <>
        Baltana was a village that grew as Chandigarh and Panchkula expanded towards it, and it is now part of
        Zirakpur town. Its colonies, from Tribune Colony and Ravindra Enclave to Kalgidhar Enclave and Saini Vihar, are
        listed under Zirakpur’s Sectors 1 and 3. The Zirakpur Municipal Council, now divided into 16 sectors and 31
        wards, counted 95,553 people in 2011 (2011 boundaries). That figure covers the whole town; Baltana has no
        separate Census count of its own, though it has its own post office, PIN 140604.
      </>,
      <>
        The Baltana-Panchkula road is the only major road between Baltana and Panchkula, and office-goers, school
        buses and traders use it every day. It crosses the Sukhna Choe on the Baltana bridge. The choe carries excess
        storm water from Sukhna Lake through Kishangarh, Daria and Makhanmajra, enters Baltana, and flows on to
        Bhankharpur and into the Ghaggar, which is why the monsoon matters so much to anyone moving here. A new
        Zirakpur-Panchkula bypass, for which NHAI invited bids in November 2024, is routed through Peer Muchalla,
        Sanoli, Gazipur and Nagla to give Himachal-bound traffic a way around the town.
      </>,
      <>
        Our branch office in Dhakoli is {km.dhakoli} km from Baltana by road, and our head office in Manimajra is{' '}
        {fromOffice} km away, so a surveyor can come for a free pre-move survey at a time that suits you. We move whole
        houses, a single room or just a few items, and we also store goods and send cars and bikes to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Houses and floors in every Baltana colony, packed room by room, with a vehicle sized to the load, from a tempo up to a full-size truck.',
    '/office-shifting':
      'Shops and small offices in Baltana and along the Baltana-Panchkula road, moved after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage when you have to clear a house before the next one is ready, or when rain delays a move.',
    '/car-transportation':
      'Open or closed car carriers from Baltana to any city in India, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your goods or as a single item.',
  },

  localities: {
    title: (
      <>
        Colonies of <span className="hl">Baltana</span> we cover
      </>
    ),
    lead: 'We move homes from every colony in Baltana and from the neighbouring parts of Zirakpur. These are some of them.',
    items: [
      'Tribune Colony',
      'Ravindra Enclave',
      'Anand Vihar',
      'Shiv Enclave',
      'Ekta Vihar',
      'Govind Vihar',
      'Kalgidhar Enclave',
      'Saini Vihar',
      'Ram Leela Ground area',
      'Baltana-Panchkula Road',
      'Dhakoli',
      'Peer Muchalla',
      'Gazipur',
    ],
    source: { label: 'Wikipedia: Zirakpur (sector and colony list)', url: 'https://en.wikipedia.org/wiki/Zirakpur' },
  },
  pins: [{ pin: '140604', offices: ['Baltana'] }],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Baltana</span>
      </>
    ),
    lead: 'The Sukhna Choe and the busy highway through Zirakpur decide most of the planning for a Baltana move, especially from July to September.',
    items: [
      {
        icon: 'shield',
        title: 'When the choe overflows',
        text: 'In early September 2025 the Sukhna Choe flowed over the Baltana bridge through the day, cutting access on both sides, and the Baltana police post stood in about four feet of water. If your home is near the choe, we watch the forecast with you and move the date if the water is up.',
      },
      {
        icon: 'flag',
        title: 'Bridge closures',
        text: 'When extra water is released from the Sukhna headworks, the Mohali administration can close the Baltana bridge to traffic as a precaution, as it did on 1 September 2025. We check the bridge on the morning of the move, and if it is shut we go round through Zirakpur.',
      },
      {
        icon: 'route',
        title: 'Highway under water',
        text: 'During heavy rain in September 2025 the Chandigarh-Ambala highway in Zirakpur was under about a foot of water, and most roads in Zirakpur and Dera Bassi were flooded, which nearly halted traffic. On days like that we hold long-distance departures until the road clears.',
      },
      {
        icon: 'clock',
        title: 'Highway jams',
        text: 'In September 2025 the local MLA took up the frequent traffic jams on the Chandigarh-Ambala highway through Zirakpur with the police. We schedule intercity trucks to leave Baltana before the morning rush or after the evening one, so they spend less time stuck in town.',
      },
      {
        icon: 'box',
        title: 'Summer heat',
        text: 'Neighbouring Chandigarh sees summer highs of about 35 to 39 °C from April to June, and most of its roughly 1,038 mm of yearly rain falls in July and August. In summer we load heat-sensitive items last and suggest you carry medicines and electronics yourself.',
      },
      {
        icon: 'truck',
        title: 'Three highways close by',
        text: 'Three highways meet in Zirakpur: NH 5 to Shimla, the Ambala-Chandigarh highway to Ambala and NH 7 to Patiala. From Baltana we pick the highway by destination and time the departure around the town’s traffic.',
      },
    ],
  },

  extra: {
    id: 'baltana-bridge',
    toc: 'The Baltana bridge',
    eyebrow: 'Monsoon moves',
    title: (
      <>
        The Baltana bridge and <span className="hl">the Sukhna Choe</span>
      </>
    ),
    body: [
      <>
        For any move between Baltana and Panchkula, the Baltana bridge is the crossing that counts. After rain in August
        2024 it lost its railings and had potholes 3 to 4 ft deep at both ends, only a year after it had been repaired,
        and commuters were crossing slowly.
      </>,
      <>
        On 14 May 2025 the Punjab government began building a 100-metre high-level bridge to replace the causeway, a job
        expected to take about a year. Residents say the area near the choe floods every monsoon, including the police
        post, the MC park and the crematorium, and that encroachments along the rivulet have grown over the years.
      </>,
      <>
        We plan monsoon moves in Baltana with the choe in mind, and we confirm the state of the crossing before sending a
        loaded truck over it. A few simple steps on your side help too.
      </>,
    ],
    points: [
      'Keep a back-up date if you move in late August or September',
      'Lift goods off the floor in rooms near the choe before moving day',
      'Keep documents and valuables in a waterproof bag with you',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Baltana</span>
      </>
    ),
    lead: 'Long-distance moves from Baltana leave through Zirakpur, on the expressway towards Delhi, NH 7 towards Patiala or NH 5 towards the hills. These are the road distances on the usual routes.',
    destinations: ['Shimla', 'Ludhiana', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Jammu', 'Manali', 'Pune', 'Hyderabad'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Baltana</span>
      </>
    ),
    lead: 'From a few items to a full house, the price follows the load and the route. These are the things that change it.',
    items: [
      {
        title: 'How much you move',
        text: 'A few items or a single room fit a tempo, and a full house with heavy furniture needs a bigger truck and crew. You pay for the vehicle and the labour the job actually needs.',
      },
      {
        title: 'Distance',
        text: `Baltana to Panchkula (${km.panchkula} km), Dhakoli or Chandigarh is a local job. Baltana to Delhi is ${km.delhi} km by road, and an intercity quote adds fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Stairs and carrying',
        text: 'Upper floors without a lift, and a long carry from where the truck can stop to your door, add time and hands.',
      },
      {
        title: 'Monsoon timing',
        text: 'If the bridge is shut or the highway is flooded on your date, we move the job to the next suitable day. A flexible date in the wet months keeps the plan simple.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile things. If you pack the clothes and books yourself, we pack the rest.',
      },
      {
        title: 'Moving date',
        text: 'Weekends, month-ends and the festive and wedding seasons fill up first, so book one to two weeks ahead for those dates.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Baltana?',
      a: [
        'The cost depends on what you are moving, the stairs and access at both ends, the packing you need, the distance and the date. Moving a few items to Panchkula costs much less than moving a full house to Delhi.',
        `After a free survey, or a list or video on WhatsApp, we send a written quotation with no hidden charges. Call ${SITE.phone.display} to arrange it.`,
      ],
    },
    {
      q: 'Can you move just a few items from Baltana?',
      a: [
        'Yes. We move single rooms and a few items, such as a fridge, a bed and some cartons, in a tempo or mini truck sized to the load. The items are packed the same way as on a full house move, with bubble wrap, foam sheets and stretch film.',
      ],
    },
    {
      q: 'Do the packers pack everything for me?',
      a: [
        'Yes, if you want them to. The crew can pack the whole home, including the kitchen, clothes and electronics, in bubble wrap, foam sheets, packing paper and strong cartons, or pack only the fragile items while you do the rest. Tell us at the survey which you prefer.',
      ],
    },
    {
      q: 'Which colonies in Baltana do you cover?',
      a: [
        'All of them, including Tribune Colony, Ravindra Enclave, Anand Vihar, Shiv Enclave, Ekta Vihar, Govind Vihar, Kalgidhar Enclave, Saini Vihar, the Ram Leela Ground area and the Baltana-Panchkula road, as well as neighbouring Dhakoli, Peer Muchalla and Gazipur. If your colony is not named here, ask anyway, because we cover the whole of Baltana.',
      ],
    },
    {
      q: 'What if the Baltana bridge is closed on my moving day?',
      a: [
        'The bridge can be shut as a precaution when extra water is released from the Sukhna headworks, as it was on 1 September 2025. We check it on the morning of the move. If it is closed we take another route through Zirakpur, and if the roads themselves are flooded we agree a new date with you.',
      ],
    },
    {
      q: 'Do you have an office near Baltana?',
      a: [
        `Yes. Our branch office is in Dhakoli, at SCO No. 6, Sushma Square Road, about ${km.dhakoli} km from Baltana by road. Our head office is in Manimajra, Chandigarh, about ${fromOffice} km away. We do not have a separate office in Baltana itself.`,
      ],
    },
    {
      q: 'How do you handle a move from Baltana to Panchkula?',
      a: [
        `As a short local job. Panchkula is about ${km.panchkula} km away by road, usually over the Baltana bridge on the Baltana-Panchkula road, and most such moves are finished in a day. In the monsoon we check the bridge first and go through Zirakpur if it is closed.`,
      ],
    },
    {
      q: 'Can you move my household from Baltana to Delhi or another city?',
      a: [
        `Yes. Baltana to Delhi is about ${km.delhi} km by road, Dehradun about ${km.dehradun} km and Jaipur about ${km.jaipur} km, and we move families to cities across India. Intercity loads get extra protective packing and can be covered by transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Baltana?',
      a: [
        'Yes. A car goes on an open or closed car carrier after a photo inspection at pickup, and a bike or scooter is packed in foam, corrugated sheets and stretch film. Book either with your household move or on its own.',
      ],
    },
  ],

  reviews: ['Sandeep Kumar', 'Rohit Sharma'],
  guides: [
    {
      href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs',
      label: 'How to declutter before a move and cut the cost',
    },
    {
      href: '/blog/what-factors-increase-the-cost-of-local-household-shifting-in-chandigarh',
      label: 'What raises the cost of a local house shift',
    },
    { href: '/blog/household-shifting-tips-in-chandigarh', label: 'Household shifting tips' },
    { href: '/blog/packing-materials-for-safe-moving', label: 'Packing materials for a safe move' },
  ],
  sources: [
    { label: 'Wikipedia: Zirakpur (sectors, colonies and highways)', url: 'https://en.wikipedia.org/wiki/Zirakpur' },
    {
      label: 'Census 2001 and 2011 population of Zirakpur (citypopulation.de)',
      url: 'https://www.citypopulation.de/en/india/punjab/sahibzada_ajit_singh_naga/0341714000__zirakpur/',
    },
    {
      label: 'The Tribune: minister visits Baltana and inspects the Sukhna Choe (May 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/punjab-local-government-minister-pays-surprise-visit-to-zirakpurs-baltana-inspects-sukhna-choe/amp',
    },
    {
      label: 'The Tribune: after fresh rain, Zirakpur, Baltana and Dhakoli on edge (September 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/after-fresh-rain-zirakpur-baltana-dhakoli-teeter-on-edge/amp',
    },
    {
      label: 'The Tribune: traffic suspended on Baltana bridge as a precaution (September 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/traffic-suspended-on-baltana-bridge-mubarikpur-causeway-as-precaution-amid-rising-water-levels/amp',
    },
    {
      label: 'The Tribune: Zirakpur commuters edgy as they cross battered bridge (August 2024)',
      url: 'https://www.tribuneindia.com/news/chandigarh/zirakpur-commuters-edgy-as-they-cross-battered-bridge',
    },
    {
      label: 'The Tribune: heavy rain causes chaos in Zirakpur and Derabassi (September 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/heavy-rain-causes-chaos-in-zirakpur-and-derabassi-areas',
    },
    {
      label: 'The Tribune: Dera Bassi MLA urges traffic police to act in Zirakpur (September 2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/dera-bassi-mla-urges-traffic-police-to-be-more-proactive-in-zirakpur',
    },
    {
      label: 'The Tribune: Zirakpur bypass a step closer as NHAI invites bids (November 2024)',
      url: 'https://www.tribuneindia.com/news/chandigarh/zirakpur-bypass-step-closer-to-reality-nhai-invites-bids/amp',
    },
    { label: 'Wikipedia: Chandigarh (climate)', url: 'https://en.wikipedia.org/wiki/Chandigarh' },
    { label: 'Wikipedia: National Highway 5 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: National Highway 7 (India)', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
  ],
  updated: '2026-10-20',
};
