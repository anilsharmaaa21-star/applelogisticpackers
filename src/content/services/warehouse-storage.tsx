import heroImg from '@/assets/images/warehouse-storage-aisle.jpg';
import boxesImg from '@/assets/images/gallery-moving-boxes.jpg';
import securePackingImg from '@/assets/images/gallery-secure-packing.jpg';
import { AppLink } from '@/components/AppLink';
import type { ServiceContent } from './types';

export const warehouseStorage: ServiceContent = {
  path: '/warehouse-storage',
  title: 'Warehouse & Storage Services Chandigarh',
  description:
    'Short and long-term storage for household goods and business stock in Chandigarh. We pack, list, move and store your goods, then deliver them on your date.',
  name: 'Warehouse & Storage',
  serviceType: 'Storage and warehousing',
  h1: (
    <>
      Warehouse &amp; Storage in <span>Chandigarh</span>
    </>
  ),
  kicker: 'Household & business storage · Short and long term',
  lead: 'Safe storage for the times your plans do not line up: a gap between homes, a renovation, a transfer or extra stock. We pack your goods, list every item, move them into storage and deliver them back when you are ready.',
  highlights: [
    'Short-term and long-term storage',
    'Packing, inventory and transport in one service',
    'For households and businesses',
    'Delivery anywhere in the Tricity or India',
  ],
  hero: { image: heroImg, alt: 'Warehouse aisle lined with racks of packed cartons in storage', position: '50% 60%' },
  moveType: 'Storage / warehousing',
  blocks: [
    {
      kind: 'split',
      id: 'overview',
      toc: 'Overview',
      eyebrow: 'Storage services',
      title: (
        <>
          Storage that fits around <span className="hl">your move</span>
        </>
      ),
      body: [
        <>
          Sometimes a move does not happen in one go. Your new flat is not ready when the old lease ends. The house is
          being renovated. You are posted to another city for a year, or your shop needs room for festive stock. In
          each case, you need somewhere safe to keep your things for a while.
        </>,
        <>
          Apple Logistics offers warehouse and storage services for households and businesses, for a few days or for
          months at a time. Because we are also the movers, one company handles everything: packing at your home or
          office, a list of every item, transport to storage, and delivery to your new address on the date you choose.
        </>,
        <>
          That solves the most common storage problem: goods packed loosely by one party, carried by a second and
          stored by a third, with nobody responsible for their condition. If you are planning the full move as well,
          see our <AppLink href="/house-shifting">house shifting</AppLink> and{' '}
          <AppLink href="/office-shifting">office shifting</AppLink> services.
        </>,
      ],
      points: [
        'One company responsible from pickup to delivery',
        'Labelled cartons and a full inventory',
        'Store for days, weeks or months',
      ],
      photo: { src: boxesImg, alt: 'Sealed and labelled moving cartons stacked and ready for storage' },
    },
    {
      kind: 'tiers',
      id: 'who-it-is-for',
      toc: 'Who it is for',
      eyebrow: 'When storage helps',
      title: (
        <>
          Who uses <span className="hl">storage</span>
        </>
      ),
      lead: 'Most people need storage for a short stretch during a bigger change. These are the situations we help with most.',
      items: [
        {
          name: 'Between two homes',
          tag: 'Households',
          text: 'When your move-out and move-in dates do not match, we pack and store your household and deliver it when the new home is ready.',
          points: ['A full house or selected items', 'Delivered to the new address on your date'],
        },
        {
          name: 'Renovation & repairs',
          tag: 'Households',
          text: 'Clear the rooms being painted, waterproofed or rebuilt, and keep your furniture away from dust, paint and damage.',
          points: ['A few rooms or the whole house', 'Brought back when the work is done'],
        },
        {
          name: 'Transfers & postings',
          tag: 'Long term',
          text: 'Government, defence and corporate transfers, study or work abroad, or a posting where you will not need everything you own.',
          points: ['Packed for long-term storage', 'Moved on to your next city when you are ready'],
        },
        {
          name: 'Business stock & records',
          tag: 'Businesses',
          text: 'Seasonal and surplus inventory, showroom displays, office furniture during a refit, and archived files.',
          points: ['Stored goods listed carton by carton', 'Pickup and delivery by our own crew'],
        },
      ],
    },
    {
      kind: 'steps',
      id: 'process',
      toc: 'How it works',
      eyebrow: 'Step by step',
      title: (
        <>
          How our storage service <span className="text-y">works</span>
        </>
      ),
      lead: 'Five steps from your door to storage and back, handled by one team.',
      steps: [
        {
          title: 'Tell us what to store',
          text: 'Share a list or photos on WhatsApp, or book a free survey. We estimate the volume and suggest the right packing.',
        },
        {
          title: 'Packing for storage',
          text: 'Goods are packed more thoroughly than for a short move, because they will sit for weeks or months. Furniture is dismantled where possible to save space.',
        },
        {
          title: 'Inventory and labels',
          text: 'Every carton and piece of furniture is numbered and listed. You keep a copy, so you always know what is in storage.',
        },
        {
          title: 'Transport to storage',
          text: 'Your goods travel with our crew in our vehicle, straight from your home or office to the storage space.',
        },
        {
          title: 'Delivery when ready',
          text: 'Give us notice of your date and address, and we deliver, unload and help you unpack, in the Tricity or another city.',
        },
      ],
    },
    {
      kind: 'table',
      id: 'short-vs-long-term',
      toc: 'Short vs long term',
      eyebrow: 'Choosing a plan',
      title: (
        <>
          Short-term or <span className="hl">long-term</span> storage?
        </>
      ),
      lead: 'The right preparation depends on how long your goods will stay in storage.',
      caption: 'Comparison of short-term and long-term storage',
      head: ['', 'Short-term storage', 'Long-term storage'],
      rows: [
        ['Typical duration', 'A few days to a few weeks', 'A few months or more'],
        ['Common reasons', 'A gap between homes, delayed possession, a quick renovation', 'Transfers, postings, study or work abroad, downsizing'],
        ['Packing', 'Standard moving packing', 'Extra protection for furniture, appliances and anything sensitive to humidity'],
        ['Appliances', 'Cleaned and dried', 'Cleaned, fully dried, and the fridge door left slightly open to prevent odour'],
        ['What to keep with you', 'Everyday essentials and documents', 'Documents, valuables and anything you may need at short notice'],
      ],
    },
    {
      kind: 'cards',
      id: 'preparing-goods',
      toc: 'Preparing goods',
      eyebrow: 'Before storage',
      title: (
        <>
          How to prepare goods for <span className="hl">storage</span>
        </>
      ),
      lead: 'A little preparation protects your belongings over weeks or months in storage.',
      items: [
        {
          icon: 'check-circle',
          title: 'Clean and dry everything',
          text: 'Dust, food residue and moisture cause odour, mould and pests over time. Clean furniture and appliances and let them dry fully before packing.',
        },
        {
          icon: 'home',
          title: 'Defrost and drain',
          text: 'Defrost the fridge a day ahead, and drain the washing machine and water purifier completely.',
        },
        {
          icon: 'grid',
          title: 'Dismantle furniture',
          text: 'Beds, tables and wardrobes take far less space when dismantled, which lowers your storage cost. Fittings go in labelled bags.',
        },
        {
          icon: 'shield',
          title: 'Let wood breathe',
          text: 'For long-term storage, wooden furniture is better covered with breathable sheets than sealed airtight in plastic, which can trap moisture.',
        },
        {
          icon: 'doc',
          title: 'Make your own record',
          text: 'Photograph valuable or fragile items before packing, so you can match them against the inventory later.',
        },
        {
          icon: 'clock',
          title: 'Plan what you need first',
          text: 'If you will want some items back early, tell us while packing so they are boxed and labelled separately.',
        },
      ],
    },
    {
      kind: 'checklist',
      id: 'what-not-to-store',
      toc: 'What not to store',
      eyebrow: 'Safety first',
      title: (
        <>
          What should <span className="hl">not</span> go into storage
        </>
      ),
      lead: "Some items cannot be stored for safety reasons, to protect your goods and everyone else's. Others are simply better kept with you.",
      groups: [
        {
          title: 'Items that cannot be stored',
          avoid: true,
          items: [
            'Perishable food, grains and anything that can rot',
            'LPG cylinders, petrol, diesel, kerosene and gas canisters',
            'Paints, thinners, acids, chemicals and firecrackers',
            'Plants and anything living',
            'Illegal goods, weapons and ammunition',
          ],
        },
        {
          title: 'Keep these with you',
          items: [
            'Cash, jewellery and other valuables',
            'Passports, property papers, certificates and cheque books',
            'Medicines and anything you may need at short notice',
            'Laptops and hard drives with important data',
          ],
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
          How storage is <span className="hl">priced</span>
        </>
      ),
      lead: 'Storage charges depend mainly on how much you store and for how long. Your quote shows each part separately.',
      items: [
        { title: 'Volume', text: 'The space your goods take up. Dismantling furniture and packing compactly reduces it.' },
        { title: 'Duration', text: 'How many days, weeks or months the goods stay in storage.' },
        { title: 'Packing', text: 'Whether we pack everything for storage or some items are already packed.' },
        { title: 'Transport', text: 'Pickup from your home or office and delivery to the final address, local or intercity.' },
        { title: 'Insurance', text: 'Optional cover for your goods. Ask us about the options for goods in storage.' },
        { title: 'Extra handling', text: 'Any additional pickups or deliveries you need during the storage period.' },
      ],
      aside: {
        title: 'Get a storage quote',
        text: 'Send a list or a few photos of what you want to store and for how long, and we will send a written quote.',
      },
    },
    {
      kind: 'split',
      id: 'choosing-storage',
      toc: 'Choosing storage',
      eyebrow: 'A buyer’s checklist',
      title: (
        <>
          Questions to ask before you <span className="hl">store anything</span>
        </>
      ),
      body: [
        <>
          Whichever company you choose, including us, ask these questions before you hand over your belongings. A
          reliable storage provider will answer each one clearly and put the important points in writing.
        </>,
        <>
          The answers tell you who is responsible for your goods, how they are protected and what the full cost will be,
          so there are no surprises when you want them back.
        </>,
      ],
      points: [
        'Is the space covered, dry and protected from rain and flooding?',
        'Who can access the goods, and how are they secured?',
        'Will I get an inventory of every item stored?',
        'Is insurance available for goods in storage, and what does it cover?',
        'How much notice do you need to deliver my goods?',
        'Are there any charges beyond storage, packing and transport?',
      ],
      photo: { src: securePackingImg, alt: 'Securely taped cartons on a trolley beside a truck, ready to go into storage' },
      reverse: true,
    },
  ],
  reviews: ['Sandeep Kumar', 'Manoj Thakur'],
  faqs: [
    {
      q: 'Do you provide storage services in Chandigarh?',
      a: [
        'Yes. Apple Logistics provides short-term and long-term storage for household goods and business stock, for customers in Chandigarh, Mohali and Panchkula, with pickup and delivery across the Tricity and to other cities.',
      ],
    },
    {
      q: 'How long can I store my goods?',
      a: [
        'Storage can be booked for a few days, a few weeks or several months. Tell us how long you expect to need it and we will quote for that period. If your plans change, ask us about extending it.',
      ],
    },
    {
      q: 'How are storage charges calculated?',
      a: [
        'Charges depend mainly on the volume of goods and the storage period, plus packing, transport and any insurance you choose. Dismantling furniture and packing compactly lowers the volume. You get a written quote before anything is moved.',
      ],
    },
    {
      q: 'Can you pack and pick up my goods from home?',
      a: [
        'Yes. That is the main advantage of storing with a moving company. Our crew packs your goods, prepares an inventory, transports them to storage and later delivers them to your new address.',
      ],
    },
    {
      q: 'Can I store just a few items?',
      a: [
        'Yes. You can store anything from a few pieces of furniture and some cartons to the contents of a full house. Tell us what you have and we will suggest the most economical option.',
      ],
    },
    {
      q: 'Are my goods insured while in storage?',
      a: [
        'Ask us about insurance for goods in storage when you request a quote. We explain what is available, what it covers and how it is priced, so you can decide before you store.',
      ],
    },
    {
      q: 'What items cannot be stored?',
      a: [
        'Perishable food, plants, LPG cylinders, fuels, paints, chemicals, firecrackers and other flammable or hazardous items cannot be stored. Keep cash, jewellery, important documents and medicines with you.',
      ],
    },
    {
      q: 'Do you offer storage for business inventory?',
      a: [
        'Yes. Businesses can store surplus or seasonal stock, showroom displays, office furniture during a refit, and archived files. Goods are labelled and listed so you know exactly what is in storage.',
      ],
    },
  ],
  guides: [
    { href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs', label: 'How to declutter before a move and save' },
    { href: '/blog/best-packing-materials-used-by-top-packers-and-movers', label: 'The packing materials professional movers use' },
    { href: '/blog/packing-materials-for-safe-moving', label: 'Packing materials for a safe move' },
  ],
  offers: [
    'Household goods storage',
    'Short-term storage',
    'Long-term storage',
    'Business inventory storage',
    'Packing for storage',
    'Storage pickup and delivery',
  ],
  updated: '2026-10-20',
};
