import photo from '@/assets/images/locations/ambala.jpg';
import { SITE } from '@/lib/site';
import { GEO, type DestinationName } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/ambala'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDhakoli = Math.round(geo.kmToLocation['/dhakoli-zirakpur']);
const km = (d: DestinationName) => Math.round(geo.kmTo[d]);

export const ambala: LocationContent = {
  path: '/ambala',
  name: 'Ambala',
  district: 'Ambala',
  state: 'Haryana',
  region: 'Haryana',
  placeType: 'City',

  title: 'Packers and Movers in Ambala, Haryana',
  description:
    'Packers and movers in Ambala Cantt and Ambala City for house, office, car and bike shifting and moves on transfer. Get a free survey and written quote.',
  primaryKeyword: 'packers and movers in ambala',
  keywords: [
    'packers and movers ambala',
    'packers and movers in ambala cantt',
    'packers and movers in ambala city',
    'packers and movers ambala cantt',
    'movers and packers ambala',
    'movers and packers ambala city',
    'movers and packers ambala cantt',
    'best packers and movers in ambala',
    'best packers and movers in ambala cantt',
    'packers and movers near ambala cantt haryana',
    'house shifting services in ambala',
    'car transport ambala',
    'bike transport ambala',
  ],

  h1: (
    <>
      Packers and Movers in <span>Ambala</span>
    </>
  ),
  kicker: `Ambala district, Haryana · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office and shop moves, storage, and car and bike transport in Ambala City and Ambala Cantt. A free survey, a written quote, and a moving day planned around the Tangri in the monsoon and the lanes of Sadar Bazaar.',
  highlights: [
    'Ambala City and Ambala Cantt both covered',
    'Storage between postings or homes',
    'Wooden crates for glassware and instruments',
    'Written quote with no hidden charges',
  ],
  photo: {
    image: photo,
    alt: 'Ambala Cantt railway station building at dusk, its name lit in red letters in Hindi and English',
    caption: 'Ambala Cantt railway station',
    author: 'ArmouredCyborg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ambala_Cantonment_railway_station.jpg',
    position: '50% 55%',
  },

  facts: [
    {
      label: 'Ambala City (2011)',
      value: '1,95,153',
      note: 'Ambala Municipal Council, which covers Ambala City only',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/haryana/' },
    },
    {
      label: 'Cantonment (2011)',
      value: '55,370',
      note: 'Ambala Cantonment Board; Ambala Sadar beside it had 1,04,974 with its outgrowth',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/haryana/' },
    },
    {
      label: 'Main station',
      value: 'UMB',
      note: 'Ambala Cantt Junction, where the Delhi-Kalka and Saharanpur-Ludhiana lines meet',
      source: { label: 'Wikipedia: Ambala Cantonment', url: 'https://en.wikipedia.org/wiki/Ambala_Cantonment' },
    },
    {
      label: 'Highway',
      value: 'NH 44',
      note: 'The Grand Trunk Road (formerly NH 1), Delhi to Ludhiana and Jalandhar',
      source: { label: 'Wikipedia: National Highway 44', url: 'https://en.wikipedia.org/wiki/National_Highway_44_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        Packers and movers for <span className="hl">Ambala City and Ambala Cantt</span>
      </>
    ),
    body: [
      <>
        We work as packers and movers in Ambala for both halves of the city: Ambala City and Ambala Cantonment, about
        8 km apart and often called the twin cities. Both are in Ambala district, Haryana, which covers 1,569 sq km
        and has four sub-divisions and tehsils: Ambala City, Ambala Cantt, Barara and Naraingarh.
        Our head office in Manimajra is {fromOffice} km away by road, and Chandigarh airport is about 46 km from
        Ambala City.
      </>,
      <>
        The 2011 Census counted the twin towns as separate bodies. Ambala Municipal Council, which is Ambala City, had
        1,95,153 people. On the Cantt side, the civil town of Ambala Sadar had 1,04,974 with its outgrowth, the
        Cantonment Board area 55,370 and Babiyal, a separate census town, 26,412. The district as a whole had
        11,28,350.
      </>,
      <>
        Work is spread across both towns. Over 2,000 units in Ambala Cantonment make scientific glassware, electronic
        and educational instruments and laboratory apparatus, according to their manufacturers’ association, and
        Ambala City’s cloth market draws wedding shoppers from Chandigarh, Himachal Pradesh, Uttarakhand and Punjab.
        NH 44, the old Grand Trunk Road, runs through the cantonment, and the four-lane NH 152 links Ambala with
        Chandigarh through Dera Bassi and Zirakpur. The city has two stations, Ambala Cantt Junction (UMB) and Ambala
        City (UBC), and Ambala is the headquarters of a Northern Railway division.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for houses and flats in Ambala City, Ambala Cantt and Babiyal, with loading, transport and help unpacking.',
    '/office-shifting':
      'Offices, shops in Sadar Bazaar and the cloth market, and instrument units in the Cantt, moved after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage between postings, or while the new house is being made ready.',
    '/car-transportation':
      'Car carrier pickup from your Ambala address to any city in India, after a photo inspection at the door.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, with your household goods or on their own.',
  },

  localities: {
    title: (
      <>
        Colonies in <span className="hl">Ambala City and Ambala Cantt</span>
      </>
    ),
    lead: 'We move homes and businesses on both sides of Ambala. City and Cantt in brackets show which town a colony is in.',
    items: [
      'Model Town (City)',
      'Prem Nagar (City)',
      'Baldev Nagar (City)',
      'Manmohan Nagar (City)',
      'Nadi Mohalla (City)',
      'Jagadhri Gate (City)',
      'Housing Board Colony (City)',
      'Sectors 8 and 9 (City)',
      'Shakti Nagar (City)',
      'Dashmesh Colony (City)',
      'Inderpuri (City)',
      'Ajit Nagar (City)',
      'Arya Nagar (City)',
      'Jandli (City)',
      'Sadar Bazaar (Cantt)',
      'Mahesh Nagar (Cantt)',
      'Ram Bazaar (Cantt)',
      'Nicholson Road (Cantt)',
      'Babiyal (Cantt side)',
      'Punjabi Mohalla',
      'Lucky Nagar',
      'Aman Nagar',
      'New Tagore Garden',
      'Vikas Puri',
      'Prabhu Prem Puram',
    ],
    source: {
      label: 'The Tribune and Census 2011 records',
      url: 'https://www.tribuneindia.com/news/chandigarh/civic-bodys-monsoon-ready-claim-belied-in-ambala-city-524069',
    },
  },
  pins: [
    {
      pin: '134003',
      offices: [
        'Ambala City',
        'Model Town Ambala City',
        'Prem Nagar (Ambala)',
        'Adarsh Nagar',
        'Preet Nagar (Ambala)',
        'Railway Road Ambala City',
        'Anaj Mandi (Ambala)',
        'Ambala City Kucthery',
        'Bazar Basti Ram',
        'D.A.V.College',
        'Motor Stand',
        'Subzi Mandi',
      ],
    },
    { pin: '134005', offices: ['Jandli'] },
    { pin: '134007', offices: ['Baldev Nagar', 'Geeta Nagri', 'Panjokhara Sahib', 'Naggal', 'Mandhaur'] },
    {
      pin: '133001',
      offices: [
        'Ambala (head post office, Cantt side)',
        'Sadar Bazar (Ambala)',
        'Mahesh Nagar',
        'Punjabi Mohalla',
        'Gobind Nagar',
        'Top Khana Bazar',
        'Kacha Bazar',
        'A.K. Line',
        'Commissioner Court',
        'Hargolal',
        'Kharga Canteen',
        'Palam Vihar (Ambala)',
      ],
    },
    { pin: '133005', offices: ['Babyal (Babiyal)', 'Boh', 'Kalarehri', 'Sarsehri'] },
    { pin: '133004', offices: ['Kuldeep Nagar', 'P & T Colony', 'Bara', 'Baraula', 'Mohra', 'Durana'] },
    { pin: '133006', offices: ['Ind-estate'] },
  ],

  conditions: {
    title: (
      <>
        Moving in Ambala: <span className="hl">what to plan for</span>
      </>
    ),
    lead: 'Floods from the Tangri, monsoon waterlogging and crowded market lanes are the main things we plan around in Ambala. We cover each of them during the survey.',
    items: [
      {
        icon: 'shield',
        title: 'Tangri floods on the Cantt side',
        text: 'Many colonies in Ambala Cantonment are built along the Tangri. When it overflowed in September 2025, the industrial area stood in 6 to 8 ft of water and NH-444A towards Saha was waterlogged. For homes near the river, we keep monsoon dates flexible and can store goods until the road is clear.',
      },
      {
        icon: 'home',
        title: 'Waterlogging in Ambala City',
        text: 'In July 2023, Sector 9, Jagadhri Gate, Nadi Mohalla, Model Town, Housing Board Colony, the cloth market and the railway underpasses were all reported flooded, and residents say some streets stay waterlogged for days. On monsoon moves we wrap goods in plastic sheets and pick a route that avoids the underpasses.',
      },
      {
        icon: 'truck',
        title: 'Sadar Bazaar lanes',
        text: 'Congested lanes and wrongly parked vehicles cause frequent jams in Ambala Cantt’s Sadar market, around Vijay Rattan Chowk, Nicholson Road, Ram Bazaar, Old Grain Market Road and DC Road, despite a Rs 19.38 crore multi-level parking. We start early here and carry goods to the truck on trolleys.',
      },
      {
        icon: 'flag',
        title: 'Security alerts in the Cantonment',
        text: 'During a red alert in February 2018, the Army and Air Force areas of Ambala Cantonment were closed to vehicles from other states and residents were told to carry ID cards. This is not a standing rule, but if an alert is on near your date, we confirm entry with you before the truck sets out.',
      },
      {
        icon: 'office',
        title: 'Scientific instrument units',
        text: 'Ambala Cantt’s instrument makers produce glassware, electronic and educational instruments and laboratory apparatus. When one of these units or shops moves, we pack the glass in foam and wooden crates, keep each batch labelled and carry the stock in closed container trucks.',
      },
      {
        icon: 'box',
        title: 'Summer heat and heavy rain',
        text: 'Recorded temperatures in Ambala range from 47.8 °C down to -1.3 °C, and about 920 mm of rain falls in a year, most of it in July and August. In summer we load medicines, candles and electronics last, and in the rainy months every load goes under a waterproof sheet.',
      },
    ],
  },

  extra: {
    id: 'ambala-cantt-moves',
    toc: 'Ambala Cantt moves',
    eyebrow: 'Postings and transfers',
    title: (
      <>
        Moving in or out of <span className="hl">Ambala Cantonment</span>
      </>
    ),
    body: [
      <>
        Ambala Cantonment was established in 1843. It is home to the Indian Army’s 2 Corps, one of its three strike
        corps, and to Air Force Station Ambala, where the IAF formally inducted its first Rafale fighters into No. 17
        Squadron, the Golden Arrows, in September 2020.
      </>,
      <>
        For a family moving into or out of service housing, we plan around the posting dates. If the new quarters are
        not free yet, goods can go into short-term storage and come out when you are ready, and a car or bike can
        travel on a carrier on the same booking. Long moves, such as Ambala to Jammu at {km('Jammu')} km by road, get
        extra protective packing and the option of comprehensive insurance, which also covers packing, loading and
        unloading.
      </>,
      <>
        If your house is inside an Army or Air Force area, ask your unit or station what a moving crew needs for
        entry, such as names or vehicle numbers, and tell us at the survey so that we can send the details ahead.
      </>,
    ],
    points: [
      'Share your reporting date and the date your new quarters are free',
      'Ask the unit or station about entry for the crew and the truck',
      'Keep ID, posting papers and valuables with you on the day',
    ],
  },

  routes: {
    title: (
      <>
        Moving <span className="hl">from Ambala</span> to other cities
      </>
    ),
    lead: `Ambala sits on NH 44 between Delhi and Punjab, so Delhi is ${km('Delhi')} km away by road and Ludhiana ${km('Ludhiana')} km. These are the distances on the usual routes.`,
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Delhi', 'Noida', 'Gurugram', 'Amritsar', 'Manali', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
  },

  cost: {
    title: (
      <>
        Packers and movers charges <span className="hl">in Ambala</span>
      </>
    ),
    lead: 'We quote every Ambala move in writing after a survey or a video call, because homes of the same size can hold very different amounts. These are the things that change the price.',
    items: [
      {
        title: 'Size of the home',
        text: 'A 1 BHK flat needs a small vehicle and a short day. A large house with heavy furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Moves within Ambala City or the Cantt, or between the two, are local jobs. Ambala is ${fromOffice} km from our Manimajra office and ${km('Delhi')} km from Delhi, and longer moves also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Market lanes and parking',
        text: 'In Sadar Bazaar and other crowded lanes the truck may have to park some way off, and the longer carry adds time.',
      },
      {
        title: 'Date and season',
        text: 'Month-ends, weekends and the wedding season book up first, and monsoon moves near the Tangri may need a flexible date.',
      },
      {
        title: 'Packing and crating',
        text: 'Full packing costs more than packing only the fragile items. Wooden crates for glassware, instruments or valuables are quoted separately.',
      },
      {
        title: 'Add-ons',
        text: 'Car or bike transport, storage and comprehensive insurance are added to the quote only if you ask for them.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Ambala?',
      a: [
        'The price depends on the volume of goods, the floors and parking at both ends, how much packing you need, the distance and the date. A local shift between Ambala City and the Cantt costs much less than a full house going to another state.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Do you cover both Ambala Cantt and Ambala City?',
      a: [
        'Yes. In Ambala City we move homes in Model Town, Prem Nagar, Baldev Nagar, Manmohan Nagar, Housing Board Colony, Sectors 8 and 9 and Jandli. On the Cantt side we cover Sadar Bazaar, Mahesh Nagar, Ram Bazaar, Nicholson Road and Babiyal, and the colonies along the Tangri such as Lucky Nagar and Aman Nagar.',
      ],
    },
    {
      q: 'Is a move between Ambala City and Ambala Cantt a local move?',
      a: [
        'Yes. The two towns are about 8 km apart, so a move between them is planned and priced as a local job, and a small home is usually done in a day. They have different PIN codes, 134003 for Ambala City and 133001 for the main Cantt post office, so give us the full address for both ends.',
      ],
    },
    {
      q: 'Can you move a family posted to Ambala Cantonment?',
      a: [
        'Yes. We pack and move households into and out of Ambala Cantonment, hold goods in storage if the new quarters are not ready, and carry cars and bikes on the same booking. If your house is inside an Army or Air Force area, ask your unit what the crew needs for entry and tell us at the survey.',
      ],
    },
    {
      q: 'What happens if the Tangri floods near our moving date?',
      a: [
        'In early July 2023 the Tangri breached its banks and affected about 50 villages in the district, and in September 2025 it flooded the Cantt industrial area. If water is on the roads near your date, we move the date or the time, and goods that are already packed can wait in storage until the road is clear.',
      ],
    },
    {
      q: 'Do you move households from Ambala to Delhi and other cities?',
      a: [
        `Yes. Ambala to Delhi is about ${km('Delhi')} km by road, to Noida ${km('Noida')} km and to Gurugram ${km('Gurugram')} km. We also move families to Dehradun (${km('Dehradun')} km), Jammu (${km('Jammu')} km), Jaipur, Mumbai, Bengaluru and other cities, with extra protective packing, an agreed delivery date and optional transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Ambala?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes and scooters are packed in foam, corrugated sheets and stretch film. We collect from your door in Ambala City or the Cantt, so you do not have to take the vehicle anywhere yourself.',
      ],
    },
    {
      q: 'Can you shift a scientific instruments unit or shop in Ambala Cantt?',
      a: [
        'Yes. Glassware, electronic and educational instruments and laboratory apparatus are packed in foam and wooden crates, labelled by batch and moved in closed container trucks. We visit first to list the stock and machines, and can move after hours or over a weekend so the unit loses as little working time as possible.',
      ],
    },
    {
      q: 'Do you have an office in Ambala?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Ambala by road, and our branch in Dhakoli, Zirakpur is ${toDhakoli} km away on the Chandigarh road. Our crews cover Ambala City, Ambala Cantt and the villages around them from these offices.`,
      ],
    },
  ],

  reviews: ['Priya Malhotra', 'Vikas Mehta', 'Amit Singh'],
  guides: [
    { href: '/blog/packers-and-movers-in-ambala-affordable-relocation-guide', label: 'Packers and movers in Ambala: a relocation guide' },
    { href: '/blog/packers-and-movers-ambala-best-price-guaranteed', label: 'Packers and movers in Ambala: understanding the price' },
    { href: '/blog/car-transportation-services-between-cities-in-india', label: 'Car transport between cities in India' },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
  ],
  sources: [
    { label: 'Census 2011 town populations, Haryana (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/haryana/' },
    { label: 'Ambala district administration', url: 'https://ambala.gov.in/' },
    { label: 'Ambala district administration: about the district', url: 'https://ambala.gov.in/about-district/' },
    { label: 'Ambala district administration: how to reach', url: 'https://ambala.gov.in/how-to-reach/' },
    { label: 'Wikipedia: Ambala', url: 'https://en.wikipedia.org/wiki/Ambala' },
    { label: 'Wikipedia: Ambala Cantonment', url: 'https://en.wikipedia.org/wiki/Ambala_Cantonment' },
    { label: 'Wikipedia: National Highway 44', url: 'https://en.wikipedia.org/wiki/National_Highway_44_(India)' },
    { label: 'Wikipedia: Ambala-Chandigarh Expressway', url: 'https://en.wikipedia.org/wiki/Ambala%E2%80%93Chandigarh_Expressway' },
    { label: 'Wikipedia: railway stations in Haryana', url: 'https://en.wikipedia.org/wiki/List_of_railway_stations_in_Haryana' },
    {
      label: 'Onmanorama: Rafales formally inducted at Ambala (2020)',
      url: 'https://www.onmanorama.com/news/india/2020/09/10/rafales-formally-inducted-into-iaf-fleet.html',
    },
    {
      label: 'The Tribune: Ambala scientific manufacturers seek support (2024)',
      url: 'https://www.tribuneindia.com/news/haryana/ambala-scientific-manufacturers-urge-centre-for-revival-support/amp',
    },
    {
      label: 'The Tribune: Ambala cloth market',
      url: 'https://www.tribuneindia.com/news/haryana/border-closure-ambala-cloth-market-feels-the-pinch-591166/amp',
    },
    {
      label: 'The Tribune: Tangri floods industrial area and NH-444A (2025)',
      url: 'https://www.tribuneindia.com/news/haryana/tangri-leaves-industrial-area-nh-444a-inundated-in-ambala',
    },
    {
      label: 'The Tribune: waterlogging in Ambala City (2023)',
      url: 'https://www.tribuneindia.com/news/chandigarh/civic-bodys-monsoon-ready-claim-belied-in-ambala-city-524069',
    },
    {
      label: 'The Tribune: parking and jams in Ambala Sadar market',
      url: 'https://www.tribuneindia.com/news/haryana/haphazard-parking-triggers-frequent-traffic-jams-in-ambala-sadar-area-market/amp',
    },
    { label: 'The Tribune: Ambala Cantt on red alert (2018)', url: 'https://www.tribuneindia.com/news/archive/haryana/ambala-cantt-on-red-alert-548646' },
    {
      label: 'Down To Earth: the Ghaggar and its tributaries in the July 2023 floods',
      url: 'https://www.downtoearth.org.in/news/natural-disasters/a-dead-ghaggar-and-its-tributaries-wrought-havoc-in-haryana-early-july-here-is-how-90671',
    },
    {
      label: 'The Tribune: Ambala colonies after the Tangri recedes',
      url: 'https://www.tribuneindia.com/news/haryana/as-tangri-water-recedes-from-ambala-colonies-residents-struggle-with-sludge-left-behind',
    },
  ],
  updated: '2026-10-20',
};
