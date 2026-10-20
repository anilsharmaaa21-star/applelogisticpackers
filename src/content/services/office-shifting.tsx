import heroImg from '@/assets/images/office-shifting-chandigarh.jpg';
import truckImg from '@/assets/images/moving-truck-loading.jpg';
import commercialImg from '@/assets/images/commercial-goods-shifting.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import type { ServiceContent } from './types';

/*
 * Office and commercial shifting. Also covers the intent of the retired
 * /commercial-goods, /machinery-shifting and /office-goods-shifting URLs,
 * which redirect here.
 */
export const officeShifting: ServiceContent = {
  path: '/office-shifting',
  title: 'Office Shifting Services in Chandigarh',
  description:
    'Office and commercial shifting in Chandigarh, Mohali & Panchkula: IT equipment, furniture, files and shop stock moved on your schedule, after hours if needed.',
  name: 'Office Shifting',
  serviceType: 'Office relocation',
  h1: (
    <>
      Office Shifting in <span>Chandigarh</span>
    </>
  ),
  kicker: 'Office, IT & commercial relocation · Tricity & all-India',
  lead: 'Planned office moves that keep your business running: a survey of both sites, a written move plan, labelled packing for every desk, and moves after hours or over the weekend so your team loses as little working time as possible.',
  highlights: [
    'Free site survey and written move plan',
    'IT equipment and files handled with care',
    'Evening, night and weekend moves',
    'GST invoice and transit insurance',
  ],
  hero: { image: heroImg, alt: 'Open-plan office with desks, computers and staff before an office relocation', position: '50% 55%' },
  moveType: 'Office shifting',
  blocks: [
    {
      kind: 'split',
      id: 'overview',
      toc: 'Overview',
      eyebrow: 'Corporate relocation',
      title: (
        <>
          An office move planned around <span className="hl">your business</span>
        </>
      ),
      body: [
        <>
          An office move is judged by one thing: how quickly your team is back at work. A late truck, a missing box of
          invoices or a server that will not start can cost more than the move itself. Our approach starts with a
          survey of the old and new premises, followed by a step-by-step plan for packing, transport and set-up that
          your admin team can share with staff.
        </>,
        <>
          Whether you run a five-desk startup in a Sector 17 SCO, a clinic in Panchkula, a showroom in Zirakpur or a
          full corporate floor in Mohali&apos;s IT City, the process is the same. Only the scale changes. We also
          relocate offices from the Tricity to other cities in India.
        </>,
        <>
          You get one coordinator who stays in touch with your team from the first visit until the last workstation is
          in place. Moving a few employees&apos; homes at the same time? Our{' '}
          <AppLink href="/house-shifting">house shifting</AppLink> team can handle that too.
        </>,
      ],
      points: [
        'Survey of both premises before the quote',
        'Colour-coded labels for every department',
        'Moves after office hours, on weekends and holidays',
      ],
      photo: { src: truckImg, alt: 'Moving truck being loaded with furniture and cartons outside a building' },
    },
    {
      kind: 'cards',
      id: 'what-we-move',
      toc: 'What we move',
      eyebrow: 'Every asset',
      title: (
        <>
          Everything in your office, <span className="hl">moved safely</span>
        </>
      ),
      lead: 'From the reception desk to the server rack, each type of asset has its own packing method.',
      items: [
        {
          icon: 'office',
          title: 'Workstations & furniture',
          text: 'Modular desks, chairs, cabinets and conference tables, dismantled where needed, wrapped and labelled by department and seat.',
        },
        {
          icon: 'grid',
          title: 'Computers & IT',
          text: 'Desktops, monitors, laptops, printers, routers and servers packed in bubble wrap and cartons, with the cables of each machine bagged and labelled.',
        },
        {
          icon: 'doc',
          title: 'Files & records',
          text: 'Documents packed in sealed, numbered cartons that are listed on the inventory, so confidential papers stay together and accounted for.',
        },
        {
          icon: 'shield',
          title: 'Confidential material',
          text: 'Sensitive files can be packed in front of your staff, sealed, loaded together and delivered only to the person or room you name.',
        },
        {
          icon: 'box',
          title: 'Pantry & appliances',
          text: 'Fridges, water dispensers, microwaves and coffee machines are drained, cleaned and packed the same way as household appliances.',
        },
        {
          icon: 'truck',
          title: 'Shop & commercial goods',
          text: 'Retail stock, showroom displays, inventory and light machinery, packed, counted and moved against an itemised list.',
        },
      ],
    },
    {
      kind: 'steps',
      id: 'process',
      toc: 'Process',
      eyebrow: 'How it works',
      title: (
        <>
          How we run an <span className="text-y">office move</span>
        </>
      ),
      lead: 'A clear sequence, agreed in writing before the first carton is packed.',
      steps: [
        {
          title: 'Survey both sites',
          text: 'We visit the current and the new office, count workstations and equipment, check lifts, parking and loading access, and note the building rules on moving hours.',
        },
        {
          title: 'Written move plan',
          text: 'You receive a quote and a plan covering dates, crew size, vehicles, packing materials and the order in which departments move.',
        },
        {
          title: 'Labelling system',
          text: 'Each department gets a colour or code, and every carton, chair and machine is labelled with its place on the new floor plan you share with us.',
        },
        {
          title: 'Pack and move',
          text: 'Packing starts with archives and items you do not use daily, then moves to desks and IT on the final day, often after office hours.',
        },
        {
          title: 'Placement',
          text: 'At the new office, furniture and cartons are placed by label, desk by desk, so staff find their things where they expect them.',
        },
        {
          title: 'Check and close',
          text: 'Your coordinator walks through the new office with you, checks the inventory and settles any issue before the crew leaves.',
        },
      ],
    },
    {
      kind: 'table',
      id: 'it-equipment',
      toc: 'IT & equipment',
      eyebrow: 'Sensitive assets',
      title: (
        <>
          Moving IT equipment <span className="hl">safely</span>
        </>
      ),
      lead: 'Electronics are the most valuable things in most offices. A few simple steps from your IT team and ours keep them safe.',
      caption: 'Preparation and packing for office IT equipment and records',
      head: ['Asset', 'Before the move (your team)', 'Packing and transport (our crew)'],
      rows: [
        ['Desktops & laptops', 'Back up data, log out and shut down.', 'Wrapped in bubble wrap and boxed with padding; cables bagged and labelled per machine.'],
        ['Monitors & TVs', 'Note which screen belongs to which desk.', 'Screens protected with foam and packed upright in cartons, never stacked flat.'],
        ['Servers & network racks', 'Take a full backup and photograph the cable connections.', 'Packed unit by unit or moved in the rack, as your IT team advises; loaded upright and strapped.'],
        ['Printers & copiers', 'Remove toner and paper trays if the manufacturer advises it.', 'Wrapped and padded, carried upright, with heavy copiers moved on trolleys.'],
        ['Files & cash boxes', 'Seal confidential files; keep cash and cheque books with a named person.', 'Numbered cartons listed on the inventory and loaded in one batch.'],
      ],
      note: 'We move your equipment; we do not access or handle your data. Always take a recent backup before any office move.',
    },
    {
      kind: 'split',
      id: 'commercial-goods',
      toc: 'Commercial goods',
      eyebrow: 'Commercial goods shifting',
      title: (
        <>
          Shops, showrooms, stock and <span className="hl">machinery</span>
        </>
      ),
      body: [
        <>
          Business moves are not only about offices. We shift retail stock, showroom displays, warehouse inventory,
          distributor stock and light machinery for shops and businesses across the Tricity and beyond.
        </>,
        <>
          Before packing, we agree with you how the stock will be counted. Goods are packed in corrugated cartons,
          stretch wrap and bubble sheets, with wooden boxes for fragile or high-value items, and every carton is
          labelled against an itemised list. Bulk consignments can be palletised and stacked in order, so loading and
          unloading are quick and safe.
        </>,
        <>
          Heavy equipment is moved with ramps, trolleys and safety straps, and goods travel in closed container trucks
          that keep out dust, rain and moisture. At the destination, your stock is placed according to your layout so
          you can reopen without delay. Need somewhere to keep stock between premises? See our{' '}
          <AppLink href="/warehouse-storage">warehouse and storage service</AppLink>.
        </>,
      ],
      points: ['Itemised list for every consignment', 'Wooden boxes for fragile and high-value goods', 'Closed container trucks'],
      photo: { src: commercialImg, alt: 'Forklift moving palletised, stretch-wrapped goods to a transport truck' },
      reverse: true,
    },
    {
      kind: 'factors',
      id: 'cost',
      toc: 'Cost',
      eyebrow: 'Pricing',
      title: (
        <>
          What affects office shifting <span className="hl">charges</span>
        </>
      ),
      lead: 'Office shifting charges depend on the size and complexity of the move. Your written quote lists each of these factors.',
      items: [
        { title: 'Size of the office', text: 'The number of workstations, cabins, meeting rooms and storage cabinets to be moved.' },
        { title: 'IT and special equipment', text: 'Servers, copiers, safes and other heavy or delicate equipment need extra time, hands and packing.' },
        { title: 'Distance', text: 'A move within the Tricity costs less than relocating the office to another city.' },
        { title: 'Floors and access', text: 'Lift availability, stairs, loading bays and how close the truck can park to the entrance at both sites.' },
        { title: 'Timing', text: 'Night, weekend and holiday moves are planned with the crew in advance and may be priced differently from weekday moves.' },
        { title: 'Packing and insurance', text: 'The packing materials your goods need and the insurance cover you choose.' },
      ],
      aside: {
        title: 'Book a site survey',
        text: 'We visit your office, assess the move and send a written quote along with the move plan.',
      },
    },
    {
      kind: 'checklist',
      id: 'checklist',
      toc: 'Checklist',
      eyebrow: 'For admin & IT teams',
      title: (
        <>
          Office relocation <span className="hl">checklist</span>
        </>
      ),
      lead: (
        <>
          What your team should take care of before the movers arrive. For a longer version, read our{' '}
          <AppLink href="/blog/office-relocation-checklist-for-businesses">office relocation checklist for businesses</AppLink>.
        </>
      ),
      groups: [
        {
          title: 'One month before',
          items: [
            'Fix the moving date and book the movers',
            'Get the new floor plan and assign desks',
            'Check building rules on moving hours, lifts and parking at both sites',
            'Order internet and phone lines for the new office',
          ],
        },
        {
          title: 'Two weeks before',
          items: [
            'Tell staff, clients and vendors about the move',
            'Update your address with the bank, on your website and on your Google Business Profile',
            'Plan the GST registration amendment for the new address, which must be filed within 15 days of the change',
            'Archive or shred files you no longer need',
          ],
        },
        {
          title: 'The week of the move',
          items: [
            'Ask staff to clear personal items and empty their drawers',
            'Back up all data and label IT equipment',
            'Give keys, access cards and cheque books to a named person',
            'Confirm the move schedule with building security',
          ],
        },
        {
          title: 'After the move',
          items: [
            'Check each department against the inventory',
            'Test the network, printers and phones',
            'Hand back the keys and access cards of the old premises',
            'Update letterheads, visiting cards and invoices',
          ],
        },
      ],
    },
  ],
  reviews: ['Amit Singh', 'Kavita Arora'],
  faqs: [
    {
      q: 'Can you move our office after working hours or on a weekend?',
      a: [
        "Yes. We work 24×7, so office moves can be scheduled for evenings, nights, weekends or holidays, subject to your building's rules. Staff can work normally until the last day. Tell us your preferred window during the survey and we will plan the crew and vehicles around it.",
      ],
    },
    {
      q: 'How long does an office move take?',
      a: [
        'A small office within the Tricity can often be moved in a single day. Larger offices are usually moved in phases over a few days, department by department, so the business keeps running. You get a timeline after the survey.',
      ],
    },
    {
      q: 'How do you protect computers and servers?',
      a: [
        'Each machine is shut down by your IT team, then wrapped in bubble wrap and packed in cartons with padding. Cables are bagged and labelled per machine, monitors travel upright, and servers are packed or strapped as your IT team advises. We recommend a full data backup before any move.',
      ],
    },
    {
      q: 'Are our confidential documents safe?',
      a: [
        'Files are packed in sealed, numbered cartons that are recorded on the inventory and loaded together. They can be packed in front of your staff and are delivered only to the person or room you name.',
      ],
    },
    {
      q: 'Do you shift shops, showrooms and commercial goods?',
      a: [
        'Yes. We move retail stock, showroom displays, warehouse inventory and light machinery, with an itemised list and labelled cartons so you can check everything at the destination. Heavy equipment is moved with ramps, trolleys and safety straps.',
      ],
    },
    {
      q: 'How much does office shifting cost in Chandigarh?',
      a: [
        'Office shifting charges depend on the number of workstations, the IT and heavy equipment, floors and lift access, the distance and the timing of the move. After a free site survey we send a written quotation with no hidden charges.',
      ],
    },
    {
      q: 'Do you provide a GST invoice?',
      a: [`Yes. ${SITE.name} is GST registered (GSTIN ${SITE.gst}) and issues a tax invoice for every job.`],
    },
    {
      q: 'Is the office move insured?',
      a: [
        'Transit insurance is available for office goods, and comprehensive cover can also include packing, loading and unloading. We explain the options and terms before the move.',
      ],
    },
    {
      q: 'How early should we book an office move?',
      a: [
        'For most offices, two to four weeks ahead gives enough time for the survey, planning and building permissions. A small office can often be moved at shorter notice if the date is free.',
      ],
    },
  ],
  guides: [
    { href: '/blog/office-relocation-checklist-for-businesses', label: 'Office relocation checklist for businesses' },
    { href: '/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh', label: 'How to get an accurate moving quote' },
    {
      href: '/blog/hidden-charges-to-watch-out-for-when-hiring-packers-and-movers-in-chandigarh',
      label: 'Hidden charges to watch for in moving quotes',
    },
  ],
  offers: [
    'Office relocation',
    'IT equipment shifting',
    'Office furniture shifting',
    'Commercial goods shifting',
    'Shop and showroom shifting',
    'Machinery shifting',
  ],
  updated: '2026-10-20',
};
