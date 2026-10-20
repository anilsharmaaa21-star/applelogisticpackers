import photo from '@/assets/images/locations/patiala.jpg';
import { SITE } from '@/lib/site';
import { GEO, type DestinationName } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/patiala'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toDhakoli = Math.round(geo.kmToLocation['/dhakoli-zirakpur']);
const toZirakpur = Math.round(geo.kmToLocation['/zirakpur']);
const toMohali = Math.round(geo.kmToLocation['/mohali']);
const toRajpura = Math.round(geo.kmToLocation['/rajpura-panjab']);
const km = (d: DestinationName) => Math.round(geo.kmTo[d]);

export const patiala: LocationContent = {
  path: '/patiala',
  name: 'Patiala',
  district: 'Patiala',
  state: 'Punjab',
  region: 'Punjab',
  placeType: 'City',

  title: 'Packers and Movers in Patiala, Punjab',
  description:
    'Packers and movers in Patiala for house, office, car and bike shifting, from the old city to Urban Estate and PDA Omaxe City. Get a free survey and quote.',
  primaryKeyword: 'packers and movers in patiala',
  keywords: [
    'packers and movers patiala',
    'packers and movers patiala price',
    'movers and packers patiala',
    'movers and packers patiala price',
    'car transport in patiala',
    'packers and movers charge',
    'house shifting patiala',
    'office shifting patiala',
    'bike transport patiala',
    'patiala packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Patiala</span>
    </>
  ),
  kicker: `Patiala district, Punjab · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport across Patiala, from Lahori Gate and Tripuri to the Urban Estate phases and PDA Omaxe City. A written quote from a survey or a WhatsApp video, and trucks timed around the city’s heavy-vehicle hours.',
  highlights: [
    'Quote from a WhatsApp video or a home survey',
    'Trucks timed around city entry hours',
    'Small loads for students and staff',
    'Written quote with no hidden charges',
  ],
  photo: {
    image: photo,
    alt: 'Carved main gateway of Qila Mubarak in Patiala, with an arched entrance below a painted upper storey',
    caption: 'Qila Mubarak, Patiala',
    author: 'Journojp',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Qila_Mubarak,_Patiala.jpg',
    position: '50% 50%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '4,46,246',
      note: 'Patiala Municipal Corporation with outgrowth',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/punjab/' },
    },
    {
      label: 'District',
      value: '3,222 sq km',
      note: 'Patiala district, with six tehsils including Rajpura and Nabha',
      source: { label: 'Patiala district administration', url: 'https://patiala.nic.in/about-district/' },
    },
    {
      label: 'Highway',
      value: 'NH 7',
      note: 'The Zirakpur-Banur-Rajpura-Patiala-Bathinda road',
      source: { label: 'Wikipedia: National Highway 7', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
    },
    {
      label: 'Railway station',
      value: 'PTA',
      note: 'Patiala, on the Rajpura-Bathinda line, electrified in 2019',
      source: { label: 'Wikipedia: Patiala railway station', url: 'https://en.wikipedia.org/wiki/Patiala_railway_station' },
    },
  ],

  intro: {
    title: (
      <>
        House and office moves <span className="hl">across Patiala</span>
      </>
    ),
    body: [
      <>
        We work as packers and movers in Patiala from our head office in Manimajra, {fromOffice} km away by road.
        Patiala is the headquarters of Patiala district, which covers 3,222 sq km of south-eastern Punjab and has six
        tehsils: Patiala, Rajpura, Nabha, Samana, Patran and Dudhan Sadhan. The town grew around Qila Mubarak, built by
        Ala Singh in 1763, and Maharaja Narinder Singh later enclosed the city with ramparts and gates. Patiala was
        also the capital of PEPSU, with Maharaja Yadavindra Singh as its Rajpramukh.
      </>,
      <>
        The Municipal Corporation, with its outgrowth, had 4,46,246 residents at the 2011 Census, in a district of
        18,95,686. The corporation is divided into 60 wards, and the Patiala Development Authority plans the wider
        urban area. Homes range from the old city markets of Adalat Bazaar and Dharampura Bazaar and the lanes near
        Lahori Gate to the Urban Estate phases, Tripuri, Leela Bhawan and PDA Omaxe City.
      </>,
      <>
        Patiala is also a city of institutions. Punjabi University, founded in 1962, has its campus on the
        Patiala-Chandigarh road about 7 km from the city, and Thapar Institute of Engineering and Technology, Rajiv
        Gandhi National University of Law, Government Medical College and Government Mohindra College are here too.
        The Netaji Subhas National Institute of Sports is housed in the old Moti Bagh palace, and Patiala Locomotive
        Works builds WAP-7 and WAG-9 electric locomotives for Indian Railways. We move families, students and staff
        across the city, store goods between homes, and carry cars and bikes to other cities.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for homes in the old city, the Urban Estate phases, Tripuri, PDA Omaxe City and every other colony, with help unpacking.',
    '/office-shifting':
      'Offices and shops on Bhupindra Road, in Leela Bhawan and in the old city markets, moved after hours or over a weekend.',
    '/warehouse-storage':
      'Short or long-term storage while the new house is made ready or a property handover is settled.',
    '/car-transportation':
      'Car carrier pickup from your Patiala address to any city in India, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, with a student’s room or a full household.',
  },

  localities: {
    title: (
      <>
        Colonies and markets <span className="hl">across Patiala</span>
      </>
    ),
    lead: 'We move homes and offices in every part of the city, from the old walled city to the newer estates. These are some of the colonies and markets we cover.',
    items: [
      'Urban Estate Phases 1 to 4',
      'PDA Omaxe City',
      'Tripuri (Tripri)',
      'Leela Bhawan',
      'Bhupindra Road',
      'Chhoti Baradari',
      'Lahori Gate',
      'Adalat Bazaar',
      'Dharampura Bazaar',
      'Sheranwala Gate',
      'Civil Lines',
      'Gobind Bagh Colony',
      'Ranjit Nagar',
      'Ravidas Nagar',
      'Virk Colony',
      'Dashmesh Nagar',
      'Anand Nagar',
      'New Officer Colony',
      'Khalsa Nagar',
      'Majithia Enclave',
      'Gurbax Colony',
      'New Lal Bagh Colony',
      'Ragho Majra',
      'Bazigar Basti',
    ],
    source: {
      label: 'The Tribune and India Post',
      url: 'https://www.tribuneindia.com/news/patiala/increasing-vehicles-on-city-roads-a-cause-of-concern-605708',
    },
  },
  pins: [
    {
      pin: '147001',
      offices: [
        'Patiala (head post office)',
        'Patiala City',
        'Civil Lines Patiala',
        'Sheran Wala Gate Patiala',
        'Bahera Road Patiala',
        'Dukhniwaran Sahib',
        'Law Court',
        'Medical College (Patiala)',
        'Ragho Majra Patiala',
        'Jaurian Bhattian',
      ],
    },
    { pin: '147002', offices: ['University(Patiala) (Punjabi University)', 'Urban Estate (Patiala)'] },
    { pin: '147003', offices: ['D C W (Patiala Locomotive Works)', 'Gurbax Colony'] },
    { pin: '147004', offices: ['Tripri', 'Tiet (Thapar Institute)', 'Govt. Printing Press', 'Mullepur', 'Nandpur Kesho'] },
    { pin: '147005', offices: ['Majithia Enclave', 'Ranbirpura', 'Kalyan'] },
    { pin: '147006', offices: ['RGNUL Punjab Patiala', 'Sidhuwal', 'Allowal', 'Bakshiwala', 'Chalela', 'Lang'] },
    { pin: '147007', offices: ['New Lal Bagh Colony', 'Passiana', 'Dakala', 'Jhandi', 'Nainkalan', 'Saphera', 'Sular', 'Wazidpur'] },
  ],

  conditions: {
    title: (
      <>
        Local rules and conditions <span className="hl">in Patiala</span>
      </>
    ),
    lead: 'Truck entry hours, crowded markets and the monsoon decide how a Patiala move is planned. We check each of them before we fix your date.',
    items: [
      {
        icon: 'clock',
        title: 'Heavy vehicle hours',
        text: 'An order of December 2024 barred heavy vehicles from 8 am to 8 pm on the city’s main stretches: the Rajpura toll to the old bus stand, Fountain Chowk, Lower Mall to Mohindra College, and on to Sanauri Adda. It ran until 5 February 2025. We check for a current order before every move and time the truck to match.',
      },
      {
        icon: 'truck',
        title: 'Market parking',
        text: 'Parking in the main markets is limited and usually full, and traffic in Dharampura Bazaar, Lahori Gate, Adalat Bazaar, Tripri market, Bhupindra Road, Leela Bhawan and Chhoti Baradari makes roadside parking the norm. For homes and shops in these areas, we load early and move goods to the truck on trolleys.',
      },
      {
        icon: 'shield',
        title: 'Badi Nadi floods',
        text: 'When the Badi Nadi overflowed in July 2023, about 30 residents of Gobind Bagh Colony had to be rescued and residents of Urban Estate Phase 2 were evacuated. The Ghaggar, the district’s main channel, also floods nearby villages in the rains. In the monsoon we keep the date flexible and can store goods if a road is under water.',
      },
      {
        icon: 'doc',
        title: 'Check the property first',
        text: 'In 2022 the Municipal Corporation still had not identified the khasra numbers of 85 colonies it had exempted from NOCs in 2012. Before you buy or rent, check the property’s status. If the handover is delayed, we can keep your goods in storage until it is settled.',
      },
      {
        icon: 'box',
        title: 'Cold winters, hot summers',
        text: 'Patiala has cold, dry winters and hot summers, with recorded extremes from -0.9 °C to 47.0 °C, and most of its 876 mm of yearly rain falls in July and August. Heat-sensitive items are best carried with you, and in the rainy months every carton is sealed and covered with plastic sheets.',
      },
      {
        icon: 'team',
        title: 'Campus and hostel moves',
        text: 'Punjabi University, Thapar Institute and RGNUL each have their own post office. For a move into or out of campus housing or a hostel, ask the campus office about entry and timing rules, and we send a vehicle sized to the load, often a tempo.',
      },
    ],
  },

  extra: {
    id: 'patiala-to-chandigarh',
    toc: 'Patiala to Chandigarh',
    eyebrow: 'Short intercity moves',
    title: (
      <>
        Shifting between <span className="hl">Patiala and the Chandigarh tricity</span>
      </>
    ),
    body: [
      <>
        NH 7 is the main road link between Patiala and the Chandigarh side. It runs from Zirakpur through Banur and
        Rajpura to Patiala and on to Bathinda. By road, Patiala is {toZirakpur} km from Zirakpur, {toMohali} km from
        Mohali and {fromOffice} km from our Manimajra office. At Rajpura, {toRajpura} km away, NH 7 meets NH 44, which
        leads to Ambala and Delhi in one direction and Ludhiana in the other.
      </>,
      <>
        The quickest way to a price is a video. Walk us through each room on a WhatsApp video call or send a
        recording, and we reply with a written quote; for large homes we also come for a survey. A truck from the
        Chandigarh side comes in past the Rajpura toll, where the stretch covered by the December 2024 order began, so
        we time its arrival around any order in force.
      </>,
      <>
        A small home can often be packed, moved and unloaded in one long day. For larger homes we pack a day early,
        so that moving day is spent on loading, the road and unloading.
      </>,
    ],
    points: [
      'Send a room-by-room video on WhatsApp for the quote',
      'Give the colony or Urban Estate phase and a nearby landmark',
      'Check parking for the truck at both ends',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Patiala</span>
      </>
    ),
    lead: `Delhi is ${km('Delhi')} km from Patiala by road and Gurugram ${km('Gurugram')} km, while Ludhiana is ${km('Ludhiana')} km to the north-west. These are the road distances on the usual routes.`,
    destinations: ['Ludhiana', 'Shimla', 'Dehradun', 'Delhi', 'Noida', 'Gurugram', 'Amritsar', 'Manali', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
  },

  cost: {
    title: (
      <>
        Packers and movers price <span className="hl">in Patiala</span>
      </>
    ),
    lead: 'We do not work from a fixed price list, because two moves of the same size in Patiala can need very different time and vehicles. These are the things that change the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A student’s room fits in a tempo. A 3 BHK house with heavy furniture needs a full-size truck and a larger crew.',
      },
      {
        title: 'Distance',
        text: `Moves within Patiala are local jobs. Patiala to Mohali is ${toMohali} km and Patiala to Delhi ${km('Delhi')} km by road, and these also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Truck entry hours',
        text: 'If a daytime heavy-vehicle order is in force, loading may have to start early or late, which changes the plan for the day.',
      },
      {
        title: 'Parking and carry',
        text: 'In the old city markets the truck may have to park some distance away, and the longer carry adds time.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile things. Wooden crates for glass or valuables are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Weekends, month-ends and the wedding season are busier. Booking one to two weeks ahead gives you more dates to choose from.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Patiala?',
      a: [
        'It depends on the volume of goods, the floors and parking at both ends, how much packing you need, the distance and the date. Shifting a student’s room within Patiala costs a fraction of moving a full house to another state.',
        `We give a written quotation with no hidden charges. Call ${SITE.phone.display} for a free survey, or send a list or video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Can I get a quote for a Patiala move without a home visit?',
      a: [
        'Yes. Send a list of your goods, photos or a short video of each room on WhatsApp, or walk us through the house on a video call, and we send a written quote. For large homes or offices we can also come for a free survey before the moving date.',
      ],
    },
    {
      q: 'Which areas of Patiala do you cover?',
      a: [
        'All of the city, including the Urban Estate phases, PDA Omaxe City, Tripuri, Leela Bhawan, Bhupindra Road, Civil Lines, Ranjit Nagar, Majithia Enclave, Gobind Bagh Colony, the old city markets at Adalat Bazaar and Dharampura Bazaar, Lahori Gate, and the Punjabi University, Thapar and RGNUL campuses.',
      ],
    },
    {
      q: 'Can a moving truck enter Patiala during the day?',
      a: [
        'Not always. A December 2024 order barred heavy vehicles from 8 am to 8 pm on the main urban stretches, including the Rajpura toll to the old bus stand and Fountain Chowk, until 5 February 2025. Such orders are time-bound, so we check for a current one before your date and plan loading around it.',
      ],
    },
    {
      q: 'Do you move households from Patiala to Delhi and other cities?',
      a: [
        `Yes. Patiala to Delhi is about ${km('Delhi')} km by road, to Gurugram ${km('Gurugram')} km and to Noida ${km('Noida')} km. We also move families to Ludhiana (${km('Ludhiana')} km), Jaipur (${km('Jaipur')} km), Mumbai, Bengaluru and other cities, with extra protective packing, an agreed delivery date and optional transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Patiala?',
      a: [
        'Yes. Cars go on open or closed car carriers after a photo inspection at pickup, where we record the condition and the PB-11 registration of a Patiala vehicle. Bikes are packed in foam, corrugated sheets and stretch film, and either can travel with your household goods or on its own.',
      ],
    },
    {
      q: 'Can you shift a small load, such as a student’s room?',
      a: [
        'Yes. For a hostel room or a single room near Punjabi University, Thapar or RGNUL, we send a tempo or mini truck with a small crew. Books, a bed, a table and a few cartons are packed the same way as a full house, and storage is available over the holidays.',
      ],
    },
    {
      q: 'Should I check anything before renting or buying in a Patiala colony?',
      a: [
        'Yes. In 2022 the Municipal Corporation still had not identified the khasra numbers of 85 colonies it had exempted from NOCs in 2012, so check a property’s status before you sign. If the handover is delayed after your old lease ends, we can keep your goods in storage until the new home is ready.',
      ],
    },
    {
      q: 'Do you have an office in Patiala?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Patiala by road, and our branch in Dhakoli, Zirakpur is ${toDhakoli} km away. Our crews travel to Patiala for surveys and moves, and most quotes can be done on WhatsApp first.`,
      ],
    },
  ],

  reviews: ['Manoj Thakur', 'Priya Malhotra'],
  guides: [
    { href: '/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh', label: 'How to get an accurate moving quote' },
    { href: '/blog/how-to-shift-household-items-from-one-city-to-another-in-chandigarh', label: 'Shifting household goods from one city to another' },
    { href: '/blog/5-tips-to-reduce-moving-expenses-when-using-packers-and-movers-chandigarh', label: 'Five ways to reduce your moving expenses' },
    { href: '/blog/vehicle-transport-vs-self-driving-which-is-safer', label: 'Vehicle transport or driving yourself: which is safer' },
  ],
  sources: [
    { label: 'Census 2011 city population (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/' },
    { label: 'Census 2011 district population (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/punjab/admin/' },
    { label: 'Patiala district administration: about the district', url: 'https://patiala.nic.in/about-district/' },
    { label: 'Patiala district administration: history', url: 'https://patiala.nic.in/history/' },
    { label: 'Wikipedia: Patiala', url: 'https://en.wikipedia.org/wiki/Patiala' },
    { label: 'Wikipedia: Punjabi University', url: 'https://en.wikipedia.org/wiki/Punjabi_University' },
    { label: 'Wikipedia: Patiala Locomotive Works', url: 'https://en.wikipedia.org/wiki/Patiala_Locomotive_Works' },
    { label: 'Wikipedia: Patiala railway station', url: 'https://en.wikipedia.org/wiki/Patiala_railway_station' },
    { label: 'Wikipedia: National Highway 7', url: 'https://en.wikipedia.org/wiki/National_Highway_7_(India)' },
    { label: 'Wikipedia: National Highway 44', url: 'https://en.wikipedia.org/wiki/National_Highway_44_(India)' },
    {
      label: 'The Tribune: heavy vehicles barred from urban areas, 8 am to 8 pm (2024)',
      url: 'https://www.tribuneindia.com/news/patiala/ban-on-entry-of-heavy-vehicles-in-urban-areas-from-8am-to-8pm/amp',
    },
    {
      label: 'The Tribune: rising vehicle numbers on Patiala roads',
      url: 'https://www.tribuneindia.com/news/patiala/increasing-vehicles-on-city-roads-a-cause-of-concern-605708',
    },
    { label: 'The Tribune: rescue work as Badi Nadi floods colonies (2023)', url: 'https://www.tribuneindia.com/news/punjab/rescue-work-on-as-villages-flooded-in-punjab-524702' },
    {
      label: 'The Tribune: Patiala MC lacks land record of 85 colonies (2022)',
      url: 'https://www.tribuneindia.com/news/patiala/patiala-mc-sans-land-record-of-85-residential-colonies-407877',
    },
    {
      label: 'The Tribune: new urban estates proposed in Patiala',
      url: 'https://www.tribuneindia.com/news/punjab/new-urban-estates-proposed-in-patiala-sangrur-samana-448719',
    },
  ],
  updated: '2026-10-20',
};
