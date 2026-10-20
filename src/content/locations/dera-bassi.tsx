import photo from '@/assets/images/locations/dera-bassi.jpg';
import { SITE } from '@/lib/site';
import { GEO, type DestinationName } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/dera-bassi'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDhakoli = Math.round(geo.kmToLocation['/dhakoli-zirakpur']);
const toZirakpur = Math.round(geo.kmToLocation['/zirakpur']);
const km = (d: DestinationName) => Math.round(geo.kmTo[d]);

export const deraBassi: LocationContent = {
  path: '/dera-bassi',
  name: 'Dera Bassi',
  district: 'Sahibzada Ajit Singh Nagar (Mohali)',
  state: 'Punjab',
  region: 'Punjab',
  placeType: 'City',

  title: 'Packers and Movers in Dera Bassi, Punjab',
  description:
    'Packers and movers in Dera Bassi for homes, shops and factories, from Barwala Road to the villages by the Ghaggar. Get a free survey and a written quote.',
  primaryKeyword: 'packers and movers in dera bassi',
  keywords: [
    'packers and movers dera bassi',
    'movers and packers dera bassi',
    'affordable packers and movers in dera bassi',
    'packers and movers charge',
    'movers packers charges',
    'how much do packers and movers charges',
    'packers and movers near me',
    'house shifting dera bassi',
    'office shifting dera bassi',
    'car transport dera bassi',
    'dera bassi packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Dera Bassi</span>
    </>
  ),
  kicker: `SAS Nagar district, Punjab · ${fromOffice} km from our Manimajra office`,
  lead: 'House, shop and factory shifting in Dera Bassi, from Barwala Road and Gulabgarh Road to the villages along the Ghaggar. A free survey, a written quote, and a moving day planned around highway traffic and monsoon underpasses.',
  highlights: [
    'Free survey in town, colonies and villages',
    `Our Dhakoli branch is ${toDhakoli} km away`,
    'Closed container trucks for factory goods',
    'Written quote with no hidden charges',
  ],
  photo: {
    image: photo,
    alt: 'Trees and rooftops in Dera Bassi with a line of hazy hills on the horizon',
    caption: 'View over Dera Bassi',
    author: 'Akhilthapliyal',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dera_Bassi.jpg',
    position: '50% 45%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '26,295',
      note: 'Dera Bassi Municipal Council, the town only',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/punjab/' },
    },
    {
      label: 'Tehsil (2011)',
      value: '3,40,490',
      note: 'Dera Bassi tehsil, which includes Zirakpur and Lalru; 1,69,360 rural',
      source: { label: 'SAS Nagar district administration', url: 'https://sasnagar.nic.in/tehsil/' },
    },
    {
      label: 'Highway',
      value: 'NH 152',
      note: 'Four-lane Ambala-Chandigarh Expressway, open since December 2009',
      source: { label: 'Wikipedia: Ambala-Chandigarh Expressway', url: 'https://en.wikipedia.org/wiki/Ambala%E2%80%93Chandigarh_Expressway' },
    },
    {
      label: 'Nearest station',
      value: 'GHG',
      note: 'Ghaggar, at Mubarakpur on the Derabassi-Ramgarh Road; the town has no station',
      source: { label: 'Wikipedia: Ghaggar railway station', url: 'https://en.wikipedia.org/wiki/Ghaggar_railway_station' },
    },
  ],

  intro: {
    title: (
      <>
        Moving home, shop or factory <span className="hl">in Dera Bassi</span>
      </>
    ),
    body: [
      <>
        We work as packers and movers in Dera Bassi from our head office in Manimajra and our branch in Dhakoli,{' '}
        {toDhakoli} km away by road. Dera Bassi is a municipal council town and the headquarters of Dera Bassi tehsil
        in SAS Nagar (Mohali) district. It lies on the four-lane Chandigarh-Ambala highway between Zirakpur and Lalru.
        The town grew out of the former Kalsia State: it joined PEPSU in 1948, moved to Patiala district in 1953 and
        became part of the new Mohali district in 2006.
      </>,
      <>
        The town itself is small. It had 15,690 residents in 2001 and 26,295 at the 2011 Census, while the whole
        tehsil, which also takes in Zirakpur and Lalru, counted 3,40,490 people, about half of them in villages. A move
        here could be a family home on Barwala Road or Gulabgarh Road, a house in Gulmohar City or in Saraswati Vihar
        near Sukhmani College, or a home in a village such as Bhankharpur, Mubarikpur or Issapur.
      </>,
      <>
        Dera Bassi is also an industrial town. The Punjab Pollution Control Board describes it as a hub of
        pharmaceutical, chemical, dyeing, electroplating, paper, casting, refractory and rice-sheller units, and most
        of the industrial belt lies along Barwala Road and Ramgarh Road. So besides houses, we move offices, stock and
        machines in the Focal Point and the industrial belts, store goods between premises, and carry cars and bikes
        to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for houses and flats in the town’s colonies and the villages of the tehsil, with loading, transport and help unpacking.',
    '/office-shifting':
      'Offices, shops near the bazaar and units in the Focal Point or on Barwala and Ramgarh Roads, moved in closed container trucks.',
    '/warehouse-storage':
      'Short or long-term storage for household goods or business stock while the new home or unit is made ready.',
    '/car-transportation':
      'Car carrier pickup from your Dera Bassi address to any city in India, after a photo inspection at the door.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your goods or on their own.',
  },

  localities: {
    title: (
      <>
        Colonies, roads and villages <span className="hl">around Dera Bassi</span>
      </>
    ),
    lead: 'We move homes and businesses across the town, its colonies, the industrial belts and the villages of the tehsil. These are some of the places we cover.',
    items: [
      'Akali Market',
      'College Road',
      'Gulabgarh Road',
      'Barwala Road',
      'Ramgarh Road',
      'Ram Leela Ground area',
      'Saraswati Vihar',
      'Gulmohar City',
      'Ashiana Colony',
      'Amardeep Nagar',
      'Dashmesh Nagar',
      'Green Valley',
      'Model Town',
      'Om Vihar',
      'Focal Point',
      'Bhagwanpura',
      'Saidpura',
      'Janetpur',
      'Mubarikpur',
      'Bhankharpur',
      'Issapur',
      'Makandpur',
      'Gholu Majra',
      'Samgouli',
      'Jaula Kalan',
    ],
    source: { label: 'Wikipedia: Dera Bassi, with Tribune and PPCB reports', url: 'https://en.wikipedia.org/wiki/Dera_Bassi' },
  },
  pins: [
    { pin: '140507', offices: ['Derabassi (Dera Bassi town)', 'Baroli', 'Devinagar', 'Kuranwala', 'Rampur Sainia'] },
    {
      pin: '140501',
      offices: [
        'Lalru',
        'Samgoli (Samgouli)',
        'Joula Kalan (Jaula Kalan)',
        'Tiwana',
        'Sirsihni',
        'Dharamgarh',
        'Handesera',
        'Jarut',
        'Jauli',
        'Jharmarhi',
        'Khelan',
        'Rani Majra',
        'Tassimbli',
      ],
    },
  ],

  conditions: {
    title: (
      <>
        Local conditions that shape a <span className="hl">Dera Bassi move</span>
      </>
    ),
    lead: 'Most delays here come from traffic on the highway and water on the roads in the monsoon. We check both while planning your date.',
    items: [
      {
        icon: 'route',
        title: 'Highway traffic',
        text: 'The Chandigarh-Ambala highway through Dera Bassi sees frequent jams, and in September 2025 the local MLA asked the traffic police to plan diversions in advance. We avoid loading beside the highway at busy times and give the driver a route that keeps the truck off it where possible.',
      },
      {
        icon: 'pin',
        title: 'Railway underpasses and crossings',
        text: 'In July 2024 the Janetpur and Mubarikpur railway underpasses filled with rainwater, and the Bhankharpur-Issapur level crossing was shut for a couple of days for track repairs. For homes on the far side of the line, we check that morning which crossing is open before the truck sets out.',
      },
      {
        icon: 'shield',
        title: 'Monsoon waterlogging',
        text: 'The monsoon runs from about early July to mid-September. After rain in July 2024, Gulabgarh Road and the Ram Leela Ground area stayed waterlogged until afternoon, and heavy rain in September 2025 flooded most roads in Zirakpur and Dera Bassi. We cover goods with plastic sheets and keep the start time flexible.',
      },
      {
        icon: 'flag',
        title: 'The Ghaggar in flood',
        text: 'When the Ghaggar rises, nearby villages go on alert, as Tiwana, Khajoor Mandi, Sadhanpur, Mubarikpur, Mirpur and others did in August 2025. The Mubarikpur causeway is closed as a precaution during high water, as it was on 1 September 2025. For homes across the river, we plan a route that does not need the causeway.',
      },
      {
        icon: 'truck',
        title: 'Bazaar congestion',
        text: 'The Punjab Pollution Control Board’s plan for Dera Bassi names traffic congestion in the bazaars as a problem and proposes yellow-line parking marking to keep traffic moving. For homes and shops near the market, we park where the truck will not block the road and bring goods to it on trolleys.',
      },
      {
        icon: 'box',
        title: 'Dust and air quality',
        text: 'The same board has issued an air-pollution action plan for Dera Bassi under its programme for air-quality non-attainment cities. We wrap sofas, mattresses and clothes cartons in stretch film or covers before they leave the house, so they reach the new home clean.',
      },
    ],
  },

  extra: {
    id: 'industrial-moves',
    toc: 'Factory and shop moves',
    eyebrow: 'Commercial moves',
    title: (
      <>
        Shifting factories, offices and stock <span className="hl">in Dera Bassi</span>
      </>
    ),
    body: [
      <>
        Dera Bassi’s industry is spread over several belts. Barwala Road, including Bhagwanpura, and Ramgarh Road
        carry most of it. The Punjab Pollution Control Board’s list adds the Focal Point, Saidpura with its pharma and
        distillery units, Sundran and Mubarikpur with pharma and paper units, Bhankharpur with pharma, brewery and
        agro-chemical units, Samalheri and Samgouli with pharma, export and cold-storage units, and Jaula Kalan and
        Jaula Khurd. The board counts about 275 air-polluting industries in the area.
      </>,
      <>
        A commercial move here starts with a site visit, because each unit has its own mix of office furniture,
        records, stock and machines. We list what is moving, crate glass and fragile instruments in wood, and use
        lifting belts, sliders and ramps for heavy pieces. Goods travel in closed container trucks, and anything that
        cannot go straight into the new premises can wait in storage. If the unit has to keep working, we move one
        section at a time, after hours or over a weekend.
      </>,
    ],
    points: [
      'Share the gate timings and visitor rules for the unit',
      'List machines with their weight and size, if you know them',
      'Label stock and files by the department they belong to',
    ],
  },

  routes: {
    title: (
      <>
        Moving <span className="hl">from Dera Bassi</span> to other cities
      </>
    ),
    lead: `Dera Bassi is on the main highway south from Chandigarh, so Delhi is ${km('Delhi')} km away by road and Dehradun ${km('Dehradun')} km. These are the road distances on the usual routes.`,
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Manali', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Dera Bassi</span>
      </>
    ),
    lead: 'We quote every move in writing after a survey, because the volume and access differ so much between a village house, a flat in a colony and a shop with stock. These are the things that change the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A few rooms of furniture fit in a tempo or mini truck. A large house, or a shop with stock, needs a full-size truck and a bigger crew.',
      },
      {
        title: 'Distance',
        text: `A shift within Dera Bassi, or to Zirakpur ${toZirakpur} km away, is a local job. An intercity move, such as Dera Bassi to Delhi at ${km('Delhi')} km by road, also covers fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Access at both ends',
        text: 'Stairs, a long walk from the truck to the door and parking near the bazaar all add time to loading and unloading.',
      },
      {
        title: 'Weather and route',
        text: 'In the monsoon, a flooded underpass or a closed causeway can mean a longer route on the day, which we plan for when we fix the date.',
      },
      {
        title: 'Packing and crating',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass, instruments or valuable pieces are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Month-ends, weekends and the wedding season fill up first. Booking one to two weeks ahead gives you the widest choice of dates.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Dera Bassi?',
      a: [
        'The price depends on how much you are moving, the stairs and parking at both ends, how much packing you need, the distance and the date. A small shift within the town costs far less than a full house going to another state.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'How can I keep my shifting in Dera Bassi affordable?',
      a: [
        'Sell or give away what you will not use, so less goes on the truck. Pack books, clothes and kitchen items yourself and leave the fragile pieces to us, and choose a weekday in the middle of the month if you can. If a car is moving too, booking it with the household goods saves arranging a second pickup.',
      ],
    },
    {
      q: 'Which areas of Dera Bassi do you cover?',
      a: [
        'All of it, including Barwala Road, Gulabgarh Road, College Road, Saraswati Vihar, Gulmohar City, Model Town and Om Vihar, the Focal Point and the industrial belts, and villages such as Bhankharpur, Mubarikpur, Janetpur, Issapur, Saidpura and Samgouli. We also move homes in Lalru and the rest of the tehsil.',
      ],
    },
    {
      q: 'Can a monsoon move in Dera Bassi go ahead if the roads flood?',
      a: [
        'Usually, with some planning. In July 2024 the Janetpur and Mubarikpur railway underpasses filled with rainwater, and the Mubarikpur causeway over the Ghaggar is closed during high water. On monsoon moves we check the route that morning, wrap goods against rain and shift the start time if a road is under water.',
      ],
    },
    {
      q: 'Do you move households from Dera Bassi to Delhi and other cities?',
      a: [
        `Yes. Dera Bassi to Delhi is about ${km('Delhi')} km by road and to Noida about ${km('Noida')} km, and we also move families to Ludhiana (${km('Ludhiana')} km), Shimla (${km('Shimla')} km), Dehradun (${km('Dehradun')} km), Mumbai, Bengaluru and other cities. Long-distance moves get extra protective packing, an agreed delivery date and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Dera Bassi?',
      a: [
        'Yes, from your door in the town or in any village of the tehsil. Cars go on open or closed car carriers after a photo inspection at pickup, and bikes and scooters are packed in foam, corrugated sheets and stretch film. Book either with your house shifting or on its own.',
      ],
    },
    {
      q: 'Do you have an office in Dera Bassi?',
      a: [
        `No. Our nearest office is the branch at SCO No. 6, Sushma Square Road, Dhakoli, about ${toDhakoli} km from Dera Bassi by road, and our head office in Manimajra, Chandigarh is ${fromOffice} km away. Our crews cover Dera Bassi and its villages from these two offices.`,
      ],
    },
    {
      q: 'Do you shift factories, warehouses and shops in Dera Bassi?',
      a: [
        'Yes. We move offices, stock, machines and shop fittings in the Focal Point, on Barwala and Ramgarh Roads and in the units around Saidpura, Bhankharpur and Samgouli. We visit the site first, crate fragile equipment, load it into closed container trucks and can work after hours or over a weekend.',
      ],
    },
    {
      q: 'Is there a railway station in Dera Bassi?',
      a: [
        'No. Ghaggar station, on the Derabassi-Ramgarh Road at Mubarakpur, is served mainly by passenger and MEMU trains, Dappar and Lalru are on the Delhi-Kalka line, and Chandigarh Junction is about 15 km away via Daria. CTU buses run from the Dera Bassi bus stand to ISBT-17, ISBT-43, PGI, Mansa Devi and Manimajra.',
      ],
    },
  ],

  reviews: ['Sandeep Kumar', 'Amit Singh'],
  guides: [
    { href: '/blog/local-vs-intercity-moving-services-in-dhakoli', label: 'Local and intercity moves from Dhakoli' },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
    { href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs', label: 'How to declutter before a move and cut the cost' },
    { href: '/blog/factors-affecting-packers-and-movers-charges', label: 'What affects packers and movers charges' },
  ],
  sources: [
    { label: 'Census 2011 town population (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/' },
    { label: 'SAS Nagar district administration: tehsils', url: 'https://sasnagar.nic.in/tehsil/' },
    { label: 'Punjab Pollution Control Board: Dera Bassi air action plan', url: 'https://ppcb.punjab.gov.in/media/documents/Old_DeraBassi.pdf' },
    { label: 'Wikipedia: Dera Bassi', url: 'https://en.wikipedia.org/wiki/Dera_Bassi' },
    { label: 'Wikipedia: Ambala-Chandigarh Expressway', url: 'https://en.wikipedia.org/wiki/Ambala%E2%80%93Chandigarh_Expressway' },
    { label: 'Wikipedia: Ghaggar railway station', url: 'https://en.wikipedia.org/wiki/Ghaggar_railway_station' },
    { label: 'The Tribune: Dera Bassi residents board trains at Dappar, Lalru or Ghaggar (2013)', url: 'https://www.tribuneindia.com/2013/20130206/cth2.htm' },
    {
      label: 'The Tribune: Dera Bassi MLA asks traffic police to plan diversions (2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/dera-bassi-mla-urges-traffic-police-to-be-more-proactive-in-zirakpur',
    },
    { label: 'The Tribune: Dera Bassi grapples with waterlogging (2024)', url: 'https://www.tribuneindia.com/news/chandigarh/dera-bassi-grapples-with-waterlogging-640850/amp' },
    {
      label: 'The Tribune: rising Ghaggar prompts emergency response in Dera Bassi (2025)',
      url: 'https://www.tribuneindia.com/news/punjab/rising-ghaggar-level-prompts-emergency-response-in-dera-bassi',
    },
    {
      label: 'The Tribune: traffic suspended on Mubarikpur causeway (2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/traffic-suspended-on-baltana-bridge-mubarikpur-causeway-as-precaution-amid-rising-water-levels/amp',
    },
    {
      label: 'The Tribune: heavy rain causes chaos in Zirakpur and Dera Bassi (2025)',
      url: 'https://www.tribuneindia.com/news/chandigarh/heavy-rain-causes-chaos-in-zirakpur-and-derabassi-areas',
    },
    { label: 'The Tribune: Dera Bassi colonies (2012)', url: 'https://www.tribuneindia.com/2012/20120704/cth2.htm' },
    { label: 'The Tribune: Dera Bassi report (2011)', url: 'https://www.tribuneindia.com/2011/20110627/cth2.htm' },
  ],
  updated: '2026-10-20',
};
