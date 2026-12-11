import photo from '@/assets/images/locations/dharmshala.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/dharmshala'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDelhi = Math.round(geo.kmTo.Delhi);
const toLudhiana = Math.round(geo.kmTo.Ludhiana);
const toAmritsar = Math.round(geo.kmTo.Amritsar);
const toJammu = Math.round(geo.kmTo.Jammu);
const toPalampur = Math.round(geo.kmToLocation['/palampur']);

export const dharamshala: LocationContent = {
  path: '/dharmshala',
  name: 'Dharamshala',
  district: 'Kangra',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'City',

  title: 'Packers and Movers in Dharamshala',
  description:
    'Packers and movers in Dharamshala for house, office, car and bike shifting, from Kotwali Bazaar to McLeod Ganj. Book a free survey and get a written quote.',
  primaryKeyword: 'packers and movers in dharamshala',
  keywords: [
    'packers and movers dharamshala',
    'movers and packers dharamshala',
    'house shifting dharamshala',
    'home shifting services in dharamshala',
    'shifting services dharamshala',
    'office shifting dharamshala',
    'car transport dharamshala',
    'bike transport dharamshala',
    'dharamshala packers and movers charges',
    'how much do packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Dharamshala</span>
    </>
  ),
  kicker: `Kangra, Himachal Pradesh · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport across Dharamshala, from Kotwali Bazaar and Sidhbari to McLeod Ganj and Naddi. One written quote, weatherproof packing, and a plan for the climb to the upper town.',
  highlights: [
    'Free survey in the lower and upper town',
    'Light-vehicle transfers for McLeod Ganj',
    'Written quote with no hidden charges',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Snow-capped Dhauladhar range lit pink by the evening sun above the houses of Dharamshala',
    caption: 'Dhauladhar range above Dharamshala',
    author: 'UnpetitproleX',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dhauladhar_alpenglow_above_Dharamshala,_India.jpg',
    position: '50% 55%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '30,764',
      note: 'Dharmsala Municipal Council with outgrowths, before the 2015 expansion',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://citypopulation.de/en/india/himachalpradesh/0202__kangra' },
    },
    {
      label: 'Elevation',
      value: '1,457 m',
      note: 'Lower town about 1,250 m, upper town about 2,100 m',
      source: { label: 'Dharamshala Municipal Corporation', url: 'https://edharamshala.in/Content/CityProfile' },
    },
    {
      label: 'District',
      value: 'Kangra',
      note: 'Dharamshala has been the district headquarters since 1855',
      source: { label: 'Dharamshala Municipal Corporation', url: 'https://edharamshala.in/Content/CityProfile' },
    },
    {
      label: 'Nearest airport',
      value: 'Gaggal (DHM)',
      note: 'Kangra Airport, 13 km from Dharamshala',
      source: { label: 'Kangra district administration', url: 'https://hpkangra.nic.in/how-to-reach/' },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or office <span className="hl">in Dharamshala</span>
      </>
    ),
    body: [
      <>
        Dharamshala, also spelt Dharamsala, has been the headquarters of Kangra district since 1855, and its
        municipality was set up on 6 May 1867. Kotwali Bazaar is the main market, and Kaccheri Adda holds the court,
        the police offices and the post office. The town is spread up a long hillside: the Municipal Corporation puts
        the lower town at about 1,250 m and the upper town around McLeod Ganj at about 2,100 m. For packers and movers
        in Dharamshala, that climb decides the vehicle, the crew and sometimes the route.
      </>,
      <>
        The Central Tibetan Administration moved here in May 1960 and works from McLeod Ganj. In December 2015 the town
        became a Municipal Corporation with 17 wards, after eight nearby villages were added, and the population it
        covers went from about 22,000 to over 50,000. The state cabinet approved Dharamshala as Himachal’s second capital
        on 2 March 2017, and the Vidhan Sabha complex at Tapovan, in the Sidhbari area, holds the assembly’s winter
        sessions. A move here could be a government officer on transfer, a family in Shyam Nagar, or a house near
        Bhagsu, above McLeod Ganj.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km from Dharamshala by road. Book a free pre-move survey, or send
        a list, photos or a short video of your goods on WhatsApp, and we send a written quote with no hidden charges.
        We pack and move rented rooms and family houses, shift offices and shops, store goods between homes, and carry
        cars and bikes to and from the plains.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Room-by-room packing for flats and houses in the lower town, Sidhbari and McLeod Ganj, with a light vehicle for the upper road while trucks are barred from it.',
    '/office-shifting':
      'Offices, shops and guesthouses, including offices around Kaccheri Adda, moved after hours or on holidays so work stops for as little time as possible.',
    '/warehouse-storage':
      'Short or long-term storage when the new home is not ready, or when monsoon rain or winter snow pushes back the moving date.',
    '/car-transportation':
      'Car carrier pickup from Dharamshala to Chandigarh, Delhi, Jammu and other cities, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters wrapped in foam, corrugated sheets and stretch film, sent with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Lower and upper <span className="hl">Dharamshala</span>
      </>
    ),
    lead: 'We cover the whole Municipal Corporation area and the villages around it, from Kotwali Bazaar and Kaccheri Adda to McLeod Ganj, Bhagsunag and Naddi in the upper town.',
    items: [
      'Kotwali Bazaar',
      'Kaccheri Adda',
      'Kashmir House',
      'Khajanchi Mohalla',
      'Secretariat',
      'Sports Complex',
      'Shyam Nagar',
      'Ram Nagar',
      'Sakoh',
      'Barol',
      'Dari',
      'Kand',
      'Khaniyara',
      'Sidhpur',
      'Sidhbari',
      'Tapovan',
      'Chilgari',
      'Yol Cantonment',
      'Forsyth Ganj',
      'McLeod Ganj',
      'Bhagsunag (Bhagsu)',
      'Dharamkot',
      'Naddi',
    ],
    source: { label: 'Dharamshala Municipal Corporation city profile and ward list', url: 'https://edharamshala.in/Content/CityProfile' },
  },
  pins: [
    { pin: '176215', offices: ['Dharamsala', 'Kotwali Bazar Dharamsala', 'Shamnagar Dharamsala (Shyam Nagar)'] },
    { pin: '176216', offices: ['Dharamsala Cantt', 'Dal Lake', 'Kareri', 'Tota Rani'] },
    { pin: '176219', offices: ['Mcleodganj', 'Bhagsu Nath'] },
    { pin: '176218', offices: ['Khaniara (Khaniyara)'] },
    { pin: '176057', offices: ['Sidhbari', 'Sidhpur', 'Dari', 'Pantehar', 'Rakkar', 'Sukkar'] },
    { pin: '176213', offices: ['Hpbose Dharamsala', 'Sakoh', 'Sarah'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Dharamshala</span>
      </>
    ),
    lead: 'Height, heavy rain and winter snow decide how a move in Dharamshala runs. We check these during the survey and again the day before loading.',
    items: [
      {
        icon: 'route',
        title: 'One town at two heights',
        text: 'The Municipal Corporation puts the lower town at about 1,250 m and the upper town around McLeod Ganj at about 2,100 m, so the road between them climbs more than 800 m. We check where a vehicle can stop and how far goods must be carried before we fix the crew size.',
      },
      {
        icon: 'shield',
        title: 'Heavy monsoon rain',
        text: 'The monsoon runs from June to mid-September. IMD normals for 1991 to 2020 give about 859 mm of rain in July and 942 mm in August, out of 3,027 mm a year. On monsoon moves we wrap cartons and furniture in plastic sheets and keep the loading point close to your door.',
      },
      {
        icon: 'clock',
        title: 'Snow in the upper town',
        text: 'Snow and sleet are common from December to late February in McLeod Ganj, Bhagsunag and Naddi, while the lower town gets little apart from hail. For winter moves to the upper town, we keep a spare day in the plan and watch the forecast.',
      },
      {
        icon: 'flag',
        title: 'Landslides on the McLeod Ganj road',
        text: 'On 20 August 2025 a landslide blocked the Dharamshala-McLeod Ganj-Khada Danda road near Delek Hospital, and the Skyway ropeway stopped after a slide near one of its pillars. In the rains we check the road on the morning of the move before the vehicles set off.',
      },
      {
        icon: 'truck',
        title: 'Roads to the plains',
        text: 'NH 503 links Dharamshala with Kangra town and runs on towards Una and Punjab, meeting the Pathankot-Mandi highway (NH 154) near Mataur. A landslide blocked NH 154 at Shahpur, near Kangra Airport, in July 2025, so we choose the route for each long move after checking both roads.',
      },
      {
        icon: 'office',
        title: 'Government offices',
        text: 'Kaccheri Adda holds the court, the police offices and the post office, and Kotwali Bazaar is the main market. Office moves in these streets go best after hours or on a holiday, and we visit first to see where the truck can stand while it loads.',
      },
    ],
  },

  extra: {
    id: 'mcleod-ganj',
    toc: 'McLeod Ganj moves',
    eyebrow: 'Upper Dharamshala',
    title: (
      <>
        Moving to or from <span className="hl">McLeod Ganj</span>
      </>
    ),
    body: [
      <>
        The Dharamshala-McLeod Ganj bypass is the only route for heavy vehicles to McLeod Ganj. From 6 pm on 17 August
        2025, heavy commercial vehicles such as trucks and trailers were barred from it until further notice because
        the road was sinking, and only light vehicles were allowed, for essential supplies. The other road, through
        Khada Danda, had already been declared unsafe for four-wheelers.
      </>,
      <>
        We could not confirm that the ban had been lifted when we last updated this page, so for homes in McLeod Ganj,
        Forsyth Ganj, Bhagsunag, Dharamkot and Naddi we plan a two-step move. A light vehicle carries the packed goods
        between your door and the main truck waiting lower down, and our crew moves the load across on the spot. Each
        item is handled twice, so furniture and cartons get the same packing as a long-distance move.
      </>,
    ],
    points: [
      'Tell us the nearest point a light vehicle can reach',
      'Allow extra time for the transfer between vehicles',
      'Ask us to confirm the current status of the bypass before booking',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Dharamshala</span>
      </>
    ),
    lead: `Jammu, Amritsar and Ludhiana are the nearest cities on the plains, and our Chandigarh office is ${fromOffice} km away. These are the road distances on the usual routes from Dharamshala.`,
    destinations: ['Jammu', 'Amritsar', 'Shimla', 'Manali', 'Ludhiana', 'Dehradun', 'Delhi', 'Noida', 'Gurugram', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: 'Distances are by road from Dharamshala town on the usual route. A home in McLeod Ganj adds the climb and, while the truck ban lasts, a change of vehicle. Time on the road depends on weather, landslides and traffic, so we confirm the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Dharamshala</span>
      </>
    ),
    lead: 'We quote every move in writing after a survey, because the same 2 BHK costs a different amount in Shyam Nagar and in McLeod Ganj. These are the things that change the price.',
    items: [
      {
        title: 'Lower or upper town',
        text: 'A home in the lower town can usually be loaded straight onto the truck. In McLeod Ganj and the villages above it, the climb and the carry from the road add time.',
      },
      {
        title: 'Vehicle transfer',
        text: 'While heavy vehicles are barred from the McLeod Ganj bypass, upper-town moves need a light vehicle and a second loading, and the quote includes both.',
      },
      {
        title: 'Size of the home',
        text: 'A rented room with a bed and a few cartons is a small load. A family house with heavy wooden furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `A move within Dharamshala, or to Palampur ${toPalampur} km away, is a short job. Moves to Chandigarh (${fromOffice} km) or Delhi (${toDelhi} km) also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Season',
        text: 'Monsoon rain and winter snow can push a date back. A little flexibility on the date in those months keeps the move from being rushed.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass or valuable pieces are quoted separately.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Dharamshala?',
      a: [
        'The price depends on how much you are moving, whether the home is in the lower town or up in McLeod Ganj, how far goods must be carried from the road, how much packing you need, the distance and the date.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Do you cover McLeod Ganj, Sidhbari and the lower town?',
      a: [
        'Yes. We move homes and offices across Dharamshala, including Kotwali Bazaar, Kaccheri Adda, Shyam Nagar, Ram Nagar, Sakoh, Khaniyara, Sidhpur, Sidhbari and Chilgari, and McLeod Ganj, Forsyth Ganj, Bhagsunag, Dharamkot and Naddi higher up. Tell us the nearest landmark when you book, and we plan the vehicle for that part of town.',
      ],
    },
    {
      q: 'Can a moving truck go up to McLeod Ganj?',
      a: [
        'Heavy commercial vehicles were barred from the Dharamshala-McLeod Ganj bypass from 17 August 2025, until further notice, because the road was sinking, and the Khada Danda road had been declared unsafe for four-wheelers. We could not confirm a change when this page was updated, so for upper-town homes we use a light vehicle to reach the main truck and check the current rule before your move.',
      ],
    },
    {
      q: 'How far is Dharamshala from Chandigarh and Delhi by road?',
      a: [
        `Dharamshala is about ${fromOffice} km by road from our head office in Manimajra, Chandigarh, and ${toDelhi} km from Delhi. Ludhiana is ${toLudhiana} km away, Amritsar ${toAmritsar} km and Jammu ${toJammu} km. We move households on all these routes and to cities such as Jaipur, Mumbai and Bengaluru, with extra protective packing and the option of transit insurance.`,
      ],
    },
    {
      q: 'Is it Dharamshala, Dharamsala or Dharmsala?',
      a: [
        'All three names are used for the same town. The Municipal Corporation spells it Dharamshala, Census of India tables use Dharmsala or Dharamsala, and India Post names its head post office Dharamsala (PIN 176215). Whichever spelling your address uses, it is the same place and the same service.',
      ],
    },
    {
      q: 'When is the best time of year to move in Dharamshala?',
      a: [
        'Rain is heaviest in July and August, at about 859 mm and 942 mm, and the monsoon runs from June to mid-September. In the upper town, snow and sleet are common from December to late February. Moves outside these months are easier to schedule, and in any month we pack against rain and keep the date flexible where we can.',
      ],
    },
    {
      q: 'Can you transport my car or bike to or from Dharamshala?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. Both can go with your household goods or on their own, to Chandigarh, Delhi, Jammu or any other city.',
      ],
    },
    {
      q: 'Do you have an office in Dharamshala?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, about ${fromOffice} km away by road, and our branches are in Dhakoli (Zirakpur) and Rampur Bushahr. We plan Dharamshala moves from Chandigarh, with a free survey or a quote from photos or a video on WhatsApp, and the crew travels to you on the day.`,
      ],
    },
    {
      q: 'Do you move goods between Dharamshala and Palampur?',
      a: [
        `Yes. Palampur is about ${toPalampur} km from Dharamshala by road, on the Dharamshala-Palampur highway that passes the Chamunda Devi temple. We pack the same way as for a longer move, because the stairs and the loading at each end are where most damage happens.`,
      ],
    },
  ],

  reviews: ['Manoj Thakur', 'Priya Malhotra'],
  guides: [
    {
      href: '/blog/packers-and-movers-in-dharamshala-rates-and-guide',
      label: 'Packers and Movers in Dharamshala: Rates and Guide',
    },
    {
      href: '/blog/chandigarh-to-dharamshala-shifting-cost-and-route',
      label: 'Chandigarh to Dharamshala Shifting: 2026 Cost & Route Guide',
    },
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Challenges of a hill move: our Shimla guide',
    },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport your car or bike to another city' },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
    { href: '/blog/factors-affecting-packers-and-movers-charges', label: 'What affects packers and movers charges' },
  ],
  sources: [
    { label: 'Dharamshala Municipal Corporation: city profile', url: 'https://edharamshala.in/Content/CityProfile' },
    { label: 'Census 2011 town and district population, Kangra (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/0202__kangra' },
    { label: 'Yol Cantonment and Dharmsala tehsil, Census 2011', url: 'https://www.census2011.co.in/data/subdistrict/99-dharmsala-kangra-himachal-pradesh.html' },
    { label: 'Kangra district administration: how to reach', url: 'https://hpkangra.nic.in/how-to-reach/' },
    { label: 'Kangra district administration: Vidhan Sabha, Tapovan', url: 'https://hpkangra.nic.in/tourist-place/himachal-pradesh-vidhan-sabha-tapovan/' },
    { label: 'Kangra district administration: Chamunda Devi temple', url: 'https://hpkangra.nic.in/tourist-place/shri-aadi-himani-chamunda-temple/' },
    {
      label: 'The Tribune: heavy vehicles banned on the Dharamsala-McLeodganj road',
      url: 'https://www.tribuneindia.com/news/himachal/plying-of-heavy-vehicles-banned-on-dharamsala-mcleodganj-road',
    },
    {
      label: 'The Tribune: heavy rain triggers landslides, McLeodganj road blocked',
      url: 'https://www.tribuneindia.com/news/himachal/heavy-rain-triggers-landslides-mcleodganj-road-blocked',
    },
    {
      label: 'The Tribune: landslide blocks highway at Shahpur',
      url: 'https://www.tribuneindia.com/news/himachal/landslide-blocks-highway-damages-shops-in-shahpur-mla-seeks-relief/',
    },
    {
      label: 'The Tribune: Dharamsala Municipal Corporation and its wards',
      url: 'https://www.tribuneindia.com/news/archive/governance/rakesh-sharma-is-dharamsala-mc-chief-168358',
    },
    {
      label: 'The Tribune: cabinet approves Dharamsala as second capital',
      url: 'https://www.tribuneindia.com/news/archive/features/himachal-cabinet-okays-proposal-to-make-dharamsala-second-capital-371662',
    },
    { label: 'Wikipedia: National Highway 503', url: 'https://en.wikipedia.org/wiki/National_Highway_503_(India)' },
    { label: 'Wikipedia: Dharamshala (climate and localities)', url: 'https://en.wikipedia.org/wiki/Dharamshala' },
  ],
  updated: '2026-10-20',
};
