import photo from '@/assets/images/locations/pinjore.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO, type DestinationName } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/pinjore'];
const fromOffice = Math.round(geo.kmFromHeadOffice);
const toPanchkula = Math.round(geo.kmToLocation['/panchkula']);
const toBaddi = Math.round(geo.kmToLocation['/baddi']);
const toDhakoli = Math.round(geo.kmToLocation['/dhakoli-zirakpur']);
const toRampur = Math.round(geo.kmToLocation['/rampur-bushahr-himachal']);
const km = (d: DestinationName) => Math.round(geo.kmTo[d]);

export const pinjore: LocationContent = {
  path: '/pinjore',
  name: 'Pinjore',
  district: 'Panchkula',
  state: 'Haryana',
  region: 'Haryana',
  placeType: 'City',

  title: 'Packers and Movers in Pinjore, Haryana',
  description:
    'Packers and movers in Pinjore, Haryana for house, office, car and bike shifting in the town, HMT Township and Kalka. Book a free survey and written quote.',
  primaryKeyword: 'packers and movers in pinjore',
  keywords: [
    'packers and movers pinjore',
    'packers and movers pinjore haryana',
    'movers and packers pinjore',
    'packers and movers charge',
    'packers and movers cost',
    'cost of packers for moving',
    'movers and packers for few items',
    'packers and movers near me',
    'house shifting pinjore',
    'car transport pinjore',
    'pinjore packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Pinjore</span>
    </>
  ),
  kicker: `Panchkula district, Haryana · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport in Pinjore, the HMT Township and the villages around them. A free survey, a written quote, and moves planned around the Baddi truck traffic and the roads into Himachal.',
  highlights: [
    'Free survey in Pinjore, HMT Township and Kalka',
    'Moves to Panchkula planned as local jobs',
    'Moves to Baddi, Shimla and the rest of Himachal',
    'Written quote with no hidden charges',
  ],
  photo: {
    image: photo,
    alt: 'Sheesh Mahal at Yadavindra Gardens, Pinjore, seen from inside the Rang Mahal across a long fountain pool',
    caption: 'Sheesh Mahal, Yadavindra Gardens, Pinjore',
    author: 'Unpetitprole',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pinjore_Mughal_Gardens.jpg',
    position: '50% 50%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '35,912',
      note: 'Pinjore Municipal Committee; HMT Pinjore was counted separately (3,873)',
      source: { label: 'Census 2011 via citypopulation.de', url: 'https://www.citypopulation.de/en/india/haryana/' },
    },
    {
      label: 'Tehsil',
      value: 'Kalka',
      note: 'Panchkula district; the tehsil also has Kalka town and HMT Pinjore',
      source: { label: 'Panchkula district administration', url: 'https://panchkula.nic.in/demography/' },
    },
    {
      label: 'Highways',
      value: 'NH 5 and NH 105',
      note: 'NH 105 to Baddi, Nalagarh and Swarghat starts at Pinjore',
      source: { label: 'Wikipedia: National Highway 105', url: 'https://en.wikipedia.org/wiki/National_Highway_105_(India)' },
    },
    {
      label: 'Nearest station',
      value: 'KLK',
      note: 'Kalka, about 7 km by road from Yadavindra Gardens',
      source: { label: 'Panchkula district: Yadavindra Gardens', url: 'https://panchkula.nic.in/tourist-place/yadavindra_garden_pinjore' },
    },
  ],

  intro: {
    title: (
      <>
        House and office shifting <span className="hl">in Pinjore</span>
      </>
    ),
    body: [
      <>
        We work as packers and movers in Pinjore for homes in the town, the HMT Township and the villages around
        them, from our head office in Manimajra, {fromOffice} km away by road. Pinjore is in Panchkula district and
        falls in Kalka tehsil, on NH 5 between Panchkula and Kalka. It was part of the Panchkula Municipal Corporation
        until July 2020, when Kalka and Pinjore left it to get their own municipal council status.
      </>,
      <>
        The 2011 Census counted 35,912 people in the Pinjore Municipal Committee. HMT, which set up one of its machine
        tool units here, has its own township, HMT Pinjore, which was counted separately with 3,873. The town is best
        known for Yadavindra Gardens, a Mughal-style garden laid out in the 17th century by Nawab Fidai Khan and later
        restored by Maharaja Yadavindra Singh of Patiala, after whom it is now named. The Bhima Devi temple complex
        beside it was excavated in 1974 and has an open-air site museum.
      </>,
      <>
        Pinjore is also where NH 105 to Baddi, Nalagarh and Swarghat begins, while NH 5 carries on past Kalka
        towards Shimla. Kalka, the next town, is the terminus of the Delhi-Kalka line and the start of the Kalka-Shimla
        Railway. So besides moves within the town and to Panchkula, {toPanchkula} km away, we plan house and office
        moves from Pinjore into Himachal, store goods between homes, and carry cars and bikes to cities across India.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Packing and moving for homes in Pinjore town, the HMT Township, Surajpur and the villages nearby, with help unpacking at the new address.',
    '/office-shifting':
      'Shops along the highway, offices and small units in Pinjore and Kalka, moved after hours so work stops for as little time as possible.',
    '/warehouse-storage':
      'Short or long-term storage when the new house, in Pinjore or in the hills, is not ready on your moving date.',
    '/car-transportation':
      'Car carrier pickup from your Pinjore address to any city in India, with a photo inspection before loading.',
    '/bike-transportation':
      'Bikes and scooters wrapped in foam, corrugated sheets and stretch film for the trip into Himachal or across India.',
  },

  localities: {
    title: (
      <>
        Pinjore, HMT Township <span className="hl">and nearby villages</span>
      </>
    ),
    lead: 'We cover the town and its colonies, the HMT Township, Kalka and Surajpur on either side, and the villages served by the Pinjore post office.',
    items: [
      'Saini Mohalla',
      'Shiv Colony',
      'Bitna Colony',
      'Bitna Road',
      'Ratpur Colony',
      'Pragati Vihar',
      'Dharampur',
      'Ishar Nagar',
      'HMT Township',
      'Surajpur',
      'Kalka',
      'Sukhomajri',
      'Basolan',
      'Nanakpur',
      'Mallah',
      'Damaloan',
      'Chiken',
    ],
    source: { label: 'Wikipedia: Pinjore, and India Post', url: 'https://en.wikipedia.org/wiki/Pinjore' },
  },
  pins: [
    { pin: '134102', offices: ['Pinjore', 'Basolan', 'Chiken', 'Damaloan', 'Mallah', 'Nanakpur'] },
    { pin: '134101', offices: ['H.M.T.Pinjore (HMT Township)'] },
    { pin: '134104', offices: ['C.R.P.F. Pinjore'] },
  ],

  conditions: {
    title: (
      <>
        Before you <span className="hl">move in Pinjore</span>
      </>
    ),
    lead: 'Pinjore sits on the main roads into Himachal, so truck traffic and tolls shape most moving days here. We plan for both during the survey.',
    items: [
      {
        icon: 'truck',
        title: 'Baddi-bound trucks',
        text: 'Hundreds of heavy vehicles heading for the Baddi industrial area pass through Pinjore town every day, and residents report frequent jams. Trucks and roadways buses kept using the town road even after the Pinjore-Parwanoo bypass opened in 2012. We fix the loading time with this traffic in mind and park off the main road where we can.',
      },
      {
        icon: 'route',
        title: 'The Surajpur-Sukhomajri bypass',
        text: 'A 7.70 km bypass from Surajpur to Sukhomajri was built at about Rs 90 crore to take this traffic out of Pinjore, but in January 2022 it could not be used because its two railway underpasses had not been built. We could not confirm that it has opened since, so we plan the route through town.',
      },
      {
        icon: 'doc',
        title: 'Chandimandir toll',
        text: 'Trucks that use the Pinjore-Parwanoo bypass pay toll at the Chandimandir toll plaza, where long queues were reported when the bypass opened. For moves towards Parwanoo and Shimla, we include the toll in your written quote, so it is not a surprise on the day.',
      },
      {
        icon: 'shield',
        title: 'Heat and rain',
        text: 'Summer temperatures in Pinjore average about 35 °C, and most of the rain falls in July, August and September. In summer we load medicines and electronics last. In the monsoon we cover cartons and furniture with plastic sheets and load from as close to the door as we can.',
      },
      {
        icon: 'pin',
        title: 'Three Pinjore PIN codes',
        text: 'India Post lists three offices with different PINs: Pinjore (134102), H.M.T. Pinjore (134101) and C.R.P.F. Pinjore (134104). Give us the full address with the right PIN at both ends, so the survey team, the driver and the insurance papers all carry the same address.',
      },
      {
        icon: 'cal',
        title: 'Mango Festival days',
        text: 'Yadavindra Gardens hosts an annual Mango Festival. If your home is near the gardens, check whether your moving date falls during the festival, and we will plan parking and the loading time around the visitors it brings.',
      },
    ],
  },

  extra: {
    id: 'pinjore-to-himachal',
    toc: 'Moves into Himachal',
    eyebrow: 'Hill moves',
    title: (
      <>
        Moving from Pinjore <span className="hl">to Baddi, Shimla and Himachal</span>
      </>
    ),
    body: [
      <>
        Two national highways leave Pinjore for Himachal Pradesh. NH 105 starts here and runs 67 km to Swarghat
        through Baddi and Nalagarh, which puts Baddi {toBaddi} km away by road. NH 5 continues past Kalka towards
        Shimla, {km('Shimla')} km from Pinjore, and the Pinjore-Parwanoo bypass, open since April 2012, takes through
        traffic around Pinjore and Kalka.
      </>,
      <>
        A move into the hills is packed like any long-distance move: every carton sealed and labelled, furniture
        wrapped in foam and stretch film, and the load tied down with ropes and straps so nothing shifts on the way. We
        do not quote drive times for hill roads, because traffic and weather change them, but we agree the delivery
        date in your written quote.
      </>,
      <>
        For moves further up the Shimla road, our branch at Rampur Bushahr, {toRampur} km from Pinjore by road, helps
        at the far end with unloading and unpacking. Our guide to{' '}
        <AppLink href="/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them">
          the challenges of moving to Shimla
        </AppLink>{' '}
        covers what to expect at the hill end.
      </>,
    ],
    points: [
      'Tell us about the last stretch to the new house, including any steps',
      'Keep warm clothes and medicines in a bag that travels with you',
      'Confirm parking for the truck at the hill end before the day',
    ],
  },

  routes: {
    title: (
      <>
        Routes and distances <span className="hl">from Pinjore</span>
      </>
    ),
    lead: `Shimla is ${km('Shimla')} km from Pinjore by road and Ludhiana ${km('Ludhiana')} km, with Delhi ${km('Delhi')} km in the other direction. These are the road distances on the usual routes.`,
    destinations: ['Shimla', 'Ludhiana', 'Dehradun', 'Amritsar', 'Manali', 'Delhi', 'Noida', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Bengaluru'],
    note: `Closer to home, Baddi is ${toBaddi} km away on NH 105 and Panchkula ${toPanchkula} km. Distances are by road on the usual route. Time on the road depends on traffic, weather and the size of the vehicle, so we confirm the delivery date in your quote.`,
  },

  cost: {
    title: (
      <>
        Packers and movers cost <span className="hl">in Pinjore</span>
      </>
    ),
    lead: 'There is no fixed rate card for Pinjore, because a 1 BHK in Saini Mohalla and a house in the HMT Township can differ a lot in volume and access. These are the things that change the price.',
    items: [
      {
        title: 'Size of the load',
        text: 'A few items, such as a fridge, a bed and some cartons, travel in a tempo. A full house needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Moves within Pinjore, or to Kalka and to Panchkula ${toPanchkula} km away, are local jobs. Pinjore to Delhi is ${km('Delhi')} km by road, and longer moves also cover fuel, tolls and the driver’s time.`,
      },
      {
        title: 'Tolls and route',
        text: 'Moves towards Parwanoo and Shimla on the bypass pay toll at the Chandimandir toll plaza, which we include in the quote.',
      },
      {
        title: 'Floors and access',
        text: 'Stairs, a long carry from the truck to the door and loading beside the busy town road all add time.',
      },
      {
        title: 'Packing required',
        text: 'Full packing costs more than packing only the fragile things. Hill moves need extra wrapping and tying down, and wooden crates for glass are quoted separately.',
      },
      {
        title: 'Moving date',
        text: 'Weekends and month-ends book up first, as do the festive and wedding seasons. Booking one to two weeks ahead gives you more choice.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Pinjore?',
      a: [
        'It depends on the volume of goods, the floors and access at both ends, the packing you need, the distance and the date. A local shift within Pinjore costs far less than a 3 BHK move to another state.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send photos or a video of your goods on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Can you move just a few items in Pinjore?',
      a: [
        'Yes. For a few items, such as a fridge, a washing machine, a bed and some cartons, we send a tempo or mini truck instead of a full-size truck, so the vehicle matches the load. The items are packed and wrapped the same way as in a full house move.',
      ],
    },
    {
      q: 'Which areas around Pinjore do you cover?',
      a: [
        'All of Pinjore town, including Saini Mohalla, Shiv Colony, Bitna Colony, Ratpur Colony, Pragati Vihar and Ishar Nagar, as well as the HMT Township, Surajpur and Kalka, and villages such as Basolan, Nanakpur, Mallah and Damaloan. If your colony or village is not listed here, ask us: we cover the whole stretch between Panchkula and Kalka.',
      ],
    },
    {
      q: 'Does the Baddi truck traffic affect moving day in Pinjore?',
      a: [
        'It can. Hundreds of heavy vehicles bound for the Baddi industrial area pass through the town daily, and the Surajpur-Sukhomajri bypass meant to take them out could not be used in January 2022. We fix the loading time with this traffic in mind and park off the main road where we can.',
      ],
    },
    {
      q: 'Is a move from Pinjore to Panchkula or Chandigarh a local move?',
      a: [
        `Yes. Panchkula is ${toPanchkula} km from Pinjore by road and our Manimajra office ${fromOffice} km, so these moves are planned and priced as local jobs. A small home can usually be packed, moved and unloaded in a single day, and for a larger home packing can start a day early so that moving day is shorter.`,
      ],
    },
    {
      q: 'Do you move households from Pinjore to Delhi and other cities?',
      a: [
        `Yes. Pinjore to Delhi is about ${km('Delhi')} km by road, to Noida ${km('Noida')} km and to Gurugram ${km('Gurugram')} km. We also move families to Ludhiana (${km('Ludhiana')} km), Dehradun (${km('Dehradun')} km), Jaipur, Mumbai, Bengaluru and other cities, with extra protective packing, an agreed delivery date and optional transit insurance.`,
      ],
    },
    {
      q: 'Can you move us from Pinjore to Baddi, Shimla or further into Himachal?',
      a: [
        `Yes. Baddi is ${toBaddi} km away on NH 105, which starts at Pinjore, and Shimla is ${km('Shimla')} km away on NH 5. For moves further up the Shimla road, our branch at Rampur Bushahr, ${toRampur} km from Pinjore, helps at the far end.`,
      ],
    },
    {
      q: 'Can you transport my car or bike from Pinjore?',
      a: [
        'Yes. Cars go on open or closed car carriers after a photo inspection at pickup, where we note the registration, an HR-49 number for vehicles registered in Pinjore. Bikes are packed in foam, corrugated sheets and stretch film, and either can travel with your household goods or on its own.',
      ],
    },
    {
      q: 'Do you have an office in Pinjore?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Pinjore by road, and our branch in Dhakoli, Zirakpur is ${toDhakoli} km away. Our crews cover Pinjore, Kalka and the villages around them from these offices, and we are open 24×7 to book a survey.`,
      ],
    },
  ],

  reviews: ['Vikas Mehta', 'Amit Singh'],
  guides: [
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Moving to Shimla: the challenges and how movers handle them',
    },
    { href: '/blog/tips-for-a-safe-move-by-apple-logistics-packers-and-movers-panchkula', label: 'Tips for a safe move in Panchkula' },
    {
      href: '/blog/hidden-charges-to-watch-out-for-in-moving-quotes-panchkulas-honest-moving-guide',
      label: 'Hidden charges to watch for in moving quotes',
    },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport your car or bike to another city' },
  ],
  sources: [
    { label: 'Census 2011 town population (citypopulation.de)', url: 'https://www.citypopulation.de/en/india/haryana/' },
    { label: 'Panchkula district administration: demography', url: 'https://panchkula.nic.in/demography/' },
    { label: 'Panchkula district administration: Yadavindra Gardens', url: 'https://panchkula.nic.in/tourist-place/yadavindra_garden_pinjore' },
    { label: 'Wikipedia: Pinjore', url: 'https://en.wikipedia.org/wiki/Pinjore' },
    { label: 'Wikipedia: Panchkula (municipal split of July 2020)', url: 'https://en.wikipedia.org/wiki/Panchkula' },
    { label: 'Wikipedia: National Highway 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    { label: 'Wikipedia: National Highway 105', url: 'https://en.wikipedia.org/wiki/National_Highway_105_(India)' },
    { label: 'Wikipedia: Bhima Devi Temple Site Museum', url: 'https://en.wikipedia.org/wiki/Bhima_Devi_Temple_Site_Museum' },
    { label: 'HMT Machine Tools: Pinjore unit', url: 'https://www.hmtmachinetools.com/?p=695' },
    {
      label: 'The Tribune: Surajpur-Sukhomajri bypass work hits roadblock (2022)',
      url: 'https://www.tribuneindia.com/news/chandigarh/rs-90-cr-surajpur-sukhomajri-bypass-work-hits-roadblock-357165',
    },
    { label: 'The Tribune: Pinjore-Parwanoo bypass opens to traffic (April 2012)', url: 'https://www.tribuneindia.com/2012/20120405/cth1.htm' },
    { label: 'The Tribune: trucks still pass through Pinjore town (April 2012)', url: 'https://www.tribuneindia.com/2012/20120407/cth1.htm' },
  ],
  updated: '2026-10-20',
};
