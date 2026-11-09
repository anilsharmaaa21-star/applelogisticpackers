import type { Metadata } from 'next';
import Image from 'next/image';
import heroImg from '@/assets/images/household-shifting-chandigarh.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead, UpdatedNote } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, SERVICES, SITE, WORK_PHOTOS, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/students-and-pg-room-shifting-chandigarh-mohali';
const TITLE = 'Students & PG Room Shifting in Chandigarh Mohali | 1 BHK & Bachelor Guide';
const DESCRIPTION =
  'Affordable student, PG & 1 BHK room shifting in Chandigarh and Mohali. Actual 1 RK/1 BHK rates (₹2,500+), bike transport, Tata Ace booking, PG rules & instant quote.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Branches', path: NAV.branches },
  { name: 'Student & PG Shifting', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How much does a student PG or single room shifting cost in Chandigarh and Mohali?',
    a: [
      'For a compact student PG or single room setup (consisting of a single bed/mattress, study desk, ergonomic chair, cooler or fan, laptop setup, and 4 to 6 luggage cartons), professional shifting charges in Chandigarh and Mohali typically range between ₹2,500 and ₹4,200. If you are moving a complete 1 BHK apartment with refrigerator, washing machine, and sofa, the cost ranges between ₹4,800 and ₹8,500. Rates include a dedicated Tata Ace mini-truck, 2 trained loaders, protective bubble wrapping for electronics, and door-to-door transit with zero hidden stair or parking surcharges.',
    ],
  },
  {
    q: 'Can two or three students or flatmates share one moving tempo to split costs?',
    a: [
      'Yes, absolutely! Co-sharing a moving vehicle is one of the most effective ways for college friends and flatmates to save money. If two or three students are moving from the same hostel, PG building, or neighbouring sectors to the same college campus or apartment society in Mohali or Kharar, we can consolidate your belongings inside a single Tata Ace or 14ft container truck. Each student’s cartons are labeled with colour-coded tags to prevent mix-ups, and the vehicle freight is divided evenly, saving each student 40% to 50% compared to booking separate tempos.',
    ],
  },
  {
    q: 'How do you transport a motorcycle or scooty along with student luggage?',
    a: [
      'We regularly transport two-wheelers (such as Honda Activa, TVS Jupiter, Royal Enfield Bullet, Yamaha R15, and KTM Duke) alongside student room luggage. Your two-wheeler’s mirrors are carefully removed and crated, while the fuel tank, headlight visor, and side fairings are cocooned in double-layer air bubble wrap and corrugated foam sheets. The vehicle is securely lashed using nylon ratchet tie-down straps inside the covered container truck alongside your boxed luggage. Local two-wheeler transport starts at just ₹800 to ₹1,500 when bundled with your room shift.',
    ],
  },
  {
    q: 'What are the PG landlord notice rules and security deposit recovery guidelines in Mohali and Chandigarh?',
    a: [
      'In popular PG hubs like Mohali Phases 3B2, 5, 7, Sector 70, and Chandigarh Sectors 15 and 22, PG owners strictly mandate a 30-day written or WhatsApp move-out notice. To ensure your full security deposit (typically 1 to 2 months’ rent) is refunded promptly without deductions, conduct a joint walk-through with the landlord 24 hours before moving. Verify the working condition of the geyser, AC remote, study table, and room keys. Our moving crew completes packing cleanly and removes all empty tape rolls and carton scraps, ensuring the room is handed back in pristine condition.',
    ],
  },
  {
    q: 'How do you handle room shifting from 2nd or 3rd floor barsati rooms without an elevator?',
    a: [
      'Many student PGs and rental accommodations in Chandigarh sectors and Mohali kothis are situated on first, second, or third floor rooftop barsatis with narrow spiral or outdoor staircases and no lift. Apple Logistics accounts for stair carrying in your initial transparent written quotation. Our physically fit moving crew uses specialized shoulder carrying straps and protective corner guards to transport mattresses, steel almirahs, and heavy book cartons down tight stairwells without causing any structural scratches or wall dings.',
    ],
  },
  {
    q: 'Can Apple Logistics manage last-minute urgent shifting during semester-end or job changes?',
    a: [
      'Yes. We understand that university semester endings, exam schedules, hostel vacate notices, and sudden corporate job changes in Mohali IT City often require fast turnaround. We maintain dedicated on-call Tata Ace and Mahindra Bolero mini-trucks across Chandigarh, Mohali, and Kharar capable of mobilizing within 60 to 90 minutes of your call or WhatsApp booking. For same-day urgent moves, simply share a quick 30-second room video on WhatsApp at +91 88727 73000 to receive an instant binding quote.',
    ],
  },
];

