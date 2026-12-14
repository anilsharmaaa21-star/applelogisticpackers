import photo from '@/assets/images/locations/shimla.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import { GEO } from './geo';
import type { LocationContent } from './types';

const geo = GEO.locations['/shimla'];
const km = (n: number) => Math.round(n);
const fromOffice = km(geo.kmFromHeadOffice);
const toRampur = km(geo.kmToLocation['/rampur-bushahr-himachal']);
const toDelhi = km(geo.kmTo.Delhi);

export const shimla: LocationContent = {
  path: '/shimla',
  name: 'Shimla',
  district: 'Shimla',
  state: 'Himachal Pradesh',
  region: 'Himachal Pradesh',
  placeType: 'City',

  title: 'Packers and Movers in Shimla',
  description:
    'Packers and movers in Shimla for house, office, car and bike shifting from Sanjauli to New Shimla, planned around sealed roads and snow. Get a free quote.',
  primaryKeyword: 'packers and movers in shimla',
  keywords: [
    'packers and movers shimla',
    'packers and movers shimla prices',
    'movers and packers shimla',
    'movers and packers shimla contact number',
    'best movers and packers in shimla',
    'house shifting services in shimla',
    'house shifting shimla',
    'office shift from shimla',
    'car transport in shimla',
    'bike transport shimla',
    'packers and movers delhi to shimla',
    'shimla packers and movers charges',
  ],

  h1: (
    <>
      Packers and Movers in <span>Shimla</span>
    </>
  ),
  kicker: `Shimla district, Himachal Pradesh · ${fromOffice} km from our Manimajra office`,
  lead: 'House shifting, office moves, storage, and car and bike transport across Shimla, from Sanjauli and Chotta Shimla to New Shimla and Totu. We plan each move around the city’s sealed and restricted roads, the weather and how close the truck can get to your door.',
  highlights: [
    'Free survey anywhere in the city',
    'Loading planned around sealed and restricted roads',
    'Weather checked before every move',
    'Transit insurance available',
  ],
  photo: {
    image: photo,
    alt: 'Evening on the Ridge in Shimla, with people walking past the timber-framed State Library and the yellow Christ Church against wooded hills',
    caption: 'The Ridge and Christ Church, Shimla',
    author: 'Virusism',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Ridge_Shimla_3.jpg',
    position: '50% 40%',
  },

  facts: [
    {
      label: 'Population (2011)',
      value: '1,69,578',
      note: 'Shimla Municipal Corporation, up from 1,42,555 in 2001',
      source: { label: 'Census via citypopulation.de', url: 'https://citypopulation.de/en/india/himachalpradesh/0211__shimla' },
    },
    {
      label: 'Elevation',
      value: '2,206 m',
      note: 'Average elevation of the city; Jakhoo hill rises to 2,454 m',
      source: { label: 'Wikipedia: Shimla', url: 'https://en.wikipedia.org/wiki/Shimla' },
    },
    {
      label: 'Railway station',
      value: 'SML',
      note: 'Shimla, terminus of the Kalka-Shimla Railway, at 2,075 m',
      source: { label: 'Wikipedia: Shimla railway station', url: 'https://en.wikipedia.org/wiki/Shimla_railway_station' },
    },
    {
      label: 'Highway',
      value: 'NH 5',
      note: 'Parwanoo-Solan-Shimla-Theog-Narkanda-Rampur road',
      source: { label: 'Wikipedia: NH 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    },
  ],

  intro: {
    title: (
      <>
        House and office shifting <span className="hl">in Shimla</span>
      </>
    ),
    body: [
      <>
        Shimla, the capital of Himachal Pradesh, sits at an average elevation of about 2,206 m, and the Shimla
        Municipal Corporation, covering 35.34 sq km, had 1,69,578 residents at the 2011 Census. If you are comparing
        packers and movers in Shimla, ask how each one handles what shapes every move here: the sealed and restricted
        roads, the weather, and the distance between the truck and your door.
      </>,
      <>
        The municipal corporation has 34 wards. Sanjauli is the city’s main suburb, and Dhalli, Totu and New Shimla
        were merged into the corporation in 2006-07. Cart Road is the main artery for traffic, while parts of the Mall
        Road and the roads to Lakkar Bazar and Kalibari are sealed or restricted to motor vehicles under a 2007 Act. By road
        the city is about 88 km from Kalka, at the foot of the hills, and trucks from the plains normally climb that
        stretch on NH 5. A move might be a family home in Kasumpti or New Shimla, a flat in Sanjauli or a shop near Lower Bazaar.
      </>,
      <>
        Our head office in Manimajra is {fromOffice} km away by road, and our Rampur Bushahr branch is {toRampur} km
        from Shimla, further up NH 5. We give a free pre-move survey, in person or on a WhatsApp video call, and a
        written quote. We pack and move homes, offices and shops, store goods, and carry cars and bikes between Shimla
        and the plains.
      </>,
    ],
  },

  services: {
    '/house-shifting':
      'Room-by-room packing for flats and houses across the city, with goods carried by hand between the truck and your door where the road does not reach.',
    '/office-shifting':
      'Offices and shops, including premises near the Mall and Lower Bazaar, moved at hours the road rules allow.',
    '/warehouse-storage':
      'Short or long-term storage between homes, useful when snow or a road closure pushes back the move-in date.',
    '/car-transportation':
      'Car carrier transport between Shimla and the plains or any city in India, after a photo inspection at pickup.',
    '/bike-transportation':
      'Bikes and scooters packed in foam, corrugated sheets and stretch film, sent with your goods or on their own.',
  },

  localities: {
    title: (
      <>
        Wards and neighbourhoods <span className="hl">across Shimla</span>
      </>
    ),
    lead: 'We move homes and offices in every part of the municipal area and in the villages on its edge. These are some of the areas we cover by name.',
    items: [
      'Sanjauli',
      'Dhalli',
      'Chotta Shimla',
      'Kasumpti',
      'New Shimla',
      'Khalini',
      'Vikas Nagar',
      'Panthaghati',
      'Boileauganj',
      'Summer Hill',
      'Totu',
      'Annadale',
      'Tutikandi',
      'Lakkar Bazaar',
      'Lower Bazar',
      'Ram Bazar',
      'Jakhu',
      'Engine Ghar',
      'Benmore',
      'Phagli',
      'Kachi Ghati',
      'Bhattakufar',
      'Malyana',
      'Kangna Dhar',
      'Kanlog',
    ],
    source: {
      label: 'The Tribune: Shimla Municipal Corporation wards',
      url: 'https://www.tribuneindia.com/news/himachal/shimla-municipal-corporation-election-result-congress-wins-big-wrests-civic-body-from-bjp-16401',
    },
  },
  pins: [
    { pin: '171001', offices: ['Shimla', 'Busstand', 'Combermere', 'CPRI', 'IGMC', 'Shimla High Court'] },
    { pin: '171002', offices: ['Khalini', 'HP.Sectt. (State Secretariat)', 'Shimla East'] },
    { pin: '171003', offices: ['AGPO', 'AHQ', 'Bharari', 'Bhont', 'Kaithu'] },
    { pin: '171004', offices: ['Ambedkarchowk', 'Nabha Estate'] },
    { pin: '171005', offices: ['Boileauganj', 'Chaili', 'Summerhill'] },
    { pin: '171006', offices: ['Sanjauli', 'Kamlanagar', 'Malyana', 'Poabo'] },
    { pin: '171009', offices: ['Kasumpti', 'New Shimla', 'Rajhana'] },
    { pin: '171011', offices: ['Totu', 'Jubbarhatti'] },
    { pin: '171012', offices: ['Dhalli', 'Chharabra', 'Kufri'] },
  ],

  conditions: {
    title: (
      <>
        What to know before you <span className="hl">move in Shimla</span>
      </>
    ),
    lead: 'Road rules, traffic, snow and landslides decide when and where a truck can load in Shimla. We plan for all of them during the survey.',
    items: [
      {
        icon: 'shield',
        title: 'Sealed roads',
        text: 'Sealed roads, such as the Mall Road from Chhota Shimla Chowk to Shimla Club, are closed to all motor traffic except exempted official vehicles and vehicles with a pass. For a home or shop on a sealed road, we park at the nearest point a truck may legally reach and carry the goods from there.',
      },
      {
        icon: 'clock',
        title: 'Restricted roads at night',
        text: 'Restricted roads, such as Cart Road to the Deputy Commissioner’s office and Sanjauli Chowk to the IGMC lower bifurcation, need a pass too, except between 11 pm and 7 am. For addresses on these roads, we plan loading for those night hours or with a valid pass, after checking the current rules.',
      },
      {
        icon: 'truck',
        title: 'Cart Road jams',
        text: 'Cart Road is the town’s main artery, and a heavy vehicle breaking down on it often causes long jams. About 15 lakh vehicles entered Shimla between 1 May and 15 June 2026. In the summer tourist season, we keep the truck’s time on Cart Road short and avoid the busiest days where we can.',
      },
      {
        icon: 'cal',
        title: 'Snow in winter',
        text: 'On 10 January 2022, 30 cm of snow closed most city roads, cut off upper Shimla and blocked 261 roads across the district. Snow now mostly falls in January or early February. For winter moves, we watch the forecast, keep a backup date and cover goods against wet snow.',
      },
      {
        icon: 'route',
        title: 'Landslides on NH 5',
        text: 'August is Shimla’s wettest month, with about 350 mm of rain. In August 2023, landslides at Chakki Mod in Solan district closed NH 5, heavy vehicles were barred and traffic went via Kumarhatti and Nahan. In the monsoon, we check the highway before the truck leaves and switch routes when it is shut.',
      },
      {
        icon: 'pin',
        title: 'Upper Shimla beyond Dhalli',
        text: 'Snow also blocks NH 5 beyond the city at Kufri, Fagu, Shilaru and Narkanda. On 28 December 2020, upper Shimla was cut off beyond Dhalli until the snow was cleared that afternoon. For winter moves to Theog, Narkanda or Rampur, we keep a spare day in the plan.',
      },
    ],
  },

  extra: {
    id: 'sealed-roads',
    toc: 'Sealed and restricted roads',
    eyebrow: 'Road rules',
    title: (
      <>
        Sealed and restricted roads <span className="hl">in Shimla</span>
      </>
    ),
    body: [
      <>
        Shimla controls motor traffic in its centre under the Shimla Road Users and Pedestrians (Public Safety and
        Convenience) Act, 2007. The Act has two kinds of controlled road. Sealed roads are closed to all motor vehicles
        except exempted official vehicles and vehicles with a pass. Restricted roads also need a pass, except between
        11 pm and 7 am, when no pass is required.
      </>,
      <>
        The sealed roads in the Act’s schedule include the Mall Road from Chhota Shimla Chowk to Shimla Club, Indira
        Gandhi Hospital lower bifurcation to Lakkar Bazar, and Scandal Point to Kalibari. The restricted roads include
        the Mall Road from Kennedy House Chowk to Boileauganj, Cart Road to the Deputy Commissioner’s office, and
        Sanjauli Chowk to the IGMC lower bifurcation. An amendment assented to on 11 May 2026 set the fine for driving
        without a valid pass at Rs 5,000 on a restricted road and Rs 10,000 on a sealed road.
      </>,
      <>
        The lists can be changed by notification, and a 2015 High Court order suspended permits for some Mall Road
        stretches, so please confirm the current pass rules with the Shimla district administration before your move.
        Tell us your exact address during the survey. If a truck cannot legally reach your door, we agree the nearest
        permitted loading point with you and carry the goods from there. Our guide to{' '}
        <AppLink href="/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them">
          the challenges of moving to Shimla
        </AppLink>{' '}
        covers the rest of the planning.
      </>,
    ],
    points: [
      'Check whether your address is on a sealed or restricted road',
      'Confirm the current pass rules with the district administration',
      'Agree the loading point and time with us before moving day',
    ],
  },

  routes: {
    title: (
      <>
        Popular routes <span className="hl">from Shimla</span>
      </>
    ),
    lead: `People search most for moves between Delhi and Shimla, about ${toDelhi} km apart by road. The usual way down to the plains is NH 5 through Solan and Parwanoo, and these are the road distances on the usual routes.`,
    destinations: ['Ludhiana', 'Manali', 'Dehradun', 'Amritsar', 'Delhi', 'Noida', 'Gurugram', 'Jammu', 'Jaipur', 'Mumbai', 'Hyderabad', 'Bengaluru'],
    note: 'Distances are by road on the usual route. When landslides closed NH 5 at Chakki Mod in August 2023, traffic from Chandigarh was sent via Kala Amb, Nahan and Kumarhatti or via Baddi, Nalagarh and Kunihar, so we confirm the route and the delivery date in your quote.',
  },

  cost: {
    title: (
      <>
        Packers and movers prices <span className="hl">in Shimla</span>
      </>
    ),
    lead: 'We do not publish a price list, because two moves in the same ward can differ a lot in access and carrying. These are the things that change the price.',
    items: [
      {
        title: 'Volume of goods',
        text: 'A 1 BHK flat needs a small vehicle and a short day. A large house with heavy wooden furniture needs a bigger truck and more hands.',
      },
      {
        title: 'Distance',
        text: `Moves within the city cost less than intercity moves such as Shimla to Delhi, about ${toDelhi} km by road, which also cover fuel, tolls and the driver’s time on hill roads.`,
      },
      {
        title: 'Carry from the road',
        text: 'If the truck cannot stop at your door, because of a sealed road or steps, the crew carries goods by hand, and a longer carry needs more people and time.',
      },
      {
        title: 'Road rules and timing',
        text: 'Loading on a restricted road between 11 pm and 7 am, or arranging the move around a pass, changes how we schedule the crew.',
      },
      {
        title: 'Weather and season',
        text: 'Snow, which now mostly falls in January or early February, and monsoon rain, heaviest in August, can delay a move or call for extra protective packing.',
      },
      {
        title: 'Packing required',
        text: 'Full packing of every item costs more than packing only the fragile things. Wooden crates for glass, mirrors or valuables are quoted separately.',
      },
    ],
  },

  faqs: [
    {
      q: 'How much do packers and movers charge in Shimla?',
      a: [
        'The price depends on the volume of goods, how far the crew must carry them between the truck and your door, how much packing you need, the distance and the season. A local move within Shimla costs far less than a 3 BHK move to Delhi or Bengaluru.',
        `We give a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or send a video of your rooms on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'Which areas of Shimla do you cover?',
      a: [
        'We cover the whole municipal area, including Sanjauli, Dhalli, Chotta Shimla, Kasumpti, New Shimla, Khalini, Vikas Nagar, Panthaghati, Boileauganj, Summer Hill, Totu, Tutikandi and Lakkar Bazaar, and villages on the city’s edge such as Malyana, Bhattakufar and Kanlog. If your home is above or below the road, tell us how many steps there are, so we bring enough hands.',
      ],
    },
    {
      q: 'Can a moving truck drive on the Mall Road in Shimla?',
      a: [
        'Not without a pass. Under the Shimla Road Users and Pedestrians (Public Safety and Convenience) Act, 2007, the Mall Road from Chhota Shimla Chowk to Shimla Club is a sealed road, closed to motor vehicles except exempted official vehicles and pass holders, and a 2015 High Court order suspended permits for some Mall Road stretches. Confirm the current pass rules with the Shimla district administration, and we will plan the nearest permitted loading point.',
      ],
    },
    {
      q: 'Can I move house in Shimla during snow or the monsoon?',
      a: [
        'Yes, with more planning. Snow now mostly falls in January or early February and can close city roads, as it did on 10 January 2022, and August is the wettest month, when landslides can shut NH 5. We watch the forecast, keep a backup date and use extra plastic sheeting in wet weather.',
      ],
    },
    {
      q: 'Do you handle Delhi to Shimla moves?',
      a: [
        `Yes, and Shimla to Delhi too. The road distance is about ${toDelhi} km, and we also move families between Shimla and Ludhiana (${km(geo.kmTo.Ludhiana)} km), Dehradun (${km(geo.kmTo.Dehradun)} km), Manali (${km(geo.kmTo.Manali)} km) and cities across India. Long-distance moves get extra protective packing, an agreed delivery date, updates on the way and the option of transit insurance.`,
      ],
    },
    {
      q: 'Can you transport my car or bike to or from Shimla?',
      a: [
        'Yes. Cars travel on open or closed car carriers after a photo inspection at pickup, and bikes are packed in foam, corrugated sheets and stretch film. Where a carrier cannot reach your street, we agree a pickup point on a road it can use.',
      ],
    },
    {
      q: 'Do you have an office in Shimla?',
      a: [
        `No. Our head office is in Manimajra, Chandigarh, ${fromOffice} km from Shimla by road, and our nearest branch in Himachal is at Rampur Bushahr, ${toRampur} km up NH 5. Our crews cover Shimla from these offices, and we can quote from a WhatsApp video of your home, which saves a visit in bad weather.`,
      ],
    },
    {
      q: 'Can you shift an office from Shimla to another city?',
      a: [
        'Yes. We survey the office first, then pack files, computers and furniture, label every carton by department and move commercial goods in closed container trucks. For offices on sealed or restricted roads, we plan loading around the pass rules, and we can work after hours or over a weekend.',
      ],
    },
    {
      q: 'Do you also move goods to Kufri, Theog and Narkanda?',
      a: [
        'Yes. These places are on NH 5 beyond Shimla, on the way to our Rampur Bushahr branch. In winter, snow can block NH 5 at Kufri, Fagu, Shilaru and Narkanda, so we keep a spare day in the plan. In the busy summer of 2026, police advised traffic for Kufri, Narkanda, Theog and Kinnaur to use the Shoghi-Mehli bypass.',
      ],
    },
  ],

  reviews: ['Manoj Thakur', 'Priya Malhotra'],
  guides: [
    {
      href: '/blog/packers-and-movers-in-shimla-cost-tips-and-hill-road-challenges',
      label: 'Packers and Movers in Shimla: Cost, Tips and Hill Road Challenges',
    },
    {
      href: '/blog/shimla-solan-winter-house-shifting-guide',
      label: 'Winter house shifting guide to Shimla & Solan: snow, black ice & rates',
    },
    {
      href: '/blog/challenges-of-moving-to-shimla-and-how-professional-packers-and-movers-solve-them',
      label: 'Challenges of moving to Shimla and how movers handle them',
    },
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to transport a car or bike to another city' },
    {
      href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods',
      label: 'Transit insurance for household goods',
    },
    { href: '/blog/packing-materials-for-safe-moving', label: 'Packing materials for a safe move' },
  ],
  sources: [
    { label: 'Census 2011 for Shimla city and district (citypopulation.de)', url: 'https://citypopulation.de/en/india/himachalpradesh/0211__shimla' },
    { label: 'Wikipedia: Shimla (elevation, wards, climate)', url: 'https://en.wikipedia.org/wiki/Shimla' },
    {
      label: 'The Tribune: Shimla Municipal Corporation election result and wards',
      url: 'https://www.tribuneindia.com/news/himachal/shimla-municipal-corporation-election-result-congress-wins-big-wrests-civic-body-from-bjp-16401',
    },
    {
      label: 'Shimla Road Users and Pedestrians (Public Safety and Convenience) Act, 2007, with amendments (PRS)',
      url: 'https://prsindia.org/files/bills_acts/acts_states/himachal-pradesh/2008/2008HP2.pdf',
    },
    { label: 'Wikipedia: Shimla railway station', url: 'https://en.wikipedia.org/wiki/Shimla_railway_station' },
    { label: 'Wikipedia: National Highway 5', url: 'https://en.wikipedia.org/wiki/National_Highway_5_(India)' },
    {
      label: 'The Hitavada: 15 lakh vehicles enter Shimla in 45 days (June 2026)',
      url: 'https://www.thehitavada.com//Encyc/2026/6/18/15l-vehicles-enter-shimla-in-45-days-as-tourists-rush-to-during-summer.html',
    },
    {
      label: 'The Tribune: heavy snow in Shimla (January 2022)',
      url: 'https://www.tribuneindia.com/news/himachal/shimla-nearby-areas-get-heavy-snow-supply-of-essentials-hit-360171/amp',
    },
    {
      label: 'The Tribune: NH 5 cleared of snow at Kufri, Fagu, Shilaru and Narkanda (December 2020)',
      url: 'https://www.tribuneindia.com/news/himachal/nh-5-opened-in-the-afternoon-after-snow-cleared-at-kufri-fagu-shilaru-narkanda-l-dry-weather-forec-190653',
    },
    {
      label: 'The Tribune: fresh cracks at Chakki Mod, heavy vehicles barred (August 2023)',
      url: 'https://www.tribuneindia.com/news/himachal/fresh-cracks-appear-on-shimla-highway-at-chakki-mod-heavy-vehicles-not-allowed-534851',
    },
    {
      label: 'The Tribune: Shimla-Chandigarh highway closed again at Chakki Mod (August 2023)',
      url: 'https://www.tribuneindia.com/news/himachal/shimla-chandigarh-national-highway-5-closed-again-as-landslide-hits-chakki-mor-534727',
    },
  ],
  updated: '2026-10-20',
};
