import zirakpurImg from '@/assets/images/locations/zirakpur.jpg';
import { AppLink } from '@/components/AppLink';
import type { BlogPost } from '../types';

const SLUG = 'mohali-aerocity-and-zirakpur-high-rise-lift-booking-and-rwa-rules';

export const mohaliAerocityZirakpurHighRiseLiftBookingRwaRules: BlogPost = {
  slug: SLUG,
  path: `/blog/${SLUG}`,
  title: 'Mohali Aerocity & Zirakpur High-Rise Moving: Lift Booking and RWA Rules',
  h1: 'Mohali Aerocity and Zirakpur High-Rise Moving: Lift Booking and RWA Rules',
  crumb: 'Aerocity & Zirakpur Lift Rules',
  description:
    'Shifting into a flat in Mohali Aerocity or a Zirakpur high-rise? Learn service lift booking, RWA gate pass, deposit and timing rules, plus flat shifting costs from movers and packers Chandigarh.',
  excerpt:
    'A practical guide for families shifting into high-rise flats in Mohali Aerocity and Zirakpur: how to book the service lift, what the RWA asks for, typical fees and deposits, and how to plan the moving day.',
  category: 'Local moving',
  primaryKeyword: 'movers and packers Chandigarh',
  keywords: [
    'movers and packers Chandigarh',
    'Mohali Aerocity flat shifting',
    'Zirakpur high-rise shifting',
    'society lift booking rules',
    'RWA move-in rules Mohali',
    'packers and movers in Zirakpur',
    'packers and movers in Mohali',
    'flat shifting in Tricity',
  ],
  image: zirakpurImg,
  imageAlt: 'High-rise residential towers in Zirakpur where Apple Logistics plans flat moves around service lift slots and RWA rules',
  published: '2026-12-10',
  updated: '2026-12-10',
  wordCount: 990,
  readMinutes: 5,
  takeaways: [
    'Most Aerocity and Zirakpur high-rise societies want 24–72 hours of written notice, a gate pass and a booked service lift slot before any truck enters.',
    'Expect a non-refundable move-in fee of about ₹1,000–₹3,000 and a refundable damage deposit of about ₹2,000–₹5,000; get receipts for both.',
    'Moving is usually allowed only in daytime hours (often 9:00 AM–6:00 PM), and passenger lifts are off-limits for furniture and appliances.',
    'Local flat shifting within the Tricity costs about ₹4,500–₹8,000 for a 1 BHK, ₹7,500–₹13,500 for a 2 BHK and ₹11,500–₹19,500 for a 3 BHK.',
  ],
  intro: (
    <>
      <p>
        Moving into a high-rise flat in <strong>Mohali Aerocity</strong> or <strong>Zirakpur</strong> is less about the truck and more about the
        building. Before a single carton leaves your old home, the society wants written notice, a <strong>gate pass</strong>, a booked{' '}
        <strong>service lift slot</strong>, a refundable damage deposit and, for tenants, proof of police verification. Miss one of these and the
        guard can hold your truck at the gate while the crew waits on the clock.
      </p>
      <p>
        As experienced{' '}
        <AppLink href="/">
          <strong>movers and packers Chandigarh</strong>
        </AppLink>{' '}
        families rely on, Apple Logistics shifts flats into these towers every week. This guide covers what RWAs typically ask for, how to book the
        lift, and how to plan the day so you keep your deposit and finish on time.
      </p>
    </>
  ),
  sections: [
    {
      id: 'why-high-rise-moves-are-different',
      title: 'Why Aerocity and Zirakpur High-Rise Moves Need Extra Planning',
      body: (
        <>
          <p>
            Aerocity is a planned township developed by{' '}
            <a href="https://www.gmada.gov.in/" target="_blank" rel="noopener">
              GMADA (Greater Mohali Area Development Authority)
            </a>{' '}
            near the Chandigarh International Airport, with group housing towers alongside plotted homes. Zirakpur, on the other side of the airport,
            has grown into the Tricity&apos;s densest cluster of apartment towers along VIP Road, PR-7 Airport Road, Patiala Road and the
            Chandigarh–Ambala highway.
          </p>
          <p>Both areas share the same moving challenges:</p>
          <ul>
            <li>
              <strong>One service lift for hundreds of flats:</strong> towers often have a single goods lift, so slots are rationed and month-end
              dates fill up fast.
            </li>
            <li>
              <strong>Low basement clearance:</strong> most basements cannot take a 14–17 ft container truck, so loading happens at a ground-level
              bay or porch.
            </li>
            <li>
              <strong>Traffic restrictions:</strong> heavy vehicles face peak-hour restrictions on PR-7 Airport Road, so truck timing has to fit
              both the road and the society window.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'common-rwa-rules',
      title: 'Common RWA Move-In Rules in Mohali Aerocity and Zirakpur Societies',
      body: (
        <>
          <p>
            Every society writes its own bylaws, so always ask your estate office for the current version. In our experience, most Resident Welfare
            Associations and maintenance agencies in these areas ask for the following:
          </p>
          <div className="table-wrap" role="region" aria-labelledby="rwa-rules-table" tabIndex={0}>
            <table className="data-table">
              <caption id="rwa-rules-table">Typical RWA requirements for high-rise moves in Aerocity and Zirakpur</caption>
              <thead>
                <tr>
                  <th scope="col">Requirement</th>
                  <th scope="col">What it usually means</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Advance notice</th>
                  <td>Written request to the estate office 24–72 hours before the move</td>
                </tr>
                <tr>
                  <th scope="row">Move-in / move-out fee</th>
                  <td>Non-refundable, roughly ₹1,000–₹3,000 for lift and common-area wear</td>
                </tr>
                <tr>
                  <th scope="row">Damage deposit</th>
                  <td>Refundable, roughly ₹2,000–₹5,000, returned after a joint lift and lobby check</td>
                </tr>
                <tr>
                  <th scope="row">Allowed hours</th>
                  <td>Daytime only, often 9:00 AM–6:00 PM; some societies restrict Sundays</td>
                </tr>
                <tr>
                  <th scope="row">Tenant documents</th>
                  <td>Rent agreement and tenant police verification receipt</td>
                </tr>
                <tr>
                  <th scope="row">No-dues / NOC</th>
                  <td>Maintenance cleared at the old flat before the move-out gate pass is issued</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Tenant verification in both Mohali and Zirakpur (SAS Nagar district) can be applied for through{' '}
            <a href="https://www.punjabpolice.gov.in/" target="_blank" rel="noopener">
              Punjab Police citizen services
            </a>
            . If you have bought a flat in a newer project, your builder&apos;s registration details and possession terms are listed on{' '}
            <a href="https://rera.punjab.gov.in/" target="_blank" rel="noopener">
              RERA Punjab
            </a>
            , which helps if the society is still run by the builder&apos;s maintenance team rather than an RWA.
          </p>
        </>
      ),
    },
    {
      id: 'service-lift-booking-steps',
      title: 'How to Book the Service Lift: A 6-Step Checklist',
      body: (
        <>
          <ol className="post-steps">
            <li>
              <strong>Book in writing:</strong> email or sign the lift register for a 3–4 hour slot. Verbal bookings are the main cause of weekend
              clashes.
            </li>
            <li>
              <strong>Share the crew details:</strong> give security the truck number and the names of the crew so the gate pass is ready.
            </li>
            <li>
              <strong>Photograph the lift:</strong> take dated photos of the cabin walls, floor and buttons with a guard present.
            </li>
            <li>
              <strong>Pad the cabin:</strong> your movers should line walls and floor with corrugated sheets or blankets before the first load.
            </li>
            <li>
              <strong>Respect the load limit:</strong> never use passenger lifts for furniture, and keep each trip well under the rated capacity.
            </li>
            <li>
              <strong>Close out the same day:</strong> do a joint check with the guard and ask for your deposit refund in writing.
            </li>
          </ol>
          <p>
            Moving into a flat in Dhakoli instead? Our{' '}
            <AppLink href="/blog/moving-to-a-flat-in-dhakoli-society-rules-and-lift-booking-checklist">
              Dhakoli society rules and lift booking checklist
            </AppLink>{' '}
            covers the same steps for that area.
          </p>
        </>
      ),
    },
    {
      id: 'flat-shifting-cost',
      title: 'Flat Shifting Cost for High-Rise Moves in the Tricity',
      body: (
        <>
          <p>
            Local rates depend on the volume of goods, floor level, carrying distance from the truck to the lift and whether the society allows
            only a short lift window. Typical 2026 ranges for a local move within the Tricity are:
          </p>
          <ul>
            <li>
              <strong>1 BHK flat:</strong> ₹4,500–₹8,000
            </li>
            <li>
              <strong>2 BHK flat:</strong> ₹7,500–₹13,500
            </li>
            <li>
              <strong>3 BHK flat:</strong> ₹11,500–₹19,500
            </li>
          </ul>
          <p>
            Society fees and deposits are paid by the resident to the RWA and are not part of the mover&apos;s quote. For a detailed breakdown, read
            our{' '}
            <AppLink href="/blog/packers-and-movers-charges-in-chandigarh-tricity-1-2-3-bhk-rate-guide">
              Tricity 1, 2 and 3 BHK rate guide
            </AppLink>
            .
          </p>
        </>
      ),
    },
    {
      id: 'moving-day-tips',
      title: 'Moving Day Tips to Keep Your Deposit and Your Neighbours Happy',
      body: (
        <>
          <ul>
            <li>
              <strong>Avoid month-end:</strong> the 28th to the 2nd is peak time for lift bookings; mid-month dates are easier to get.
            </li>
            <li>
              <strong>Defrost the fridge a day early:</strong> water leaking in the lift is a common reason deposits are cut.
            </li>
            <li>
              <strong>Measure big items:</strong> check that the double-door fridge, sofa and king-size headboard fit the lift door and the flat
              entrance.
            </li>
            <li>
              <strong>Stage goods in order:</strong> heavy furniture first, cartons after, so the lift is never idle.
            </li>
            <li>
              <strong>Keep a storage fallback:</strong> if possession or the lift slot slips, short-term{' '}
              <AppLink href="/warehouse-storage">warehouse storage</AppLink> saves a second truck trip.
            </li>
          </ul>
          <p>
            Our local teams for{' '}
            <AppLink href="/mohali">
              <strong>packers and movers in Mohali</strong>
            </AppLink>{' '}
            and{' '}
            <AppLink href="/zirakpur">
              <strong>packers and movers in Zirakpur</strong>
            </AppLink>{' '}
            know the towers, gate timings and loading bays in these areas, and our{' '}
            <AppLink href="/house-shifting">house shifting service</AppLink> includes lift padding, dismantling, reassembly and debris removal. To
            lock a date around your lift slot,{' '}
            <AppLink href="/contact-us">request a free survey and written quote</AppLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: 'Can movers use the passenger lift in Aerocity or Zirakpur societies?',
      a: [
        'Almost never. Most societies allow furniture and appliances only in the service or goods lift during a booked slot. Using a passenger lift can lead to a fine or a cut from your damage deposit.',
      ],
    },
    {
      q: 'How much do societies charge when you move into a flat?',
      a: [
        'Most societies in Mohali Aerocity and Zirakpur charge a non-refundable move-in fee of about ₹1,000–₹3,000 and take a refundable damage deposit of about ₹2,000–₹5,000. The exact amounts are set by each RWA or maintenance agency.',
      ],
    },
    {
      q: 'Can I shift into my flat at night or on Sunday?',
      a: [
        'Usually not. Most high-rise societies allow moves only in daytime hours, often 9:00 AM to 6:00 PM, and some restrict Sundays and public holidays. Confirm the window with the estate office before you book the truck.',
      ],
    },
    {
      q: 'Is tenant police verification required before moving in?',
      a: [
        'Yes. In SAS Nagar district, which covers Mohali and Zirakpur, societies generally ask tenants for a rent agreement and a police verification receipt before issuing a move-in gate pass.',
      ],
    },
  ],
  sources: [
    { label: 'Greater Mohali Area Development Authority (GMADA)', url: 'https://www.gmada.gov.in/' },
    { label: 'Punjab Police – Citizen Services', url: 'https://www.punjabpolice.gov.in/' },
    { label: 'Real Estate Regulatory Authority (RERA) Punjab', url: 'https://rera.punjab.gov.in/' },
    { label: 'District Administration SAS Nagar (Mohali)', url: 'https://sasnagar.nic.in/' },
  ],
  service: { slug: '/house-shifting', moveType: 'House shifting' },
  reviews: ['Neha Verma', 'Sandeep Kumar'],
  related: [
    { href: '/mohali', label: 'Packers and Movers in Mohali' },
    { href: '/zirakpur', label: 'Packers and Movers in Zirakpur' },
    { href: '/', label: 'Movers and Packers in Chandigarh' },
    { href: '/blog/moving-to-a-flat-in-dhakoli-society-rules-and-lift-booking-checklist', label: 'Dhakoli Society Rules & Lift Booking Checklist' },
    { href: '/blog/chandigarh-to-mohali-shifting-cost-for-1bhk-2bhk-and-3bhk', label: 'Chandigarh to Mohali Shifting Cost' },
    { href: '/house-shifting', label: 'House Shifting Services' },
    { href: '/warehouse-storage', label: 'Warehouse & Storage Services' },
  ],
};
