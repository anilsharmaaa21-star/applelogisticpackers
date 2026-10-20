import { AppLink } from '@/components/AppLink';
import type { ServiceContent } from './types';

/*
 * Bike transport. There is no wide photo of a bike move, so the hero uses the
 * plain navy layout and the company's own bike packing photos appear in the body.
 */
export const bikeTransportation: ServiceContent = {
  path: '/bike-transportation',
  title: 'Bike Transport Services in Chandigarh',
  description:
    'Bike and scooter transport from Chandigarh to any city: foam and stretch-film packing, photo inspection, door-to-door delivery and transit insurance.',
  name: 'Bike Transportation',
  serviceType: 'Bike transport',
  h1: (
    <>
      Bike Transport in <span>Chandigarh</span>
    </>
  ),
  kicker: 'Bike & scooter transport · Tricity to anywhere in India',
  lead: 'Send your motorcycle or scooter to another city fully packed and insured. We wrap the tank, mirrors and handlebar in foam, cover the whole bike in stretch film and deliver it to your door, on its own or with your household goods.',
  highlights: [
    'Foam, corrugated sheet and stretch-film packing',
    'Inspection with photos at pickup',
    'Door-to-door pickup and delivery',
    'Transit insurance available',
  ],
  moveType: 'Bike transport',
  blocks: [
    {
      kind: 'split',
      id: 'overview',
      toc: 'Overview',
      eyebrow: 'Bike transportation',
      title: (
        <>
          Your bike, delivered <span className="hl">without a scratch</span>
        </>
      ),
      body: [
        <>
          Riding a bike from Chandigarh to Pune or Bengaluru is a long, tiring and risky trip. Sending it by train
          means booking it at the parcel office, packing it yourself and collecting it from the station at the other
          end. With bike transport, our team collects the bike from your doorstep, packs it properly and delivers it to
          your new address.
        </>,
        <>
          We move commuter bikes, scooters, Royal Enfields and other cruisers, sports bikes, superbikes and electric
          two-wheelers, within the Tricity and from Chandigarh to cities across India. A bike can travel with your{' '}
          <AppLink href="/house-shifting">house shifting</AppLink> goods or be booked on its own, and if you are moving a
          car too, see our <AppLink href="/car-transportation">car transport</AppLink> service.
        </>,
        <>
          The photo here is from one of our own jobs: a Royal Enfield Bullet wrapped in foam and stretch film, ready to
          be loaded.
        </>,
      ],
      points: [
        'Bikes and scooters of every size',
        'Booked on its own or with your house move',
        'Inspection with photos before pickup',
      ],
      photo: {
        src: '/brand/work/bullet-motorcycle-packing.jpg',
        width: 500,
        height: 500,
        caption: 'Packed by our team',
        alt: 'Royal Enfield Bullet wrapped in orange foam and stretch film by Apple Logistics before transport',
      },
    },
    {
      kind: 'split',
      id: 'packing',
      toc: 'How we pack',
      eyebrow: 'Layer by layer',
      title: (
        <>
          How we pack a bike for <span className="hl">transport</span>
        </>
      ),
      body: [
        <>
          Packing is what separates a bike that arrives looking the way it left from one with a scratched tank and a
          bent mirror. Every bike we move is packed in layers, with extra padding on the parts that stick out.
        </>,
        <>
          Inside the truck, the bike stands upright and is tied with ropes or straps so it cannot tip or move, and
          nothing heavy is stacked against it.
        </>,
      ],
      points: [
        'Mirrors and loose accessories removed or folded and packed separately',
        'Foam or bubble wrap on the tank, handlebar, headlight, indicators and silencer',
        'Corrugated sheets over the body panels and side covers',
        'Stretch film over the whole bike to hold the layers tight and keep out dust',
        'Fuel brought down to a minimum before loading',
      ],
      photo: {
        src: '/brand/work/bike-packing.jpg',
        width: 500,
        height: 500,
        caption: 'Bike packing in Chandigarh',
        alt: 'Motorbike wrapped in corrugated sheets and stretch film by the Apple Logistics team',
      },
      reverse: true,
    },
    {
      kind: 'table',
      id: 'ways-to-move',
      toc: 'Ride, train or truck?',
      eyebrow: 'Compare your options',
      title: (
        <>
          Ride it, send it by train, or <span className="hl">ship it?</span>
        </>
      ),
      lead: 'There are three common ways to get a bike to another city. Each has its place; this is how they compare.',
      caption: 'Comparison of riding, train parcel and professional bike transport',
      head: ['', 'Ride it yourself', 'Train parcel', 'Bike transport with us'],
      rows: [
        ['Effort', 'Hours or days on the road, depending on the route', 'Book, pack and drop it at the station, then collect it at the other end', 'Picked up and delivered at your door'],
        ['Packing', 'None', 'Arranged by you at the station', 'Foam, corrugated sheets and stretch film by our crew'],
        ['Wear on the bike', 'The full distance is added to the odometer', 'None, but it is handled at both stations', 'None; it travels upright and tied down in the truck'],
        ['Best for', 'Short trips you would enjoy riding', 'Routes with a station close to both addresses', 'Long distances, house moves and premium bikes'],
      ],
    },
    {
      kind: 'steps',
      id: 'process',
      toc: 'Process',
      eyebrow: 'How it works',
      title: (
        <>
          Bike transport in <span className="text-y">5 steps</span>
        </>
      ),
      lead: 'Simple for you, careful for your bike.',
      steps: [
        { title: 'Book', text: 'Tell us the bike model, the pickup and delivery cities and your date. You get a written quote.' },
        {
          title: 'Inspect',
          text: 'At pickup we check the bike with you, photograph it and note existing scratches, dents and the odometer reading.',
        },
        {
          title: 'Pack',
          text: 'Fuel is brought down to a minimum, accessories are removed and the bike is packed in foam, corrugated sheets and stretch film.',
        },
        {
          title: 'Transport',
          text: 'The bike travels upright and tied down in the truck, as a separate consignment or with your household goods.',
        },
        {
          title: 'Deliver',
          text: 'At your door, the bike is unpacked and you check it against the pickup photos before signing.',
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
          Documents needed for <span className="hl">bike transport</span>
        </>
      ),
      lead: 'Keep the originals with you and hand over copies at pickup.',
      caption: 'Documents required to transport a bike or scooter',
      head: ['Document', 'Why it is needed'],
      rows: [
        ['Registration Certificate (RC)', 'Proof of ownership, checked at checkpoints during transit.'],
        ['Insurance policy', 'Your two-wheeler insurance should stay valid during the move.'],
        ['PUC certificate', 'Shows the bike meets pollution norms.'],
        ['Owner’s ID proof', 'Aadhaar, PAN, passport or driving licence.'],
        ['Authorisation letter', 'Needed if someone other than the owner hands over or receives the bike.'],
      ],
      note: 'Keeping the bike in another state for more than 12 months? The Motor Vehicles Act requires it to be re-registered there. Ask your current RTO for an NOC (and your bank, if the bike is on loan) and check the road-tax refund rules for your state.',
    },
    {
      kind: 'cards',
      id: 'preparing-your-bike',
      toc: 'Preparing your bike',
      eyebrow: 'Before pickup',
      title: (
        <>
          How to prepare your bike for <span className="hl">transport</span>
        </>
      ),
      lead: 'A few small steps on your side make pickup quick and the journey safer.',
      items: [
        {
          icon: 'clock',
          title: 'Run the fuel low',
          text: 'Leave only enough fuel to ride the bike to and from the truck. A near-empty tank is safer in transit.',
        },
        {
          icon: 'box',
          title: 'Remove accessories',
          text: 'Take off saddle bags, top boxes, phone holders and anything detachable, and pack them with your goods.',
        },
        {
          icon: 'doc',
          title: 'Take photos',
          text: 'Photograph the bike from all sides, along with the odometer, before pickup.',
        },
        {
          icon: 'shield',
          title: 'Check the basics',
          text: 'Make sure the tyres are inflated, there are no oil leaks and the battery is in good condition.',
        },
        {
          icon: 'check-circle',
          title: 'Hand over one key',
          text: 'Give us one key and keep the spare. Tell us about any alarm or immobiliser.',
        },
        {
          icon: 'home',
          title: 'Keep your gear',
          text: 'Helmets and riding gear are best packed with your household goods or carried by you.',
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
          What decides bike transport <span className="hl">charges</span>
        </>
      ),
      lead: 'Bike transport charges depend on these factors, and each one is shown in your quote.',
      items: [
        { title: 'Distance', text: 'Within the Tricity, to a nearby state, or across India.' },
        { title: 'Bike size and weight', text: 'A scooter takes less space and handling than a Royal Enfield or a superbike.' },
        { title: 'Shared or separate', text: 'Sending the bike with your household goods can cost less than booking it on its own.' },
        { title: 'Packing', text: 'Standard foam and stretch-film packing, or extra protection for premium bikes.' },
        { title: 'Pickup and delivery', text: 'Doorstep pickup and delivery at both ends.' },
        { title: 'Insurance', text: 'Optional transit insurance, based on the declared value of the bike.' },
      ],
      aside: {
        title: 'Get a bike transport quote',
        text: 'Send the bike model, the pickup and delivery cities and your date on WhatsApp for a written quote.',
      },
    },
  ],
  reviews: ['Priya Malhotra', 'Vikas Mehta'],
  faqs: [
    {
      q: 'How is a bike transported to another city?',
      a: [
        'The bike is inspected and photographed at pickup, packed in foam, corrugated sheets and stretch film, and loaded upright in the truck, tied down so it cannot move. It is delivered to your address and unpacked so you can check it before signing.',
      ],
    },
    {
      q: 'Can I send my bike along with my household goods?',
      a: [
        'Yes. Your bike can travel packed in the same truck as your household goods, which keeps planning simple and can lower the cost. You can also book bike transport on its own.',
      ],
    },
    {
      q: 'How long does bike transport take?',
      a: [
        'Within the Tricity, a bike is usually delivered the same day. For intercity and long-distance moves, delivery time depends on the distance and route, and you get an expected delivery date when you book.',
      ],
    },
    {
      q: 'Do you transport Royal Enfield bikes and superbikes?',
      a: [
        'Yes. Heavier bikes such as the Royal Enfield Classic and Bullet, cruisers and superbikes get extra foam padding and more hands for loading. Tell us the model so we can plan the packing and the space.',
      ],
    },
    {
      q: 'What documents are required for bike transport?',
      a: [
        "Copies of the RC, a valid insurance policy, the PUC certificate and the owner's ID proof. If someone else hands over or receives the bike, they need an authorisation letter from the owner.",
      ],
    },
    {
      q: 'How much petrol should be in the bike?',
      a: ['Keep only enough to ride the bike to and from the truck. A near-empty tank is safer during transport.'],
    },
    {
      q: 'Is the bike insured during transit?',
      a: [
        'Transit insurance is available and is based on the declared value of the bike. Your own two-wheeler insurance should also stay valid. We explain the options before pickup.',
      ],
    },
    {
      q: 'Can you transport electric scooters?',
      a: [
        "Yes. Tell us the model when you book. Leave the battery at a moderate charge, and if it is removable, follow the manufacturer's advice on whether to pack it separately.",
      ],
    },
    {
      q: 'Do I need to re-register my bike in a new state?',
      a: [
        'If you keep the bike in another state for more than 12 months, it must be re-registered there under the Motor Vehicles Act. Get an NOC from your current RTO, and from your bank if there is a loan, and check the latest road-tax refund rules for your state.',
      ],
    },
  ],
  guides: [
    { href: '/blog/how-to-safely-transport-your-car-or-bike-to-another-city', label: 'How to safely transport your car or bike to another city' },
    { href: '/blog/vehicle-transport-vs-self-driving-which-is-safer', label: 'Vehicle transport vs self-driving: which is safer?' },
    { href: '/blog/packing-materials-for-safe-moving', label: 'Packing materials for a safe move' },
  ],
  offers: [
    'Bike transport',
    'Scooter transport',
    'Royal Enfield and superbike transport',
    'Intercity bike transport',
    'Bike packing',
  ],
  updated: '2026-10-20',
};
