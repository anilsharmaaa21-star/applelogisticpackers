import photo from '@/assets/images/locations/ramgarh-jalandhar.jpg';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/ramgarh-jalandhar'];
const km = (n: number) => Math.round(n);
const fromOffice = km(geo.kmFromHeadOffice);
const toDelhi = km(geo.kmTo.Delhi);
const toMohali = km(geo.kmToLocation['/mohali']);

export const jalandhar: LocationContent = {
  path: '/ramgarh-jalandhar',
  name: 'Jalandhar',
  district: 'Jalandhar',
  state: 'Punjab',
  region: 'Punjab',
  placeType: 'City',

  title: 'Packers and Movers in Jalandhar, Punjab',
  description:
    'Packers and movers in Jalandhar for house, office, car and bike shifting from Model Town to Jalandhar Cantt, plus Phillaur and Ramgarh. Get a free quote.',
  primaryKeyword: 'packers and movers in jalandhar',
  keywords: [
    'packers and movers in jalandhar punjab',
    'packers and movers in jalandhar city',
    'packers and movers in jalandhar cantt',
    'packers and movers jalandhar price',
    'movers and packers jalandhar',
    'movers and packers jalandhar price list',
    'best packers and movers in jalandhar',
    'packers and movers jalandhar reviews',
    'movers and packers delhi to jalandhar',
    'packers and movers from delhi to jalandhar',
    'car transport in jalandhar',
    'car carrier jalandhar',
    'bike transport jalandhar',
  ],

  h1: (
    <>
      Packers and Movers in <span>Jalandhar</span>
    </>
  ),
  kicker: `Jalandhar district, Punjab · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office and factory moves, storage, and car and bike transport across Jalandhar city and Cantonment, and in Phillaur tehsil, including Ramgarh village. A free survey in person or by video call, and a written quote before we pack anything.',
  highlights: [
    'Free survey in person or by video call',
    'Written quote with no hidden charges',
    'Plastic sheeting on monsoon moves',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Yellow Jalandhar City Jn station sign in Punjabi, Hindi and English beside a passenger train hauled by an Indian Railways electric locomotive',
    caption: 'Jalandhar City Junction railway station',
    author: 'Sid Sharma5911',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jalandhar_City_junction.jpg',
    position: '50% 40%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '8,68,929',
      note: 'Jalandhar Municipal Corporation with outgrowth; the Cantonment, counted separately, had 47,845',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/punjab/0303__jalandhar/' },
    },
    {
      label: 'District (2011)',
      value: '21,93,590',
      note: 'Population of Jalandhar district, Census 2011',
      source: { label: 'District administration', url: 'https://jalandhar.nic.in/demography' },
    },
    {
      label: 'Railway station',
      value: 'JUC',
      note: 'Jalandhar City Junction, on the Ambala-Attari main line',
      source: { label: 'Wikipedia: Jalandhar City station', url: 'https://en.wikipedia.org/wiki/Jalandhar_City_railway_station' },
    },
    {
      label: 'Highways',
      value: 'NH 44 and NH 3',
      note: 'They meet at Jalandhar; NH 3 runs on to Hoshiarpur and Himachal',
      source: { label: 'Wikipedia: NH 3', url: 'https://en.wikipedia.org/wiki/National_Highway_3_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        Moving home or business <span className="hl">in Jalandhar</span>
      </>
    ),
    body: [
      <>
        Apple Logistics is based in Chandigarh, {fromOffice} km from Jalandhar by road, and our crews handle house and
        office moves in Jalandhar city, the Cantonment and the rest of the district. When you hire packers and movers
        in Jalandhar from outside the city, ask how the survey and moving day will work. With us, the survey is free,
        in person or on a WhatsApp video call, and the written quote has no hidden charges.
      </>,
      <>
        The Jalandhar Municipal Corporation, with its outgrowth, had 8,68,929 residents at the 2011 Census, and
        Jalandhar Cantonment, counted separately, had 47,845. The district has five tehsils: Jalandhar-I,
        Jalandhar-II, Nakodar, Phillaur and Shahkot. The city sits where NH 44, from Delhi through Ludhiana to Jammu,
        meets NH 3, which runs from Attari and Amritsar through Jalandhar to Hoshiarpur and Himachal Pradesh.
        Jalandhar City Junction is on the Ambala-Attari main line, with lines to Jammu and Firozpur branching from it.
      </>,
      <>
        Jalandhar district makes around 90% of the sports goods produced in Punjab, and the city has an Industrial Focal Point, a Leather Complex and a Sports and Surgical Goods Complex. A move here
        may be a house in Model Town or Urban Estate, a home in the Cantonment or a shop with stock and fittings. We
        also cover Ramgarh, a village in Phillaur tehsil about 45 km from the city, as explained further down.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for houses and flats across the city, from Model Town and Urban Estate to Jalandhar Cantonment, with help unpacking at the new home.',
    '/office-shifting':
      'Offices, shops and units in the Industrial Focal Point, the Leather Complex and the Sports and Surgical Goods Complex, with stock in closed container trucks.',
    '/warehouse-storage':
      'Short or long-term storage when your move-out and move-in dates do not line up, or during a transfer to another city.',
    '/car-transportation':
      'Car carriers from Jalandhar to Chandigarh, Delhi and other cities, with a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, moved with your goods or on their own.',
  },

  localities: {
    title: (
      <>
        Colonies and markets across <span className="hl">Jalandhar</span>
      </>
    ),
    lead: 'We move homes and businesses in the city’s colonies, the Cantonment and Phillaur tehsil. These are some of the areas we cover by name.',
    items: [
      'Model Town',
      'Model House',
      'New Jawahar Nagar',
      'Guru Teg Bahadur Nagar',
      'Urban Estate Phase I',
      'Urban Estate Phase II',
      'Defence Colony',
      'Central Town',
      'Mai Hiran Gate',
      'Shiv Vihar',
      'Mithapur',
      'Latifpura',
      'Basti Sheikh',
      'Basti Bawa Khel',
      'Rama Mandi',
      'Bhargo Camp',
      'Navi Baradari',
      'Bootan Mandi',
      'Dakoha',
      'Paragpur',
      'Jalandhar Heights',
      'Jalandhar Cantonment',
      'Phillaur',
      'Ramgarh (Phillaur tehsil)',
    ],
    source: { label: 'The Tribune and Jalandhar district sources', url: 'https://jalandhar.nic.in/police/' },
  },
  pins: [
    {
      pin: '144001',
      offices: [
        'Jalandhar City',
        'General Bus Stand (Jalandhar)',
        'Railway Road (Jalandhar)',
        'Lajpat Nagar (Jalandhar)',
        'Sant Nagar (Jalandhar)',
        'Shakti Nagar (Jalandhar)',
      ],
    },
    { pin: '144002', offices: ['Basti Sheikh', 'Basti Danishmandan', 'Basti Guzan', 'Basti Nau'] },
    { pin: '144003', offices: ['Model Town (Jalandhar)', 'Model House', 'Bhargav Camp (Bhargo Camp)', 'Khurla', 'Wadala'] },
    { pin: '144004', offices: ['Industrial Town', 'Hoshiarpur Road', 'Guru Ravidass Road', 'Preet Nagar (Jalandhar)', 'Sodal Road'] },
    { pin: '144005', offices: ['Jalandhar Cantt', 'Rama Mandi', 'Sadar Bazar Jalandhar Cantt'] },
    { pin: '144021', offices: ['Basti Bawa Khel'] },
    { pin: '144022', offices: ['Urban Estate (Jalandhar)', 'Mithapur', 'Phophliwar'] },
    { pin: '144023', offices: ['Dakoha'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Jalandhar</span>
      </>
    ),
    lead: 'Rain, fog, highway traffic and a road under widening all affect moves in and out of Jalandhar. We plan for them during the survey.',
    items: [
      {
        icon: 'shield',
        title: 'Monsoon waterlogging',
        text: 'Heavy rain on 1 September 2025 left Model Town, New Jawahar Nagar, Guru Teg Bahadur Nagar, Urban Estate, Defence Colony and Central Town waterlogged, along with the bus stand parking. On monsoon moves in these colonies, we wrap goods in plastic sheets and avoid loading in standing water.',
      },
      {
        icon: 'clock',
        title: 'Winter fog',
        text: 'Dense fog slows winter travel around Jalandhar: on 18 January 2024, most mail and express trains at the station ran 1 to 11 hours late. For winter moves on NH 44, we drive in daylight where we can and allow for fog in the delivery date.',
      },
      {
        icon: 'route',
        title: 'Rama Mandi and NH 3',
        text: 'Congestion is reported at Rama Mandi and Adampur on the Jalandhar-Hoshiarpur road (NH 3), whose 58 km section is being widened to four lanes. For homes near Rama Mandi, or moves towards Hoshiarpur and Himachal, we plan the truck’s timing around this road.',
      },
      {
        icon: 'truck',
        title: 'Heavy traffic at Ladhowal',
        text: 'The Ladhowal toll plaza on NH 44 near Ludhiana handled more than 80,000 vehicles a day in 2024. Moves from Jalandhar towards Ludhiana, Chandigarh and Delhi use this road, so we start long-distance trips early in the day.',
      },
      {
        icon: 'box',
        title: 'Summer heat',
        text: 'Jalandhar has long, hot summers, with average highs around 41 °C. Medicines, candles, cosmetics and electronics are best carried by you or loaded last, so they spend less time in a closed truck on a long run to Delhi or Mumbai.',
      },
      {
        icon: 'office',
        title: 'Industrial areas',
        text: 'Jalandhar’s industrial areas include the Industrial Focal Point with its extension, the Leather Complex and the Sports and Surgical Goods Complex. For a unit or shop move, we visit first to see the stock, the loading area and the gate rules, then quote for the crew and a closed container truck.',
      },
    ],
  },

  extra: {
    id: 'ramgarh-phillaur',
    toc: 'Ramgarh and Phillaur',
    eyebrow: 'Phillaur tehsil',
    title: (
      <>
        Ramgarh village and <span className="hl">Phillaur tehsil</span>
      </>
    ),
    body: [
      <>
        Ramgarh is a village and gram panchayat in Phillaur tehsil of Jalandhar district, with 2,909 people in 567
        households at the 2011 Census. It is not a colony inside Jalandhar city. It lies about 45 km from the city and
        about 16 km from Ludhiana, and its nearest railway station is Phillaur Junction, on the Ambala-Attari line.
      </>,
      <>
        Phillaur, the tehsil town next to it, had 24,688 people in its municipal council area in 2011, and the whole
        tehsil had 3,81,732. The town is on the Sutlej and on the old Grand Trunk Road between Ludhiana and Jalandhar,
        and Phillaur Fort, also called the Ranjit Singh Fort, houses a police training academy. Sources disagree on
        how far Ramgarh is from Phillaur town, so share your exact address when you ask for a quote.
      </>,
      <>
        For moving, Ramgarh is on the Ludhiana side of the district. A move to Ludhiana is a short trip, while a move
        to Chandigarh or Delhi joins NH 44 and passes the Ladhowal toll plaza. We survey and quote for Ramgarh and
        Phillaur the same way as for the city.
      </>,
    ],
    points: [
      'Give us the village name and a landmark near your house',
      'Tell us whether a full-size truck can reach your door',
      'Send a video of your goods on WhatsApp to save a survey visit',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">to and from Jalandhar</span>
      </>
    ),
    lead: `People search most for moves between Delhi and Jalandhar, about ${toDelhi} km apart by road. We also move families to Chandigarh and Mohali, ${toMohali} km away, and to the hills and cities across India. These are road distances from Jalandhar on the usual routes.`,
    destinations: ['Ludhiana', 'Amritsar', 'Jammu', 'Shimla', 'Manali', 'Dehradun', 'Delhi', 'Gurugram', 'Noida', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: 'Distances are by road on the usual route. Winter fog and heavy traffic on NH 44 can add time on the road, so we confirm the delivery date in your quote and send updates on long-distance moves.',
  },

  cost: {
    title: (
      <>
        Packers and movers price <span className="hl">in Jalandhar</span>
      </>
    ),
    lead: 'We do not publish a price list for Jalandhar, because a 1 BHK in Urban Estate and a unit with stock in the Focal Point need very different crews and trucks. These are the things that change the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A 1 BHK needs a small vehicle and a short day. A large house with heavy wooden furniture and a full kitchen needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `A move within the city costs far less than Jalandhar to Delhi, about ${toDelhi} km by road, which also covers fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Crew travel',
        text: `Our crews and trucks come from Chandigarh, ${fromOffice} km away. For a move within Jalandhar that trip is part of the quote; for a move to Chandigarh or Mohali, it is the road the truck takes anyway.`,
      },
      {
        title: 'Floors and access',
        text: 'Carrying goods down several floors without a lift, or a long walk from where the truck can stop to your door, adds time and labour.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass tops, mirrors or valuables are quoted separately.',
      },
      {
        title: 'Season and date',
        text: 'Month-ends and the festive and wedding seasons are busier. Monsoon and fog-season moves may also need extra protective packing or a wider delivery window.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Jalandhar?',
      a: [
        'The price depends on the volume of goods, the floors and lift access at both ends, how much packing you need, the distance and your moving date. A local 1 BHK move within Jalandhar costs far less than a 3 BHK move to Delhi or Bengaluru.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a list or video of your items on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Do you cover Model Town, Urban Estate and Jalandhar Cantt?',
      a: [
        'Yes. We move homes and businesses across Jalandhar, including Model Town, Urban Estate Phase I and II, Guru Teg Bahadur Nagar, Defence Colony, Rama Mandi, Basti Sheikh, Mithapur, Dakoha and Jalandhar Cantonment. We also cover Phillaur tehsil, including Phillaur town and Ramgarh village.',
      ],
    },
    {
      q: 'Is Ramgarh a part of Jalandhar city?',
      a: [
        'No. Ramgarh is a village and gram panchayat in Phillaur tehsil of Jalandhar district, about 45 km from Jalandhar city and about 16 km from Ludhiana. It had 2,909 people at the 2011 Census. We cover it, and for moves towards Chandigarh or Delhi the truck takes NH 44 through Ludhiana.',
      ],
    },
    {
      q: 'Do you move households between Delhi and Jalandhar?',
      a: [
        `Yes, in both directions. Jalandhar to Delhi is about ${toDelhi} km by road, Jalandhar to Mohali about ${toMohali} km, Amritsar ${km(geo.kmTo.Amritsar)} km and Jammu ${km(geo.kmTo.Jammu)} km. Long-distance moves get extra protective packing, an agreed delivery date, updates on the way and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Jalandhar?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes and scooters are packed in foam, corrugated sheets and stretch film. You can send a vehicle with your household goods or book car or bike transport on its own.',
      ],
    },
    {
      q: 'Do you have an office in Jalandhar?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Jalandhar by road, and our branches are in Dhakoli, Zirakpur and in Rampur Bushahr, Himachal Pradesh. For Jalandhar we survey in person or by video call, and the crew and truck travel from Chandigarh for the move.`,
      ],
    },
    {
      q: 'What should I plan for when moving in Jalandhar during the monsoon?',
      a: [
        'Jalandhar gets about 70 cm of rain a year, most of it in July and August, and heavy rain on 1 September 2025 waterlogged Model Town, Urban Estate, Defence Colony and other colonies. On monsoon moves we cover cartons and furniture in plastic sheets, keep the truck as close to the door as we can and avoid loading in standing water.',
      ],
    },
    {
      q: 'Can you move a shop or factory in the Focal Point or the Sports and Surgical Goods Complex?',
      a: [
        'Yes. We survey the unit first to see the stock, machinery, loading area and gate rules, then plan the packing, the crew and a closed container truck for commercial goods. Shop and office moves can be done after hours or on a weekend, so that work stops for as short a time as possible.',
      ],
    },
    {
      q: 'Do winter fog and highway traffic slow down long-distance moves?',
      a: [
        'They can. On 18 January 2024, dense fog made most mail and express trains at Jalandhar run 1 to 11 hours late, and the Ladhowal toll plaza on NH 44 near Ludhiana handled more than 80,000 vehicles a day in 2024. We build this into the delivery date we agree with you and send updates on the way.',
      ],
    },
  ],

  reviews: ['Priya Malhotra', 'Vikas Mehta', 'Kavita Arora'],
  guides: [
    { href: '/blog/best-packers-and-movers-jalandhar-charges-and-guide', label: 'Packers and Movers in Jalandhar: How to Choose & Charges' },
    { href: '/blog/how-to-choose-packers-and-movers-in-india', label: 'How to choose packers and movers in India' },
    { href: '/blog/car-transportation-services-between-cities-in-india', label: 'Car transport between cities in India' },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
  ],
  sources: [
    {
      label: 'Census 2011 for Jalandhar city, Cantonment and Phillaur (citypopulation.de)',
      url: 'https://www.citypopulation.de/en/india/punjab/0303__jalandhar/',
    },
    { label: 'Jalandhar district administration: demography', url: 'https://jalandhar.nic.in/demography' },
    { label: 'Jalandhar district administration: police stations and areas', url: 'https://jalandhar.nic.in/police/' },
    { label: 'Wikipedia: Jalandhar district (tehsils, sports goods)', url: 'https://en.wikipedia.org/wiki/Jalandhar_district' },
    { label: 'Wikipedia: Jalandhar (climate)', url: 'https://en.wikipedia.org/wiki/Jalandhar' },
    { label: 'Wikipedia: National Highway 44', url: 'https://en.wikipedia.org/wiki/National_Highway_44_(India)' },
    { label: 'Wikipedia: National Highway 3', url: 'https://en.wikipedia.org/wiki/National_Highway_3_(India)' },
    { label: 'Wikipedia: Jalandhar City railway station', url: 'https://en.wikipedia.org/wiki/Jalandhar_City_railway_station' },
    { label: 'Wikipedia: Phillaur Junction railway station', url: 'https://en.wikipedia.org/wiki/Phillaur_Junction_railway_station' },
    { label: 'MSME district industrial profile: Jalandhar', url: 'https://www.dcmsme.gov.in/old/dips/Jalandhar.pdf' },
    { label: 'Village directory: Ramgarh, Phillaur tehsil (Census 2011)', url: 'https://villageinfo.in/punjab/jalandhar/phillaur/ramgarh-131/' },
    { label: 'Wikipedia: Ramgarh, Jalandhar', url: 'https://en.wikipedia.org/wiki/Ramgarh,_Jalandhar' },
    {
      label: 'Phillaur tehsil population, Census 2011 (citypopulation.de)',
      url: 'https://citypopulation.de/en/india/punjab/admin/jalandhar/00211__phillaur/',
    },
    { label: 'Wikipedia: Phillaur', url: 'https://en.wikipedia.org/wiki/Phillaur' },
    {
      label: 'The Tribune: Ladhowal toll plaza traffic (2024)',
      url: 'https://www.tribuneindia.com/news/ladhowal-toll-plaza-7th-highest-collector-in-country',
    },
    {
      label: 'The Tribune: rain floods Jalandhar colonies (September 2025)',
      url: 'https://www.tribuneindia.com/news/jalandhar/torrential-rain-has-houses-outlets-in-jalandharsposh-localities-under-water/amp',
    },
    {
      label: 'The Tribune: dense fog delays trains at Jalandhar (January 2024)',
      url: 'https://www.tribuneindia.com/news/jalandhar/trains-delayed-as-dense-fog-restricts-visibility-582561',
    },
    {
      label: 'The Tribune: residents near Latifpura',
      url: 'https://www.tribuneindia.com/news/jalandhar/residents-of-areas-adjoining-latifpura-demand-eviction-of-protesters-from-road/amp',
    },
  ],
  updated: '2026-10-20',
};
