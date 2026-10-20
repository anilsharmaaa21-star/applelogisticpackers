import heroImg from '@/assets/images/car-bike-transportation.jpg';
import carrierImg from '@/assets/images/gallery-car-carrier.jpg';
import { AppLink } from '@/components/AppLink';
import type { ServiceContent } from './types';

/* Car transport. The retired /vehicle-transportation and /car-transporation URLs redirect here. */
export const carTransportation: ServiceContent = {
  path: '/car-transportation',
  title: 'Car Transport Services in Chandigarh',
  description:
    'Car transport from Chandigarh to any city in India on open or closed car carriers: photo inspection, door-to-door pickup and delivery, transit insurance.',
  name: 'Car Transportation',
  serviceType: 'Car transport',
  h1: (
    <>
      Car Transport Services in <span>Chandigarh</span>
    </>
  ),
  kicker: 'Car carrier service · Chandigarh to anywhere in India',
  lead: 'Move your car to another city without putting a single kilometre on it. We inspect and photograph the car with you, load it on an open or closed car carrier and deliver it to your door, with transit insurance available.',
  highlights: [
    'Open and closed car carriers',
    'Inspection report with photos at pickup',
    'Door-to-door pickup and delivery',
    'Transit insurance available',
  ],
  hero: { image: heroImg, alt: 'Car carrier truck transporting an SUV and a sedan on the highway', position: '75% 60%' },
  moveType: 'Car transport',
  blocks: [
    {
      kind: 'split',
      id: 'overview',
      toc: 'Overview',
      eyebrow: 'Car transportation',
      title: (
        <>
          Why ship your car instead of <span className="hl">driving it</span>
        </>
      ),
      body: [
        <>
          Driving from Chandigarh to Mumbai or Bengaluru means 1,600 to 2,500 km of highway, several days away from
          work, fuel, tolls, overnight stays and real wear on your tyres, brakes and engine. Once you add it all up,
          shipping the car on a carrier is often the more sensible choice, and the car arrives without the extra
          mileage or the risk of a long drive. We compare both options in{' '}
          <AppLink href="/blog/vehicle-transport-vs-self-driving-which-is-safer">vehicle transport vs self-driving</AppLink>.
        </>,
        <>
          Apple Logistics transports cars from Chandigarh, Mohali and Panchkula to cities across India and brings cars
          into the Tricity from other states. It suits families who are relocating, government and defence employees
          on transfer, students and professionals moving for work, and anyone who has bought a car in another city.
        </>,
        <>
          Every car is inspected and photographed with you before loading, secured on the carrier with wheel chocks and
          locks, and delivered to your door or to the nearest point the carrier can safely reach. Moving house as well?
          Book it together with our <AppLink href="/house-shifting">house shifting</AppLink> service.
        </>,
      ],
      points: [
        'Hatchbacks, sedans, SUVs and premium cars',
        'Pickup from your home or office',
        'Car and household move planned together',
      ],
      photo: { src: carrierImg, alt: 'Open two-deck car carrier transporting several cars on a highway', caption: 'An open car carrier' },
    },
    {
      kind: 'table',
      id: 'open-vs-closed',
      toc: 'Open vs closed',
      eyebrow: 'Choosing a carrier',
      title: (
        <>
          Open or closed <span className="hl">car carrier?</span>
        </>
      ),
      lead: 'Both types are safe for everyday cars. The right choice depends on your car, the route and your budget.',
      caption: 'Comparison of open and closed car carriers',
      head: ['', 'Open carrier', 'Closed carrier'],
      rows: [
        ['How it works', 'Several cars travel on a two-deck open trailer', 'The car travels inside an enclosed container'],
        ['Protection', 'Secured with locks and wheel chocks; exposed to weather and road dust', 'Fully protected from rain, dust, stones and sun'],
        ['Best for', 'Most hatchbacks, sedans and SUVs', 'New, premium, luxury and vintage cars, and long hill routes'],
        ['Cost', 'More economical, as the trip is shared by several cars', 'Higher, as each trip carries fewer cars'],
      ],
      note: 'Not sure which one you need? Tell us the car model and the route, and we will recommend a carrier honestly, even when the cheaper option is the right one.',
    },
    {
      kind: 'steps',
      id: 'process',
      toc: 'Process',
      eyebrow: 'How it works',
      title: (
        <>
          How car transport <span className="text-y">works</span>
        </>
      ),
      lead: 'Six steps, from your first message to the moment you drive away at the other end.',
      steps: [
        {
          title: 'Quote and booking',
          text: 'Share the car model, the pickup and delivery cities and your preferred date. We confirm the carrier type, price and schedule in writing.',
        },
        {
          title: 'Pickup inspection',
          text: 'We inspect the car with you, photograph it from every side and record existing scratches, dents and the odometer reading in a report you sign.',
        },
        {
          title: 'Preparation',
          text: 'The fuel level is checked, the battery secured and loose accessories removed. Personal belongings are taken out of the car.',
        },
        {
          title: 'Loading',
          text: 'The car is driven onto the carrier and secured with wheel chocks and locks, with cushioning where needed, so it cannot move on the road.',
        },
        {
          title: 'Transit updates',
          text: 'You get updates on the shipment during the journey, so you know when to expect delivery.',
        },
        {
          title: 'Delivery and check',
          text: 'At delivery, you inspect the car against the pickup report and photos before you sign for it.',
        },
      ],
    },
    {
      kind: 'table',
      id: 'documents',
      toc: 'Documents',
      eyebrow: 'Paperwork',
      title: (
        <>
          Documents needed for <span className="hl">car transport</span>
        </>
      ),
      lead: 'Keep copies of these ready at pickup. The originals stay with you; copies of the RC and insurance travel with the car.',
      caption: 'Documents required to transport a car',
      head: ['Document', 'Why it is needed'],
      rows: [
        ['Registration Certificate (RC)', 'Proves ownership and is checked at state borders and checkpoints.'],
        ['Valid car insurance policy', 'Your own motor insurance should stay valid during transit.'],
        ['PUC certificate', 'Shows the car meets pollution norms.'],
        ['Owner’s photo ID', 'Aadhaar, PAN, passport or driving licence of the owner.'],
        ['Authorisation letter', 'Needed if someone other than the registered owner hands over or receives the car.'],
        ['Bank NOC (car on loan)', 'Not needed to transport the car, but required later to re-register it in another state.'],
      ],
      note: 'Moving to another state for good? Under the Motor Vehicles Act, a car kept in another state for more than 12 months must be re-registered there, which needs an NOC from your current RTO. Many states refund part of the road tax paid in the old state, and eligible employees can opt for a BH (Bharat) series number. Check the current rules with your RTO before you apply.',
    },
    {
      kind: 'cards',
      id: 'preparing-your-car',
      toc: 'Preparing your car',
      eyebrow: 'Before pickup',
      title: (
        <>
          How to prepare your car for <span className="hl">transport</span>
        </>
      ),
      lead: 'Ten minutes of preparation makes the inspection quicker and the journey safer.',
      items: [
        {
          icon: 'car',
          title: 'Wash it',
          text: 'A clean car makes existing scratches and dents easy to spot and record in the inspection report.',
        },
        {
          icon: 'doc',
          title: 'Take your own photos',
          text: 'Photograph the car from all sides, along with the odometer and dashboard, before pickup.',
        },
        {
          icon: 'box',
          title: 'Empty it',
          text: 'Remove personal belongings, documents and loose accessories. Apart from the spare wheel and tool kit, the car should travel empty.',
        },
        {
          icon: 'clock',
          title: 'Keep the fuel low',
          text: 'A quarter tank or less is enough to drive the car on and off the carrier, and it keeps the weight down.',
        },
        {
          icon: 'shield',
          title: 'Check tyres and leaks',
          text: 'Fix any fluid leaks, inflate the tyres to normal pressure and make sure the battery is charged.',
        },
        {
          icon: 'check-circle',
          title: 'Alarm and keys',
          text: 'Switch off the alarm or tell us how to disable it. Hand over one key and keep the spare with you.',
        },
      ],
    },
    {
      kind: 'factors',
      id: 'cost',
      toc: 'Cost',
      eyebrow: 'Pricing',
      title: (
        <>
          What decides car transport <span className="hl">charges</span>
        </>
      ),
      lead: 'Car transport charges depend on these factors, and each one is shown in your quote.',
      items: [
        { title: 'Distance and route', text: 'Longer distances and hill routes cost more than short highway runs between major cities.' },
        { title: 'Carrier type', text: 'A closed carrier costs more than an open carrier for the same route.' },
        { title: 'Car size', text: 'SUVs and larger cars take more space and weigh more than hatchbacks and sedans.' },
        {
          title: 'Pickup and delivery access',
          text: 'Carriers are large, so in narrow lanes the car may be driven to a nearby point the carrier can reach safely.',
        },
        { title: 'Timing', text: 'Urgent dates and peak seasons can cost more than a flexible pickup window.' },
        { title: 'Insurance', text: 'Transit insurance is optional and based on the declared value of the car.' },
      ],
      aside: {
        title: 'Get a car transport quote',
        text: 'Send the car model, the pickup and delivery cities and your date on WhatsApp for a written quote.',
      },
    },
  ],
  reviews: ['Priya Malhotra', 'Vikas Mehta'],
  faqs: [
    {
      q: 'How is a car transported from Chandigarh to another city?',
      a: [
        'Your car is inspected and photographed at pickup, then loaded onto an open or closed car carrier and secured with wheel chocks and locks. It travels by road to the destination city and is delivered to your address or to the nearest point the carrier can safely reach.',
      ],
    },
    {
      q: 'Should I choose an open or a closed carrier?',
      a: [
        'Open carriers are economical and safe for most everyday cars. Closed carriers protect the car completely from weather and road dust and are better for new, premium, luxury or vintage cars. We recommend one based on your car and route.',
      ],
    },
    {
      q: 'How long does car transport take?',
      a: [
        'Transit time depends on the distance and the carrier schedule on your route. Nearby cities can take one to two days, while long routes such as Chandigarh to Bengaluru or Chennai take longer. You get an estimated delivery date when you book.',
      ],
    },
    {
      q: 'What documents do I need for car transport?',
      a: [
        "Keep copies of the RC, a valid insurance policy, the PUC certificate and the owner's photo ID ready at pickup. If someone else hands over or receives the car, they need an authorisation letter from the owner.",
      ],
    },
    {
      q: 'Can I keep luggage or household items inside the car?',
      a: [
        'No. Apart from the spare wheel and tool kit, the car should travel empty. Extra weight and loose items can cause damage and problems at checkpoints. Send your belongings with your household goods instead.',
      ],
    },
    {
      q: 'Is my car insured during transport?',
      a: [
        'Transit insurance is available and is based on the declared value of your car. Your own motor insurance policy should also stay valid during the move. We explain the cover and the claim process before pickup.',
      ],
    },
    {
      q: 'How much fuel should be in the car?',
      a: [
        'A quarter tank or less is enough. The car only needs to be driven on and off the carrier, and less fuel means less weight and lower risk.',
      ],
    },
    {
      q: 'What if my car is damaged in transit?',
      a: [
        'Check the car against the pickup inspection report and photos at delivery, before you sign. Note any new damage on the delivery receipt, take photos and tell us straight away so the insurance claim can begin.',
      ],
    },
    {
      q: 'Do I need to re-register my car after moving to another state?',
      a: [
        'If you keep the car in another state for more than 12 months, the Motor Vehicles Act requires you to register it there. You will need an NOC from your current RTO, and from your bank if the car is on loan. Many states refund part of the road tax paid in the old state. Check the latest rules with your RTO before you apply.',
      ],
    },
  ],
  guides: [
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to safely transport your car or bike to another city' },
    { href: '/blog/vehicle-transport-vs-self-driving-which-is-safer', label: 'Vehicle transport vs self-driving: which is safer?' },
    { href: '/blog/car-transportation-services-between-cities-in-india', label: 'Car transportation between cities in India' },
  ],
  offers: [
    'Open car carrier transport',
    'Closed car carrier transport',
    'Door-to-door car transport',
    'Intercity car transport',
    'All-India car transport',
  ],
  updated: '2026-10-20',
};