export default function StudentsPgRoomShiftingPage() {
  const url = absoluteUrl(PATH);
  const serviceId = `${url}#service`;

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          crumbs: CRUMBS,
          mainEntityId: serviceId,
          extra: [
            {
              '@type': 'ImageObject',
              '@id': `${url}#photo`,
              url: absoluteUrl(heroImg.src),
              caption: 'Students and PG room shifting in Chandigarh and Mohali by Apple Logistics',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Students & PG Room Shifting in Chandigarh Mohali',
              serviceType: 'Student Relocation, 1 BHK & PG Room Shifting',
              description: DESCRIPTION,
              url,
              image: { '@id': `${url}#photo` },
              provider: { '@id': absoluteUrl('/#business') },
              areaServed: [
                {
                  '@type': 'City',
                  name: 'Chandigarh',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Chandigarh',
                    addressRegion: 'Chandigarh',
                    addressCountry: 'IN',
                  },
                },
                {
                  '@type': 'City',
                  name: 'Mohali',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Mohali',
                    addressRegion: 'Punjab',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Student & PG Room Shifting Services',
                itemListElement: SERVICES.map((s) => ({
                  '@type': 'Offer',
                  itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(s.slug) },
                })),
              },
            },
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') },
              })),
            },
          ],
        })}
      />

      {/* 1. Hero Section with Prefilled Form */}
      <QuoteHero
        crumbs={CRUMBS}
        kicker="Student, PG & Bachelor Relocation Guide · Chandigarh Tricity & Mohali Corridors"
        h1={
          <>
            Students &amp; PG Room Shifting in <span>Chandigarh &amp; Mohali</span>: 1 BHK, Bachelor &amp; Room Moving Guide
          </>
        }
        lead={
          <>
            Moving out of a PG room in Mohali Phase 7, shifting between rental floors in Chandigarh Sector 15, or relocating from university hostels near Panjab University or CU Gharuan? Apple Logistics provides pocket-friendly, professional 1 RK, 1 BHK, and PG room shifting services designed specifically for university students, coaching aspirants, and working bachelors. Backed by 35+ years of trusted relocation expertise as premier{' '}
            <AppLink href="https://www.applelogisticspackers.in/">packers and movers chandigarh</AppLink> and top-rated <AppLink href="https://www.applelogisticspackers.in/mohali">packers and movers mohali</AppLink>, a 4.9 Google rating, verified moving staff, and agile Tata Ace (Chhota Hathi) mini-trucks, we handle your mattress, study desk, laptop setup, books, and scooty/bike with utmost care and zero hidden charges.
          </>
        }
        highlights={[
          'Affordable student & bachelor moving packages starting at just ₹2,500 with zero hidden fees',
          'Dedicated Tata Ace (Chhota Hathi) & Mahindra Bolero fleet tailored for narrow sector lanes',
          'Door-to-door bike & scooty transport with double bubble wrap, mirror crating & transit insurance',
          'Fast clearances for Panjab University, Chandigarh University, CGC Landran & Mohali IT City',
        ]}
        image={{
          src: heroImg,
          alt: 'Students and PG room shifting in Chandigarh and Mohali by Apple Logistics',
          position: '50% 50%',
        }}
        moveType="1 BHK shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote for student / PG room shifting in Chandigarh and Mohali."
        defaultFrom="Chandigarh"
        defaultTo="Mohali"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and student benefits">
        <div className="wrap trust-in">
          <p className="trust-label">Student Moving Standards</p>
          <div className="trust-track">
            <span className="trust-item">
              <Icon name="shield" />
              Student Budget Rates
            </span>
            <span className="trust-item">
              <Icon name="truck" />
              Dedicated Tata Ace Fleet
            </span>
            <span className="trust-item">
              <Icon name="check" />
              Transit Insurance
            </span>
            <span className="trust-item">
              <Icon name="home" />
              Stairwell Carry Experts
            </span>
            <span className="trust-item">
              <Icon name="team" />
              35+ Years Moving Legacy
            </span>
          </div>
        </div>
      </section>

      {/* Quick Facts Section */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Relocation Parameters"
            title="Student &amp; PG Room Shifting at a Glance"
            lead="Essential logistics, vehicle specifications, crew allocation, and operational timelines for single room, 1 RK, and 1 BHK moves across Chandigarh and Mohali."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption-pg" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption-pg" className="sr-only">
                Student and PG Room Shifting Quick Facts Table
              </caption>
              <thead>
                <tr>
                  <th scope="col">Logistics Parameter</th>
                  <th scope="col">Operational Details &amp; Solutions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Key Student &amp; PG Catchment Hubs</th>
                  <td>
                    <strong>Chandigarh:</strong> Sectors 15, 20, 22, 34 (coaching hub), 35, 36, 37, 40, and Panjab University Campus (Sector 14 &amp; 25).<br />
                    <strong>Mohali:</strong> Phase 1, Phase 2, Phase 3B2, Phase 5, Phase 7, Phase 10, Sector 70, Sector 71, Sector 68, and Sector 82 (IT City).<br />
                    <strong>Greater Tricity Campuses:</strong> Chandigarh University (CU Gharuan), CGC Landran, Rayat Bahra (Sahauran), and Kharar Sunny Enclave.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Fleet Deployed for Room Shifting</th>
                  <td>
                    <strong>Tata Ace (Chhota Hathi):</strong> 750 kg payload capacity, ideal for 1 room / bachelor PG moves; easily enters narrow 10ft sector backlanes.<br />
                    <strong>Mahindra Bolero Maxi Truck:</strong> 1,200 kg capacity, perfect for full 1 BHK setups with extra furniture or two-wheelers.<br />
                    <strong>14ft Closed Container:</strong> Sealed weatherproof truck deployed when flatmates co-share or for intercity student moves.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Typical Moving Duration</th>
                  <td>
                    Local Chandigarh to Mohali: <strong>2 to 4 hours total</strong> from packing start to complete room arrangement at destination.<br />
                    Intercity Moves (e.g., Chandigarh/Mohali to Delhi NCR or Himachal): Same-day or guaranteed next-morning delivery.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Crew Allocation &amp; Floor Logistics</th>
                  <td>
                    2 to 3 physically trained moving professionals. Specialists in carrying mattresses, steel almirahs, and study desks up narrow staircases to G+1, G+2, and 3rd floor rooftop barsatis without elevators.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Cost Advantage vs Large Movers</th>
                  <td>
                    40% to 60% more affordable than standard full-kothi household moving rates. Pay only for the space and manpower your room inventory actually requires.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Comprehensive Student, PG & Bachelor Guide */}
      <section className="section svc-sec pt-0" id="student-guide">
        <div className="wrap">
          <SectionHead
            id="student-guide"
            eyebrow="Targeted Moving Guide"
            title="Complete Shifting Guide for Students, PGs &amp; Bachelors in Chandigarh-Mohali"
            lead="Whether you are a university scholar, competitive coaching student, or an IT professional living in a shared flat, moving a single room requires agility, budget-friendly rates, and zero bureaucratic headaches."
          />

          <div className="copy copy-wide">
            <p>
              Chandigarh and Mohali form North India’s premier education and tech triangle. Thousands of students and early-career professionals reside in paying guest (PG) accommodations, rental floors, and 1 BHK flats across the Tricity. However, when it comes to shifting, students face a frustrating dilemma: auto-rickshaws and informal loading three-wheelers are too small, unsafe for laptops, and refuse to carry heavy beds, while conventional packers and movers quote exorbitant rates meant for full 3 BHK family bungalows.
            </p>
            <p>
              Apple Logistics bridges this exact gap with specialized, right-sized mini-tempo logistics. Below is our field-tested neighborhood guide covering every major student and bachelor corridor across Chandigarh and Mohali.
            </p>
          </div>

          <div className="feature-grid" style={{ marginTop: '36px' }}>
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>Mohali PG Hubs (Phases 3B2, 5, 7, and Sector 70)</h3>
                <p>
                  Mohali’s Phase 3B2, Phase 7, and Sector 70 are the epicenters of PG living, packed with private rooms, food streets, and library lounges. Residential kothis here frequently house bachelors across upper floors and rooftop barsatis. Streets are tightly lined with parked vehicles on both curbs, making large multi-axle trucks impossible to maneuver. Our agile Tata Ace mini-trucks navigate these lanes seamlessly, parking right outside your gate for quick loading.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>Panjab University (PU Sector 14 &amp; Sector 25 South Campus)</h3>
                <p>
                  Relocating out of PU university hostels (such as Boys Hostels 1–8 or Girls Hostels 1–10) or research scholar apartments requires strict compliance with university security protocols. Students must present a signed <strong>Warden Outpass / Luggage Clearance Slip</strong> at Gate 1 or Gate 2 before commercial vehicles can exit. Apple Logistics drivers carry complete vehicle commercial permits and driver Aadhaar KYC to ensure zero delays at university checkpoints.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>Chandigarh Coaching &amp; Rental Sectors (15, 20, 22, 34)</h3>
                <p>
                  Sector 34 is the coaching capital of Punjab and Haryana (housing hundreds of IAS, JEE, and NEET academies), while Sectors 15 and 22 offer affordable student rental rooms. Shifting here involves navigating Chandigarh’s historic 10-foot rear service backlanes. We schedule loading to avoid busy coaching class break hours and protect heavy reference books and technical equipment in reinforced 5-ply cartons.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Chandigarh University (Gharuan) &amp; CGC Landran</h3>
                <p>
                  With over 40,000 students, Chandigarh University at Gharuan and CGC at Landran drive immense shifting demand along the NH 5 and Kharar-Banur corridors. Many students transition from university dorms to private rental flats in Sunny Enclave, Shivalik City, and Gillco Valley. We provide dedicated inter-corridor shuttles capable of carrying your room contents and motorcycle together in a single trip.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>Mohali IT City (Sectors 82, 83) &amp; Phase 8/8B Industrial Area</h3>
                <p>
                  Housing tech enterprises like Infosys, Quark, and hundreds of IT startups, Mohali’s tech zones attract thousands of engineers and analysts. When lease terms expire or career promotions trigger a relocation, our team manages swift weekend or evening after-office moves, ensuring work laptops, dual-monitor setups, and ergonomic workstations are transported with zero downtime.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Co-Sharing Tempo Moves: Split Costs with Flatmates</h3>
                <p>
                  Moving with a college buddy, roommate, or batchmate? You can combine your luggage into a single 14ft container truck or Tata Ace. We use color-coded identification tags on every box and item to maintain complete inventory separation, allowing flatmates to divide transportation expenses equally and slash moving budgets by up to 50%.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Real Ground Realities & Local Regulations */}
      <section className="section svc-sec pt-0" id="ground-realities">
        <div className="wrap">
          <SectionHead
            id="ground-realities"
            eyebrow="Ground Realities"
            title="Important City Rules, PG Landlord SOPs &amp; Truck Timings"
            lead="Relocating between Chandigarh and Mohali involves specific municipal restrictions, gated community rules, and landlord handover procedures that every student and bachelor must understand."
          />

          <div className="feature-grid">
            <article className="why">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>PG Landlord 30-Day Notice &amp; Security Deposit Recovery</h3>
                <p>
                  In Mohali and Chandigarh, PG landlords strictly enforce a 30-day move-out notice. Failing to give proper written notice often results in landlords forfeiting your 1-to-2 month security deposit. Always send your notice via WhatsApp or email, and request a joint physical inspection of AC remotes, geysers, study tables, and door locks 24 hours prior to moving day. Apple Logistics ensures clean, tidy packing with zero wall scuffs so you receive your full deposit back on the spot.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Chandigarh Independent Kothi Service Backlanes</h3>
                <p>
                  Unlike modern societies with wide podiums, traditional residential kothis in Chandigarh Sectors 15, 20, and 22 feature narrow 10–12 foot rear service lanes with low-hanging electrical wires, broadband cables, and parked two-wheelers. Standard 17ft or 19ft moving trucks cannot enter these lanes. Apple Logistics utilizes compact Tata Ace (Chhota Hathi) vehicles that drive directly to the back entrance for effortless, direct loading.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="clock" />
              </i>
              <div>
                <h3>Chandigarh UT Heavy Commercial Vehicle Curfew Timings</h3>
                <p>
                  Chandigarh Traffic Police enforces strict heavy vehicle entry prohibitions on city arterial roads during morning office rush (<strong>8:30 AM to 10:30 AM</strong>) and evening peak hours (<strong>5:00 PM to 8:30 PM</strong>). While small LCVs like Tata Ace face fewer curbs, large trucks shifting shared 2/3 BHK flats are scheduled to depart outside these restricted curfew windows to prevent transit delays.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Mohali RWA Night Gate Closure Regulations</h3>
                <p>
                  Most residential sectors in Mohali (such as Sectors 68, 69, 70, 71, and Phases 3B2 &amp; 7) close their interior security gates at 10:30 PM for neighborhood safety. Furthermore, RWA bylaws prohibit noisy loading operations past 8:00 PM. We recommend scheduling student and bachelor moves between 9:00 AM and 4:00 PM to ensure peaceful, unobstructed access.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Hostel Warden Gate Passes &amp; Campus Formalities</h3>
                <p>
                  At Panjab University, Chandigarh University, and CGC Landran, campus security guards will not permit tempos loaded with mattresses or luggage to depart without a physical gate pass stamped by the hostel warden and accounts office. Always secure your stamped outpass the day before moving to avoid having the moving truck wait at the university gate.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="phone" />
              </i>
              <div>
                <h3>Barsati &amp; Multi-Story Walk-Up Stair Logistics</h3>
                <p>
                  A large percentage of bachelor rental rooms are situated on 2nd or 3rd floor rooftop barsatis without elevators. Carrying heavy solid-wood study tables, steel trunks, and foam mattresses down narrow staircases requires physical stamina and technique. Our experienced crew uses padded shoulder harnesses to prevent stairwell bottlenecks and accidental wall gouges.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>High-Density PG Villages: Burail, Attawa, Mataur &amp; Kumbra</h3>
                <p>
                  Budget student hubs like Burail (Sector 45), Attawa (Sector 42), Kajheri (Sector 52), Badheri (Sector 41) in Chandigarh, and Mataur (Phase 7), Kumbra (Sector 68), and Shahi Majra (Phase 5) in Mohali feature narrow 8-to-10 foot winding lanes packed with parked two-wheelers and local food stalls. Standard moving trucks cannot enter. Apple Logistics dispatches compact Tata Ace (Chhota Hathi) mini-trucks paired with heavy-duty wheeled flatbed hand trolleys. We stage vehicles at open lane mouths and porter your luggage safely to your room doorstep with zero traffic disruption.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>High-Rise Society Bylaws: Purab Premium, Wave Estate &amp; Homeland</h3>
                <p>
                  For students and IT professionals moving into modern multistory complexes like Purab Premium Apartments (Sector 88), Wave Estate (Sector 85), Jal Vayu Vihar (Sector 67), Homeland Heights (Sector 70), or Gillco Valley and Sunny Enclave in Kharar, society management enforces mandatory move-in/move-out gate passes, service elevator reservations, security deposit checks, and strict 9:30 AM to 6:00 PM moving windows. Apple Logistics coordinates directly with security desks, submits driver and crew KYC, and provides elevator protective wall blankets to prevent accidental scuffs.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Actual 1/2/3 BHK & PG Room Rate Table */}
      <section className="section svc-sec pt-0" id="rates">
        <div className="wrap">
          <SectionHead
            id="rates"
            eyebrow="Honest &amp; Transparent Rates"
            title="Student, PG &amp; 1 BHK Room Shifting Charges (Actual Rate Table)"
            lead="No inflated estimates, no hidden stair charges, and no surprise vehicle parking fees. Here is our genuine, transparent price table for room and apartment shifting across Chandigarh and Mohali."
          />

          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Inventory Volume (Room Setup vs Full 1 BHK)</h3>
                <p>
                  A minimal student room with 4 cartons, a mattress, and a study desk fits into a compact Tata Ace. A fully furnished 1 BHK with a double bed, sofa, fridge, and washing machine requires a larger 14ft closed container truck and additional packing materials.
                </p>
              </li>
              <li>
                <h3>Floor Level &amp; Elevator Availability</h3>
                <p>
                  Ground-floor rooms or societies with working service elevators require standard labor. Second or third-floor walk-up barsatis with tight staircases are quoted upfront with zero surprise surcharges on moving day.
                </p>
              </li>
              <li>
                <h3>Packaging Material Grade</h3>
                <p>
                  Standard room moves include protective bubble wrapping for laptops and monitors, corrugated sheets for table edges, and heavy-duty carton boxes. Full packing of every clothing item or book is itemized transparently.
                </p>
              </li>
              <li>
                <h3>Distance &amp; Municipal Borders</h3>
                <p>
                  Local moves within the same sector or phase are priced economically. Shifting across municipal limits (e.g., Chandigarh Sector 15 to Mohali Phase 7 or Kharar) adds standard fuel and highway transit time.
                </p>
              </li>
              <li>
                <h3>Two-Wheeler Bundling Advantage</h3>
                <p>
                  Adding your scooty or motorcycle to your room shift in the same vehicle is 40% cheaper than hiring a separate vehicle transport service later.
                </p>
              </li>
              <li>
                <h3>Transit Cover for Tech Equipment</h3>
                <p>
                  Valuable electronics including high-end gaming laptops, iMacs, DSLR cameras, and musical instruments can be covered under optional all-risk transit insurance for total peace of mind.
                </p>
              </li>
            </ol>

            <aside className="quote-card" aria-labelledby="cost-aside-student">
              <h3 id="cost-aside-student">Get an Instant Student Quote</h3>
              <p>
                Send a quick 30-second video of your room and furniture on WhatsApp. We provide an all-inclusive, binding written quote within 10 minutes.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote for student / PG room shifting in Chandigarh and Mohali.')}
                target="_blank"
                rel="noopener"
              >
                <Icon name="chat" />
                WhatsApp us
              </a>
            </aside>
          </div>

          <div className="table-wrap wide" style={{ marginTop: '36px' }} role="region" aria-labelledby="rate-card-caption-student" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-card-caption-student">
                Chandigarh &amp; Mohali Student, PG &amp; 1 BHK Room Shifting Rates
              </caption>
              <thead>
                <tr>
                  <th scope="col">Shifting Scope &amp; Accommodation Type</th>
                  <th scope="col">Typical Inventory Contents</th>
                  <th scope="col">Local Tricity Moving (₹)</th>
                  <th scope="col">Intercity Moving (e.g. Delhi NCR) (₹)</th>
                  <th scope="col">Moving Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Bachelor PG Room / Single Room (Minimal)</th>
                  <td>Single mattress/cot, study table, 1 chair, cooler, 4–6 cartons</td>
                  <td>₹2,500 – ₹4,200</td>
                  <td>₹6,000 – ₹9,500</td>
                  <td>2–3 hours</td>
                </tr>
                <tr>
                  <th scope="row">Standard 1 RK / Studio Apartment</th>
                  <td>Queen bed, mini-fridge, small wardrobe, microwave, 8–10 boxes</td>
                  <td>₹3,500 – ₹5,800</td>
                  <td>₹8,500 – ₹13,000</td>
                  <td>3–4 hours</td>
                </tr>
                <tr>
                  <th scope="row">Complete 1 BHK Apartment (Fully Furnished)</th>
                  <td>Double bed, sofa set, fridge, washing machine, TV, 12–16 boxes</td>
                  <td>₹4,800 – ₹8,500</td>
                  <td>₹11,000 – ₹16,500</td>
                  <td>4–6 hours</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Shared Flat (3–4 Students / Bachelors)</th>
                  <td>2 beds, 2 study desks, living furniture, appliances, 20–25 boxes</td>
                  <td>₹8,500 – ₹14,500</td>
                  <td>₹16,500 – ₹24,000</td>
                  <td>5–7 hours</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Shared Flat / Student Floor</th>
                  <td>3 bedroom sets, complete kitchen, washing machine, 30+ cartons</td>
                  <td>₹13,500 – ₹22,000</td>
                  <td>₹22,500 – ₹34,000</td>
                  <td>6–8 hours</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Large Flat / Student Duplex / Penthouse</th>
                  <td>4 full bedroom setups, modular kitchen, heavy appliances, 45+ cartons</td>
                  <td>₹18,500 – ₹29,000</td>
                  <td>₹32,000 – ₹48,000</td>
                  <td>1–2 days</td>
                </tr>
                <tr>
                  <th scope="row">Shared Tempo / Part Load (Single Bed or Desk + 3 Bags)</th>
                  <td>Dedicated partitioned space inside moving vehicle</td>
                  <td>₹1,800 – ₹3,200</td>
                  <td>₹3,500 – ₹6,000</td>
                  <td>Flexible slot</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Car and Bike Transportation Table */}
      <section className="section svc-sec pt-0" id="vehicle-transport">
        <div className="wrap">
          <SectionHead
            id="vehicle-transport"
            eyebrow="Two-Wheeler &amp; Vehicle Moving"
            title="Bike, Scooty &amp; Car Transport Charges (Student Rates)"
            lead="Sending your motorcycle home after graduation or bringing your scooty to college in Mohali? We provide door-to-door two-wheeler and vehicle transport in covered carriers with zero road wear."
          />

          <div className="table-wrap wide" role="region" aria-labelledby="vehicle-table-caption-student" tabIndex={0}>
            <table className="data-table">
              <caption id="vehicle-table-caption-student">
                Two-Wheeler and Car Transportation Charges from Chandigarh &amp; Mohali
              </caption>
              <thead>
                <tr>
                  <th scope="col">Vehicle Classification</th>
                  <th scope="col">Protective Packing &amp; Carrier Type</th>
                  <th scope="col">Local Tricity Delivery (₹)</th>
                  <th scope="col">To Delhi / NCR (₹)</th>
                  <th scope="col">To Mumbai / Bengaluru (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Commuter Scooty / Bike (Activa, Jupiter, Splendor, Platina)</th>
                  <td>Bubble-wrapped headlight &amp; speedometer, foam tank wrap, mirror crating</td>
                  <td>₹800 – ₹1,500</td>
                  <td>₹2,200 – ₹3,200</td>
                  <td>₹4,500 – ₹7,000</td>
                </tr>
                <tr>
                  <th scope="row">Royal Enfield Bullet / Classic / Hunter / Meteor (350cc+)</th>
                  <td>EPE foam on fuel tank, engine guard wrapping, wooden mirror crate</td>
                  <td>₹1,200 – ₹2,200</td>
                  <td>₹2,800 – ₹4,200</td>
                  <td>₹5,500 – ₹8,500</td>
                </tr>
                <tr>
                  <th scope="row">Sports &amp; Cruiser Bike (KTM Duke, Yamaha R15, Dominar, Himalayan)</th>
                  <td>Reinforced fairing padding, fork tie-down straps, closed carrier slot</td>
                  <td>₹1,500 – ₹2,500</td>
                  <td>₹3,200 – ₹4,500</td>
                  <td>₹6,000 – ₹9,000</td>
                </tr>
                <tr>
                  <th scope="row">Hatchback Car (Swift, i10, Baleno, Tiago)</th>
                  <td>Closed hydraulic car carrier, wheel chocks, battery terminal isolation</td>
                  <td>₹3,000 – ₹5,000</td>
                  <td>₹5,500 – ₹8,000</td>
                  <td>₹14,000 – ₹20,000</td>
                </tr>
                <tr>
                  <th scope="row">Sedan / Compact SUV (City, Verna, Creta, Brezza)</th>
                  <td>Enclosed multi-car carrier with wheel lashing &amp; marine transit cover</td>
                  <td>₹3,500 – ₹6,000</td>
                  <td>₹6,500 – ₹9,500</td>
                  <td>₹16,500 – ₹24,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="copy copy-wide" style={{ marginTop: '28px' }}>
            <p>
              <strong>Two-Wheeler Packaging Checklist:</strong> Before loading, our crew wraps the handlebar grips, rear-view mirrors, digital instrument cluster, and silencer in protective foam and stretch film. Mirrors are removed and packed in a cushioned box to prevent breakage. The fuel tank must contain minimal petrol (less than 2 litres) in accordance with Indian Motor Vehicles transit safety rules.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Student Relocation Routes */}
      <section className="section svc-sec pt-0" id="popular-routes">
        <div className="wrap">
          <SectionHead
            id="popular-routes"
            eyebrow="Popular Relocation Corridors"
            title="Most Popular Shifting Routes from Chandigarh &amp; Mohali Student Hubs"
            lead="From campus placement transitions to Delhi NCR tech corridors and semester-break hometown returns, here are the most frequently booked routes by students, bachelors, and university scholars."
          />

          <div className="table-wrap wide" role="region" aria-labelledby="routes-table-caption-student" tabIndex={0}>
            <table className="data-table">
              <caption id="routes-table-caption-student">
                Top Student and PG Relocation Routes from Chandigarh &amp; Mohali
              </caption>
              <thead>
                <tr>
                  <th scope="col">Destination Route</th>
                  <th scope="col">Distance &amp; Primary Highway</th>
                  <th scope="col">Transit Timeline</th>
                  <th scope="col">Primary Passenger / Cargo Profile</th>
                  <th scope="col">Typical 1 RK / Room Freight (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Chandigarh / Mohali → Delhi NCR (Gurgaon, Noida, South Delhi)</th>
                  <td>245 – 285 km via NH 44 (GT Road) &amp; Western / Eastern Peripheral</td>
                  <td>Same day (5–7 hours)</td>
                  <td>IT freshers, corporate recruits (Cyber City / Noida Sec 62), UPSC coaching joiners</td>
                  <td>₹6,000 – ₹9,500</td>
                </tr>
                <tr>
                  <th scope="row">Chandigarh / Mohali → Bengaluru / Hyderabad / Pune</th>
                  <td>1,750 – 2,200 km via National Highway Multi-Axle Container Network</td>
                  <td>4–6 days (Doorstep delivery)</td>
                  <td>Engineering &amp; MBA graduates joining southern IT tech parks &amp; MNC headquarters</td>
                  <td>₹9,500 – ₹16,000</td>
                </tr>
                <tr>
                  <th scope="row">Chandigarh / Mohali → Himachal Pradesh (Shimla, Dharamshala, Palampur, Mandi, Solan)</th>
                  <td>110 – 250 km via NH 5 / NH 205 / Kiratpur-Nerchowk Expressway</td>
                  <td>Same day (4–8 hours)</td>
                  <td>Himachal university students returning home during semester breaks with luggage &amp; bikes</td>
                  <td>₹5,500 – ₹10,500</td>
                </tr>
                <tr>
                  <th scope="row">Chandigarh / Mohali → Jammu &amp; Kashmir (Jammu, Samba, Udhampur, Srinagar)</th>
                  <td>365 – 580 km via NH 44 through Pathankot &amp; Lakhanpur border</td>
                  <td>Next day (8–14 hours)</td>
                  <td>Kashmiri and Dogra scholars moving hostel luggage, textbooks, and personal scooters</td>
                  <td>₹8,000 – ₹14,000</td>
                </tr>
                <tr>
                  <th scope="row">Chandigarh / Mohali → Dehradun / Roorkee / Haridwar</th>
                  <td>170 – 210 km via NH 7 through Paonta Sahib &amp; Herbertpur</td>
                  <td>Same day (4–6 hours)</td>
                  <td>Inter-college academic transfers, medical students, and UPES / IIT Roorkee scholars</td>
                  <td>₹5,800 – ₹9,500</td>
                </tr>
                <tr>
                  <th scope="row">Intra-Tricity Corridors (PU Sec 14 ⇄ Mohali Phase 7 / IT City / Kharar)</th>
                  <td>8 – 24 km via Madhya Marg, Himalaya Marg &amp; Airport Ring Road</td>
                  <td>2–4 hours total</td>
                  <td>Upgrading from single hostel/PG rooms to shared 2/3 BHK flats with college batchmates</td>
                  <td>₹2,500 – ₹4,200</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="copy copy-wide" style={{ marginTop: '28px' }}>
            <p>
              <strong>Consolidated Part-Load Service for Long-Distance Routes:</strong> For solo students moving across India to Bengaluru, Pune, Hyderabad, or Mumbai, booking an entire 14-foot truck for 5 cartons and a study chair is economically unviable. Apple Logistics operates weekly consolidated shared-vehicle dispatches. Your personal cartons are barcoded, palletized, and secured inside partitioned container bays alongside other vetted household goods. You pay solely for the cubic volume of your belongings, slashing intercity relocation expenses by up to 60% while maintaining full GPS transit tracking.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Real Shifting Photos Showcase */}
      <section className="section svc-sec pt-0" id="photos" aria-labelledby="photos-title-student">
        <div className="wrap">
          <SectionHead
            id="photos-title-student"
            eyebrow="On-Ground Proof"
            title="Real Shifting &amp; Packing Photos from Our Tricity Operations"
            lead="Take a look at how our experienced crew packs, wraps, and transports student room items, sensitive electronics, and two-wheelers across Chandigarh and Mohali."
            center
          />

          <div className="work-grid" style={{ marginTop: '36px' }}>
            {WORK_PHOTOS.map((p) => (
              <figure key={p.src} className="work rv">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={500}
                  height={500}
                  sizes="(min-width: 900px) 31vw, (min-width: 600px) 46vw, 92vw"
                />
                <figcaption>
                  <Icon name="check" />
                  {p.title}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="wrap photo-credit" style={{ marginTop: '20px', textAlign: 'center' }}>
            Real operational photos of Apple Logistics packing furniture, appliances, and motorcycles for clients in Chandigarh and Mohali.
          </p>
        </div>
      </section>

      {/* 7. Student Packing Checklist & Tech Equipment Safety */}
      <section className="section svc-sec pt-0" id="student-packing-tips">
        <div className="wrap">
          <SectionHead
            id="student-packing-tips"
            eyebrow="Smart Moving Hacks"
            title="Student Packing Hacks: Protecting Tech Gear &amp; Study Materials"
            lead="Practical, money-saving packing tips designed to help students and bachelors pack faster, prevent damage, and settle in quickly."
          />

          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Laptops, Monitors &amp; Gaming PCs</h3>
                <p>
                  Never pack laptops in generic clothing cartons. We provide anti-static bubble wrap and custom-sized cartons with foam corner inserts for monitors, desktop towers, and external hard drives. Always transport essential laptops, chargers, and academic degree certificates in your personal backpack.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>Heavy Books in Small Boxes (Not Giant Cartons)</h3>
                <p>
                  A classic student mistake is loading 40 heavy textbooks into a single giant carton, causing the bottom to tear or making it impossible to carry up three flights of stairs. We pack books in smaller 3-ply cartons (maximum 15–18 kg each) for easy handling and damage-free transport.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>Mattress &amp; Bedding Moisture Protection</h3>
                <p>
                  PG mattresses easily pick up staircase grime and vehicle dust if exposed. We seal your mattress and comforters inside heavy-duty 25-micron polythene stretch film covers, ensuring your bedding remains completely clean and ready to sleep on the first night in your new room.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>Day-1 Essentials Survival Box</h3>
                <p>
                  Keep one dedicated tote bag or carton labeled &ldquo;Open First&rdquo; containing your phone chargers, Wi-Fi router, extension cord, toiletries, towel, a pair of fresh clothes, water bottle, and bedsheet. This prevents frantic box-hunting late on moving night.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Verified Student & Bachelor Testimonials */}
      <section className="section svc-sec pt-0" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Student Reviews"
            title="What Students &amp; Bachelors Say About Apple Logistics"
            lead="Genuine reviews from university scholars, IT professionals, and coaching students across Chandigarh and Mohali."
          />

          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Amanpreet Singh — Panjab University (Sector 14 Hostel to Sector 15 PG)</h3>
                <p>
                  “I was moving out of PU Hostel No. 4 into a private PG in Sector 15. The Apple Logistics team was super polite and punctual. They arrived with a Tata Ace, helped me carry my heavy study desk and books down the stairs, and their quote was completely transparent without any hidden charges. Best packers and movers for students in Chandigarh!”
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Rohan Vashisht — Software Engineer (Mohali Phase 7 to Sector 70)</h3>
                <p>
                  “Moved my 1 BHK flat contents including my Royal Enfield Bullet from Phase 7 to Sector 70. They bubble-wrapped my bike’s tank and mirrors with extreme care, packed my dual-monitor work desk safely, and completed the entire shift in under 3 hours on a Saturday afternoon. Highly recommended for working bachelors.”
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Divya Chauhan — Chandigarh University (Gharuan to Kharar Flat)</h3>
                <p>
                  “My flatmate and I shared a single moving tempo from Apple Logistics to shift our rooms from Gharuan to a 2 BHK apartment in Kharar. Sharing the vehicle saved us nearly 50% on moving expenses! All our luggage was tagged properly and not a single item was damaged. Truly student-friendly movers.”
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="section svc-sec pt-0" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Got Questions?"
            title="Frequently Asked Questions: Student &amp; PG Room Shifting"
            lead="Clear, honest answers to common questions about PG shifting costs, gate passes, bike transport, and tempo sharing in Chandigarh and Mohali."
            center
          />

          <div className="factors" style={{ marginTop: '28px' }}>
            <ol className="factor-list" style={{ width: '100%' }}>
              {FAQS.map((f, i) => (
                <li key={i}>
                  <h3>{f.q}</h3>
                  {f.a.map((ans, j) => (
                    <p key={j}>{ans}</p>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 10. Localities Covered */}
      <section className="section svc-sec pt-0" id="localities">
        <div className="wrap">
          <SectionHead
            id="localities"
            eyebrow="Coverage Network"
            title="Student &amp; Bachelor Hubs Covered in Chandigarh &amp; Mohali"
            lead="Our specialized Tata Ace and mini-tempo moving fleet operates daily across every major university campus, coaching belt, and PG sector in the Tricity."
          />
          <ul className="loc-chips">
            <li>Chandigarh Sector 15</li>
            <li>Chandigarh Sector 20</li>
            <li>Chandigarh Sector 22</li>
            <li>Chandigarh Sector 34 (Coaching Hub)</li>
            <li>Chandigarh Sector 35</li>
            <li>Chandigarh Sector 36</li>
            <li>Chandigarh Sector 37</li>
            <li>Panjab University Campus (Sector 14 &amp; 25)</li>
            <li>Mohali Phase 1</li>
            <li>Mohali Phase 2</li>
            <li>Mohali Phase 3B2</li>
            <li>Mohali Phase 5</li>
            <li>Mohali Phase 7 (PG Capital)</li>
            <li>Mohali Sector 70</li>
            <li>Mohali Sector 71</li>
            <li>Mohali Sector 68 &amp; 69</li>
            <li>Mohali IT City (Sector 82)</li>
            <li>Kharar &amp; Sunny Enclave</li>
            <li>Chandigarh University (Gharuan)</li>
            <li>CGC Landran</li>
          </ul>
        </div>
      </section>

      {/* Nearby Location Hubs */}
      <section className="section svc-sec pt-0" id="nearby-branches">
        <div className="wrap">
          <SectionHead
            id="nearby-branches"
            eyebrow="Tricity Network"
            title="Nearby Relocation Hubs We Serve"
            lead="Planning a move in an adjacent sector, suburban satellite town, or corporate zone? Explore our dedicated branch hubs across the Chandigarh Tricity cluster:"
          />
          <div className="why-grid values" style={{ marginTop: '28px' }}>
            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/mohali">Packers and Movers Mohali</AppLink>
                </h3>
                <p>
                  Comprehensive residential and corporate relocation across Mohali Phases 1–11, Sectors 67–82, and Mohali IT City.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/kharar-chandigarh">Packers and Movers Kharar</AppLink>
                </h3>
                <p>
                  Low-budget student flat and 1/2 BHK shifting in Sunny Enclave, Gillco Valley, and Chandigarh University (Gharuan) belt.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/panchkula">Packers and Movers Panchkula</AppLink>
                </h3>
                <p>
                  Premium household moving and secure packing services across Panchkula Sectors 2, 4, 20, 21, and Mansa Devi Complex.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/zirakpur">Packers and Movers Zirakpur</AppLink>
                </h3>
                <p>
                  High-rise apartment moving specialists covering VIP Road, PR7 Airport Ring Road, and Dhakoli residential societies.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/new-chandigarh">Packers and Movers New Chandigarh</AppLink>
                </h3>
                <p>
                  Specialized moving services for luxury eco-villas and high-rises in Omaxe New Chandigarh, DLF Hyde Park, and Eco City.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <UpdatedNote date="2026-11-09" label="November 9, 2026" />
      <CtaBand
        title="Planning a student, PG or 1 BHK room shift? Get your student-budget quote today."
        quoteHref="#quote"
      />
    </>
  );
}
