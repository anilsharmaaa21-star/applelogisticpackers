import heroImg from '@/assets/images/household-shifting-chandigarh.jpg';
import packingImg from '@/assets/images/packing-unpacking-services.jpg';
import loadingImg from '@/assets/images/loading-unloading-services.jpg';
import securePackingImg from '@/assets/images/gallery-secure-packing.jpg';
import { AppLink } from '@/components/AppLink';
import { SITE } from '@/lib/site';
import type { ServiceContent } from './types';

/*
 * House shifting. Also covers the intent of the retired /loading-unloading,
 * /domestic-relocation, /all-india-moving, /household-shifting and
 * /packing-and-moving URLs, which redirect here.
 */
export const houseShifting: ServiceContent = {
  path: '/house-shifting',
  title: 'House Shifting Services in Chandigarh',
  description:
    'Insured house shifting in Chandigarh, Mohali & Panchkula: 1, 2 & 3 BHK packing, loading, transport and unpacking, local or all-India. Free survey and quote.',
  name: 'House Shifting',
  serviceType: 'Household shifting',
  h1: (
    <>
      House Shifting Services in <span>Chandigarh</span>
    </>
  ),
  kicker: 'Household shifting · Local, intercity & all-India',
  lead: 'Complete home relocation by a trained Apple Logistics crew: careful packing, safe loading, a vehicle sized to your goods and help with unpacking at your new home. One written quote, no hidden charges.',
  highlights: [
    'Free pre-move survey and written quote',
    'Bubble wrap, foam, stretch film and strong cartons',
    'Transit insurance available',
    'Help with unpacking and arranging',
  ],
  hero: { image: heroImg, alt: 'Couple hanging a picture and unpacking boxes in their new home after house shifting', position: '50% 40%' },
  moveType: 'House shifting',
  blocks: [
    {
      kind: 'split',
      id: 'overview',
      toc: 'Overview',
      eyebrow: 'Household shifting in Chandigarh',
      title: (
        <>
          Your home, moved with <span className="hl">care</span> from the first box to the last
        </>
      ),
      body: [
        <>
          Moving house is more than loading a truck. It means wrapping your crockery so it survives the drive, getting a
          double-door fridge down three floors of a walk-up, and making sure the beds are in place before your family
          sleeps that night. Apple Logistics Packers and Movers has handled household shifting in Chandigarh for more
          than {SITE.stats.years} years, and every move follows the same order: survey, pack, load, transport, unload
          and unpack.
        </>,
        <>
          We shift 1 RK and 1 BHK flats, 2 and 3 BHK apartments, independent houses and kothis across Chandigarh,
          Mohali, Panchkula, Zirakpur and Kharar, and move families from the Tricity to any city in India. Whether you
          are going from Sector 22 to Sector 70 in Mohali or from Chandigarh to Bengaluru, the packing standard is the
          same.
        </>,
        <>
          Before anything is packed, you get a free pre-move survey, or a quote based on a list and photos you share on
          WhatsApp, followed by a written quotation that shows exactly what is included. If your plans change, you can
          also add <AppLink href="/warehouse-storage">storage</AppLink>,{' '}
          <AppLink href="/car-transportation">car transport</AppLink> or{' '}
          <AppLink href="/bike-transportation">bike transport</AppLink> to the same move.
        </>,
      ],
      points: [
        'GST-registered company with its head office in Manimajra',
        `Rated ${SITE.rating.value} on Google by ${SITE.rating.count}+ customers`,
        'Open 24×7, including weekends and holidays',
      ],
      photo: { src: packingImg, alt: 'Two packers assembling cardboard cartons before packing a home' },
    },
    {
      kind: 'tiers',
      id: 'home-sizes',
      toc: '1, 2 & 3 BHK',
      eyebrow: 'Every home size',
      title: (
        <>
          1 BHK, 2 BHK and <span className="hl">3 BHK shifting</span>
        </>
      ),
      lead: 'No two homes hold the same amount, so we plan the crew, materials and vehicle from your actual inventory rather than a fixed package. This is roughly what each move involves.',
      items: [
        {
          name: '1 RK & 1 BHK',
          tag: 'Compact homes',
          text: 'Studio flats, PG rooms and 1 BHK homes, usually for students, young professionals and couples.',
          points: [
            'A local move is usually done in a few hours',
            'A tempo or mini truck sized to the load',
            'Bed, wardrobe, fridge, washing machine, TV and kitchen cartons',
          ],
        },
        {
          name: '2 BHK',
          tag: 'Family flats',
          text: 'The typical flat in Mohali, Panchkula and Zirakpur societies, with a full kitchen, two bedrooms and a living room.',
          points: [
            'Room-wise packing with labelled cartons',
            'Furniture dismantled where needed',
            'Appliances packed in corrugated sheets and foam',
          ],
        },
        {
          name: '3 BHK & houses',
          tag: 'Large homes',
          text: 'Bigger flats, kothis and villas, often with a puja room, a study, a terrace and a car or bike to move as well.',
          points: [
            'A larger crew and a bigger truck',
            'Packing can start a day early',
            'Car and bike transport can be added',
          ],
        },
      ],
      note: 'Moving only a few items or a single room? Tell us what they are and we will suggest the most economical vehicle, so you do not pay for space you do not use.',
    },
    {
      kind: 'cards',
      id: 'included',
      toc: "What's included",
      eyebrow: 'Full-service moving',
      title: (
        <>
          What our house shifting <span className="hl">includes</span>
        </>
      ),
      lead: 'Each stage is handled by people who do this every day. Book the full service, or only the parts you need.',
      items: [
        {
          icon: 'box',
          title: 'Packing',
          text: 'Bubble wrap, foam sheets, stretch film, packing paper and strong corrugated cartons, chosen for each item. Fragile pieces are wrapped one by one.',
        },
        {
          icon: 'doc',
          title: 'Labelling & inventory',
          text: 'Every carton is numbered and marked with its room and contents, and the list is checked again at delivery.',
        },
        {
          icon: 'team',
          title: 'Loading',
          text: 'Heavy items go in first and at the bottom, cartons are stacked by weight, and the load is tied so nothing shifts on the road.',
        },
        {
          icon: 'truck',
          title: 'Transport',
          text: 'A well-maintained vehicle matched to your volume, from a tempo for a 1 BHK to a full-size truck for a large house.',
        },
        {
          icon: 'home',
          title: 'Unloading & placement',
          text: 'Furniture and cartons are carried to the rooms you choose, with care for floors, walls and door frames.',
        },
        {
          icon: 'check-circle',
          title: 'Unpacking & arranging',
          text: 'On request, the crew unpacks cartons and helps arrange furniture the way you want, so the home is usable on day one.',
        },
      ],
    },
    {
      kind: 'table',
      id: 'packing',
      toc: 'Packing methods',
      eyebrow: 'Packing that protects',
      title: (
        <>
          How we pack <span className="hl">each item</span>
        </>
      ),
      lead: 'Most damage in a move happens because something was packed in a hurry. These are the methods our crew uses for the things families worry about most.',
      caption: 'Packing method for common household items',
      head: ['Item', 'How it is packed'],
      rows: [
        ['Glassware & crockery', 'Each piece wrapped in packing paper and bubble wrap, packed upright in small cartons with padding, and marked fragile and this side up.'],
        ['LED TV & monitors', 'The original box if you still have it; otherwise foam and bubble wrap over the screen and a corrugated sheet on top. Carried and loaded standing upright.'],
        ['Refrigerator', 'Defrosted and dried a day ahead, shelves removed and packed separately, doors taped shut and the body wrapped in foam and corrugated sheets. Kept upright.'],
        ['Washing machine', 'Drained fully, the drum locked with transit bolts where available, hoses packed separately, then wrapped in corrugated sheets and stretch film.'],
        ['Wooden furniture', 'Beds, tables and wardrobes dismantled where possible, corners protected with foam, surfaces covered with corrugated sheets and stretch film. Screws are bagged and labelled.'],
        ['Sofas & mattresses', 'Covered in stretch film or plastic covers to keep out dust and moisture, with extra padding on armrests and corners.'],
        ['Mirrors, glass tops & paintings', 'Corrugated sheets on both sides with corner guards. Large or valuable glass can be packed in a wooden crate.'],
        ['Books & files', 'Packed flat in small cartons, so each box stays light enough to carry safely.'],
        ['Puja items & idols', 'Wrapped separately in soft cloth or foam and packed in a clearly marked carton, or handed to you to carry.'],
        ['Kitchen & gas stove', 'Utensils nested and boxed; the stove is cleaned, wrapped and packed. LPG cylinders must be empty and disconnected.'],
      ],
      note: 'Keep cash, jewellery, important documents and daily medicines with you on moving day rather than on the truck.',
    },
    {
      kind: 'split',
      id: 'loading',
      toc: 'Loading & unloading',
      eyebrow: 'Loading and unloading',
      title: (
        <>
          Careful hands at the <span className="hl">riskiest</span> part of the move
        </>
      ),
      body: [
        <>
          Most breakages do not happen on the highway. They happen on staircases, in lifts and at the back of the
          truck. That is why our crew uses trolleys, sliders, lifting belts and ramps for heavy and bulky items instead
          of dragging them or carrying them awkwardly.
        </>,
        <>
          Inside the truck, the heaviest pieces, such as almirahs, fridges and washing machines, go at the bottom and
          against the front wall. Cartons are stacked by weight, gaps are filled with mattresses and soft items, and the
          load is tied with ropes and straps so that nothing moves over speed breakers or on hill roads.
        </>,
        <>
          At your new home we check for narrow stairs, low doorways and the size of the lift before we start, protect
          door frames where furniture is a tight fit, and place every item in the room you choose.
        </>,
      ],
      photo: { src: loadingImg, alt: 'Packed cartons being unloaded carefully from the back of a van' },
      reverse: true,
    },
    {
      kind: 'tiers',
      id: 'local-intercity',
      toc: 'Local & all-India',
      eyebrow: 'Any distance',
      title: (
        <>
          Local, intercity and <span className="hl">all-India</span> moves
        </>
      ),
      lead: 'The packing standard stays the same at any distance. What changes is the planning: the route, the vehicle, the timing and how the load is secured for the journey.',
      items: [
        {
          name: 'Local shifting',
          tag: 'Within the Tricity',
          text: 'Moves within Chandigarh, Mohali, Panchkula, Zirakpur, Kharar and nearby towns such as Dera Bassi and Pinjore.',
          points: [
            'Usually completed in a few hours to one day',
            'Moves within a sector, a society or across the Tricity',
            'Any day of the week, subject to availability',
          ],
        },
        {
          name: 'Intercity shifting',
          tag: 'North India',
          text: 'Moves to and from Punjab, Haryana, Himachal Pradesh, Delhi NCR, Jammu, Uttarakhand and Rajasthan.',
          points: [
            'Route planned for hill roads, highways and city truck-entry hours',
            'Goods padded and tied for longer drives',
            'Delivery date agreed in advance',
          ],
        },
        {
          name: 'All-India relocation',
          tag: 'Door to door',
          text: 'Long-distance home moves from the Tricity to cities such as Mumbai, Pune, Bengaluru, Hyderabad and Chennai, and back.',
          points: [
            'Extra protective packing for multi-day transit',
            'Transit insurance strongly recommended',
            'Updates on your shipment until delivery',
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
          What decides your house shifting <span className="hl">cost</span>
        </>
      ),
      lead: (
        <>
          There is no honest flat rate for house shifting, because no two moves are the same. Your price depends on the
          factors below, and each one is written into the quotation so you can see what you are paying for. For worked
          examples, read our{' '}
          <AppLink href="/blog/how-much-does-house-shifting-cost-in-chandigarh-1-bhk-2-bhk-and-3-bhk-price-guide">
            1, 2 and 3 BHK shifting cost guide
          </AppLink>
          .
        </>
      ),
      items: [
        {
          title: 'Volume of goods',
          text: 'The number of rooms is only a starting point. A 2 BHK with a full kitchen and a home gym needs more cartons, crew and truck space than a lightly furnished one.',
        },
        {
          title: 'Distance',
          text: 'A move within the Tricity costs far less than an intercity one, where fuel, tolls and the driver’s days on the road add up.',
        },
        {
          title: 'Floors and lift access',
          text: 'Carrying goods up or down stairs takes more time and more hands than using a lift. A long walk from the truck to the door also counts.',
        },
        {
          title: 'Packing required',
          text: 'Full packing of every item costs more than packing only fragile goods. Special packing, such as wooden crates, is quoted separately.',
        },
        {
          title: 'Moving date',
          text: 'Weekends, month-ends and the festive and wedding seasons are busier, so prices can be higher. Booking one to two weeks ahead helps.',
        },
        {
          title: 'Add-ons',
          text: 'Transit insurance, storage, car or bike transport and unpacking are optional and listed separately in your quote.',
        },
      ],
      aside: {
        title: 'Get an exact price',
        text: 'Book a free survey, or send a short video of your home on WhatsApp, and we will send you a written quote.',
      },
    },
    {
      kind: 'checklist',
      id: 'checklist',
      toc: 'Checklist',
      eyebrow: 'Be ready on the day',
      title: (
        <>
          Your house shifting <span className="hl">checklist</span>
        </>
      ),
      lead: 'A little preparation keeps moving day calm. This is what we suggest families do, and when.',
      groups: [
        {
          title: 'Two weeks before',
          items: [
            'Confirm your moving date and quote in writing',
            'Decide what to keep, sell, donate or throw away. Less to move means a lower cost',
            'Inform your society or RWA and book the service lift, if there is one',
            'Start address changes with your bank, gas agency and other services',
          ],
        },
        {
          title: 'One week before',
          items: [
            'Use up frozen food and open bottles of liquids',
            'Arrange disconnection of internet and DTH, and final electricity and water readings',
            'Put important papers, jewellery and medicines in a separate bag',
            'Plan parking space for the truck at both buildings',
          ],
        },
        {
          title: 'The day before',
          items: [
            'Defrost and dry the fridge and drain the washing machine',
            'Disconnect the gas cylinder and cap the regulator',
            'Pack a bag of essentials: clothes, toiletries, chargers, snacks and medicines',
            'Keep the keys of every cupboard and room in one place',
          ],
        },
        {
          title: 'Moving day',
          items: [
            'Walk through every room with the team lead before packing starts',
            'Keep valuables with you, not on the truck',
            'Check the inventory list before the truck leaves',
            'At the new home, tick off cartons and furniture as they come in',
          ],
        },
      ],
    },
    {
      kind: 'split',
      id: 'insurance',
      toc: 'Insurance',
      eyebrow: 'Peace of mind',
      title: (
        <>
          Transit insurance for your <span className="hl">household goods</span>
        </>
      ),
      body: [
        <>
          Good packing prevents almost all damage, but a road journey always carries some risk, especially over long
          distances and hill routes. That is why insurance for your goods is available on every move, arranged through
          an insurance company, in two forms.
        </>,
        <>
          The cover is based on the value you declare, so list items such as the TV, appliances and furniture at
          realistic values. We explain the premium, what is and is not covered and how claims work before your move, so
          you can choose. Learn more in our{' '}
          <AppLink href="/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods">
            guide to transit insurance for household goods
          </AppLink>
          .
        </>,
      ],
      points: [
        'Transit insurance covers loss or damage while your goods are on the road, for example in an accident, fire or theft',
        'Comprehensive insurance also covers the risks during packing, loading and unloading',
      ],
      photo: { src: securePackingImg, alt: 'Securely taped cartons stacked on a trolley beside a moving truck' },
    },
    {
      kind: 'gallery',
      id: 'our-work',
      toc: 'Our work',
      eyebrow: 'Real jobs, real photos',
      title: (
        <>
          Photos from our <span className="hl">house moves</span>
        </>
      ),
      lead: 'These photos are from our own jobs in and around Chandigarh, not stock images.',
      photos: [
        { src: '/brand/work/household-goods-packed.jpg', width: 500, height: 500, caption: 'Household goods packed', alt: 'Furniture and household goods wrapped and boxed by Apple Logistics, ready for loading' },
        { src: '/brand/work/house-items-packed-for-shifting.jpg', width: 500, height: 500, caption: 'Full house packing', alt: 'Complete house contents packed and stacked for a household move' },
        { src: '/brand/work/washing-machine-packing.jpg', width: 500, height: 500, caption: 'Appliance packing', alt: 'Washing machine packed in corrugated sheets for safe shifting' },
      ],
    },
  ],
  reviews: ['Rohit Sharma', 'Neha Verma', 'Sandeep Kumar', 'Manoj Thakur', 'Ritika Saini', 'Vikas Mehta'],
  faqs: [
    {
      q: 'How much does house shifting cost in Chandigarh?',
      a: [
        'House shifting charges depend on the volume of goods, the distance, floor and lift access, how much packing you need and your moving date. A local 1 BHK move costs much less than a 3 BHK move to another state.',
        `Every customer gets a free survey and a written quotation with no hidden charges. Call ${SITE.phone.display} or share your list of items on WhatsApp for an exact price.`,
      ],
    },
    {
      q: 'How long does a local house shifting take?',
      a: [
        'Most local moves within Chandigarh, Mohali and Panchkula are completed in a few hours to one day, depending on the size of the home, the floors involved and how much packing is needed. For large homes, packing can start a day early so that moving day itself is shorter.',
      ],
    },
    {
      q: 'Do you dismantle and reassemble furniture?',
      a: [
        'Our crew dismantles furniture that needs to be taken apart for safe transport, such as beds, dining tables and wardrobes, and bags and labels the fittings. Mention any modular or fitted furniture during the survey, along with what you need reassembled, so it is planned and included in your quote.',
      ],
    },
    {
      q: 'Do I need to pack anything myself?',
      a: [
        'No. Our crew packs everything, but it helps to sort clothes and papers and decide what you are not taking. Drawers and wardrobes are emptied and their contents packed in cartons, so the furniture travels light and nothing shifts inside. Keep cash, jewellery and important documents aside and carry them yourself.',
      ],
    },
    {
      q: 'Which items will you not transport?',
      a: [
        'For safety, we do not carry filled LPG cylinders, petrol or diesel, firecrackers, acids, paints and other flammable or hazardous materials. We also recommend that you carry cash, jewellery, important documents and medicines yourself rather than sending them on the truck.',
      ],
    },
    {
      q: 'Can you move my car or bike with my household goods?',
      a: [
        'Yes. Car transport and bike transport can be booked along with your house shifting, so the whole move is planned together. A bike can travel packed in the same truck as your household goods, while a car goes on a car carrier.',
      ],
    },
    {
      q: 'Is my household shifting insured?',
      a: [
        'Transit insurance is available for every move, and comprehensive insurance can also cover packing, loading and unloading. The cover is based on the declared value of your goods. We explain the options, the premium and the claim process before your move.',
      ],
    },
    {
      q: 'How early should I book packers and movers?',
      a: [
        'Book one to two weeks ahead for a local move and two to three weeks ahead for an intercity or all-India move. Weekends, month-ends and the festive and wedding seasons fill up quickly, so book earlier if your date falls then.',
      ],
    },
    {
      q: 'Do you shift homes from Chandigarh to other states?',
      a: [
        'Yes. Along with local shifting in the Tricity, we move households from Chandigarh to cities across India, including Delhi NCR, Jaipur, Mumbai, Pune and Bengaluru, and to hill towns in Himachal Pradesh. Long-distance moves get extra protective packing and an agreed delivery schedule.',
      ],
    },
  ],
  guides: [
    {
      href: '/blog/how-much-does-house-shifting-cost-in-chandigarh-1-bhk-2-bhk-and-3-bhk-price-guide',
      label: 'House shifting cost in Chandigarh: 1, 2 and 3 BHK guide',
    },
    { href: '/blog/household-shifting-tips-in-chandigarh', label: 'Household shifting tips for Chandigarh families' },
    { href: '/blog/packing-materials-for-safe-moving', label: 'Packing materials for a safe move' },
    { href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs', label: 'How to declutter before a move and save' },
  ],
  offers: [
    '1 BHK house shifting',
    '2 BHK house shifting',
    '3 BHK and villa shifting',
    'Local house shifting in the Tricity',
    'Intercity house shifting',
    'All-India household relocation',
    'Packing and unpacking',
    'Loading and unloading',
  ],
  updated: '2026-10-20',
};
