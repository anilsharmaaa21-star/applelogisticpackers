import type { Metadata } from 'next';
import heroImg from '@/assets/images/happy-family-house-shifting.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/packers-and-movers-chandigarh-to-karnal';
const TITLE = 'Packers and Movers Chandigarh to Karnal | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Karnal. Same-day delivery, insured transit, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Chandigarh to Karnal', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'What are the packers and movers charges from Chandigarh to Karnal?',
    a: [
      'Relocation charges from Chandigarh to Karnal typically range between ₹8,000 and ₹12,000 for a 1 BHK, ₹12,000 and ₹17,500 for a 2 BHK, and ₹17,000 and ₹24,500 for a 3 BHK home. Costs include 5-layer protective packing, master carpentry for dismantling hydraulic beds, closed container truck freight, highway toll clearances on NH 152 and NH 44, and all-risk transit insurance.',
    ],
  },
  {
    q: 'Can you deliver household goods from Chandigarh to Karnal on the same day?',
    a: [
      'Yes. The highway distance between Chandigarh and Karnal is only 128 km. When our crew begins packing in Chandigarh Tricity at 7:30 AM to 8:30 AM, the truck is loaded and dispatched before 10:30 AM, arriving in Karnal by 1:30 PM for complete afternoon unloading, room placement, and bed reassembly.',
    ],
  },
  {
    q: 'What highway route is taken and what is the exact distance?',
    a: [
      'The primary commercial route spans approximately 125 to 135 km departing Chandigarh via Zirakpur and Dera Bassi along NH 152 to the Ambala Cantt bypass, connecting directly into the 6-lane NH 44 (Grand Trunk Road) through Shahbad Markanda, Kurukshetra bypass, Nilokheri, and Taraori into Karnal. Loaded container trucks comfortably cover this smooth highway stretch in 3 to 4 hours.',
    ],
  },
  {
    q: 'How do you handle delivery in congested areas of Old Karnal like Karan Gate or Chaura Bazar?',
    a: [
      'Historic areas in Old Karnal (such as Karan Gate, Chaura Bazar, Dayal Pura, Sarafa Bazar) have narrow lanes, overhead cables, and daytime commercial vehicle restrictions (9:00 AM to 8:00 PM). We stage our primary container truck at outer arterial points (near ITI Chowk or Sector 12 HUDA) and transship goods using compact pickup tempos (Tata Ace / Mahindra Bolero) with experienced porter crews.',
    ],
  },
  {
    q: 'Do you provide relocation services to NDRI, CSSRI, and government research campuses in Karnal?',
    a: [
      'Yes. We regularly handle faculty, scientist, and medical staff relocations to the National Dairy Research Institute (NDRI, 1,300-acre campus), CSSRI, IIWBR, and Kalpana Chawla Government Medical College. Our drivers carry government-verified identity documents and vehicle commercial fitness papers to clear campus security gate checkpoints seamlessly during official working hours.',
    ],
  },
  {
    q: 'Do you transport cars and two-wheelers between Chandigarh and Karnal?',
    a: [
      'Yes. We provide specialized vehicle transportation between Chandigarh and Karnal. Two-wheelers receive multi-layer bubble wrap, foam handlebar padding, mirror crating, and transport in dedicated closed carriers (₹1,800 to ₹3,200). Personal cars are moved on enclosed hydraulic carriers fitted with wheel chocks and marine insurance (₹4,500 to ₹7,500).',
    ],
  },
  {
    q: 'How do you manage heavy traffic near Karnal rice mills and grain markets?',
    a: [
      'Karnal is India’s major Basmati rice export milling hub, with heavy seasonal tractor-trolley movement along Meerut Road and Kunjpura Road. Our experienced highway drivers utilize outer GT Road bypass routes (via Nirmal Kutiya, Baldi bypass, and Sector 12 flyover) to avoid congested market choke points and ensure punctual delivery.',
    ],
  },
  {
    q: 'How far in advance should I book my move from Chandigarh to Karnal?',
    a: [
      'We recommend booking your Chandigarh to Karnal relocation 3 to 5 days in advance. For month-end dates, long weekends, or festival periods, reserving 1 week early guarantees your preferred closed container vehicle, dedicated crew timing, and same-day delivery slots without rush premiums.',
    ],
  },
];

export default function ChandigarhToKarnalPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Karnal move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Karnal',
              serviceType: 'Intercity Relocation',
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
                  name: 'Karnal',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Karnal',
                    addressRegion: 'Haryana',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Karnal Moving Services',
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

      {/* 2. Hero + Intro Section */}
      <QuoteHero
        crumbs={CRUMBS}
        kicker="Direct 6-Lane GT Road Corridor · ~128 km via NH 152 & NH 44 Expressway"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Karnal</span>
          </>
        }
        lead="Looking for reliable, verified packers and movers Chandigarh to Karnal? Apple Logistics provides guaranteed same-day house shifting, institutional & corporate relocation, and safe car & bike transport backed by 35+ years of moving excellence. With a 4.9 Google rating across 135+ verified customer reviews, transparent written quotations, and zero hidden charges, we ensure your household goods arrive in flawless condition. Chandigarh se Karnal ka safar fast GT Road par hota hai, lekin Basmati rice mill traffic, NDRI campus protocols aur Old Karnal ki tang galiyon ke karan planning behad zaroori hai."
        highlights={[
          'Guaranteed same-day doorstep delivery across Karnal, Model Town & HUDA Sectors',
          'Specialized institutional moving for NDRI, CSSRI & medical college scientists',
          'Compact transshipment tempos for narrow lanes in Old Karnal & Karan Gate',
          'All-risk transit insurance, sealed weatherproof trucks & binding written quotes',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Karnal move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Karnal."
        defaultFrom="Chandigarh"
        defaultTo="Karnal"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Haryana Highway Standards</p>
          <div className="trust-track">
            <span className="trust-item">
              <Icon name="shield" />
              GST Registered
            </span>
            <span className="trust-item">
              <Icon name="check" />
              Transit Insurance
            </span>
            <span className="trust-item">
              <Icon name="truck" />
              Closed Carriers
            </span>
            <span className="trust-item">
              <Icon name="phone" />
              24×7 GPS Tracking
            </span>
            <span className="trust-item">
              <Icon name="home" />
              Same-Day Delivery
            </span>
          </div>
        </div>
      </section>

      {/* 3. Quick Facts Box (Featured Snippet) */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Highway Parameters"
            title="Chandigarh to Karnal Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, toll plazas, and operational transit parameters for shifting between Chandigarh Tricity and the smart city of Karnal."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Karnal Moving Quick Facts Table
              </caption>
              <thead>
                <tr>
                  <th scope="col">Parameter</th>
                  <th scope="col">Operational Details</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Highway Corridors</th>
                  <td>
                    Chandigarh (Manimajra / Panchkula / Sector 39) → Zirakpur / Dera Bassi (NH 152) → Ambala Cantt bypass → Shahbad Markanda → Pipli → Nilokheri → Taraori → Karnal (Nirmal Kutiya / ITI Chowk / Sector 12 / Model Town) via NH 152 &amp; NH 44 (Grand Trunk Road)
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~125–135 km (~128 km from Manimajra head office to Karnal Sector 12 / Sector 13 / Model Town)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    2 to 2.5 hours by private car; 3 to 4 hours for loaded commercial goods container trucks accounting for highway speed limits, toll plazas, and city entry clearance
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transit Delivery Timeline</th>
                  <td>
                    <strong>Same-Day Delivery Guaranteed:</strong> Morning loading in Chandigarh Tricity (completed by 9:00 AM) arrives in Karnal between 1:00 PM and 2:00 PM for complete same-day unloading, room placement, and bed reassembly
                  </td>
                </tr>
                <tr>
                  <th scope="row">Toll Plazas on Route</th>
                  <td>Dappar Toll Plaza (NH 152) and Bastara Toll Plaza / Ghaggar stretch — all toll taxes are bundled into our clear written quote</td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>1/2/3/4 BHK house shifting, NDRI &amp; agricultural faculty relocation, corporate office relocation, commercial shop shifting, car carrier, bike transport, and warehouse storage</td>
                </tr>
                <tr>
                  <th scope="row">Transit Insurance</th>
                  <td>Comprehensive all-risk transit insurance policy available on all household furnishings, academic equipment, commercial stock, and personal vehicles</td>
                </tr>
                <tr>
                  <th scope="row">Quotation &amp; Survey</th>
                  <td>100% Free pre-move physical survey across Tricity or instant video inventory survey via WhatsApp + binding written estimate</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Services Section: H2 */}
      <section className="section svc-sec pt-0" id="services">
        <div className="wrap">
          <SectionHead
            id="services"
            eyebrow="Specialized Moving Capabilities"
            title="Our Chandigarh to Karnal Moving Services"
            lead="Every relocation is custom-planned for smooth highway protection, city access regulations, and punctual doorstep setup."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting Chandigarh to Karnal</AppLink>
                </h3>
                <p>
                  Comprehensive residential moving for 1 BHK, 2 BHK, 3 BHK, and luxury duplex kothis, featuring skilled master
                  carpentry for dismantling hydraulic beds, multi-layer shockproof packing for chinaware, and same-day unloading.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office, Institutional &amp; Commercial Shifting</AppLink>
                </h3>
                <p>
                  Specialized institutional relocations for National Dairy Research Institute (NDRI) faculty, CSSRI scientists, bank
                  branches, and commercial corporate offices in Sector 12 and Model Town with zero business downtime.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Chandigarh to Karnal</AppLink>
                </h3>
                <p>
                  Avoid driving through heavy GT Road highway truck traffic and toll plazas by moving your hatchback, sedan, or SUV inside
                  covered hydraulic carriers equipped with heavy-duty wheel chocks and marine transit insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>
                  <AppLink href="/bike-transportation">Bike Transport Chandigarh to Karnal</AppLink>
                </h3>
                <p>
                  Safe two-wheeler transport for Royal Enfields, commuter scooters, and sports motorcycles using virgin 80 GSM bubble
                  wrap, 15mm EPE foam sheets, mirror padding, and custom wooden crating to prevent transit scratches.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>
                  <AppLink href="/warehouse-storage">Warehouse and Storage Facilities</AppLink>
                </h3>
                <p>
                  Sanitized, 24/7 CCTV-monitored short-term and extended warehouse storage in the Tricity and Haryana network while your
                  Karnal property construction, campus quarter allotment, or possession is being finalized.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Planning household moving along with your car or motorcycle to Karnal? Consolidate both under one transparent written quote.</p>
              <a className="btn btn-n" href="#quote">
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Route-Specific Informative Section: H2 */}
      <section className="section svc-sec pt-0" id="route-knowhow">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="route-knowhow"
            eyebrow="Ground Realities &amp; City Rules"
            title="Moving From Chandigarh to Karnal: Ground Realities &amp; Local Logistics"
          />
          <p>
            <strong>Chandigarh se Karnal ka safar fast GT Road par hota hai, lekin Basmati rice mill traffic, NDRI campus protocols aur Old Karnal ki tang galiyon ke karan planning behad zaroori hai.</strong>{' '}
            Relocating household, institutional, and commercial consignments across 128 kilometers between the Chandigarh Tricity and the
            famed &ldquo;Rice Bowl of India&rdquo; involves distinct local operational parameters:
          </p>
          <ul>
            <li>
              <strong>Highway Corridor Infrastructure &amp; Expressway Tolls:</strong> Exiting Chandigarh (Manimajra / Panchkula /
              Sector 39), our container trucks follow the modern 4/6-lane NH 152 via Zirakpur, Dera Bassi, and Lalru, bypassing Ambala
              Cantt before merging onto the premier 6-lane National Highway 44 (the historic Grand Trunk Road). The highway passes smoothly
              through Shahbad Markanda, the Kurukshetra bypass, Nilokheri, and Taraori directly into Karnal city. The route crosses the
              Dappar Toll Plaza on NH 152 and Bastara Toll Plaza on NH 44. All highway toll charges are fully bundled into our transparent
              written quote.
            </li>
            <li>
              <strong>Rice Bowl of India &amp; Milling Traffic Choke Points:</strong> Karnal is globally renowned as India’s primary
              hub for Basmati rice processing and export, with over 200 large-scale rice mills lining Meerut Road, Kunjpura Road, and Kaithal
              Road. During paddy harvest (October to December) and wheat procurement (April to May), thousands of heavily loaded
              tractor-trolleys crowd the approaches to the New Grain Market (Nayi Anaj Mandi), creating severe traffic gridlocks at Meerut
              Chowk, Committee Chowk, and ITI Chowk. Our drivers utilize outer GT Road bypass links (via Nirmal Kutiya, Baldi bypass, and
              Sector 12 flyover) to avoid congested market choke points and ensure punctual delivery.
            </li>
            <li>
              <strong>Premier National Research Campuses (NDRI &amp; CSSRI):</strong> Karnal houses prominent central government research
              institutions: the National Dairy Research Institute (NDRI, occupying a sprawling 1,300-acre residential campus), the Central
              Soil Salinity Research Institute (CSSRI), the Indian Institute of Wheat and Barley Research (IIWBR), and Kalpana Chawla
              Government Medical College (KCGMC). For scientists and professors moving into campus residences, our crew complies with
              strict security gate protocols, driver identity verification, and delivery during designated daytime hours (8:00 AM to
              6:00 PM).
            </li>
            <li>
              <strong>Commercial Vehicle Restrictions in Historic Old Karnal:</strong> Dense market zones in Old Karnal (Karan Gate,
              Chaura Bazar, Sadar Bazar, Dayal Pura, Sarafa Bazar, and the old Mughal Canal lanes) feature narrow, century-old streets
              with low-hanging overhead cables where full-sized 17ft or 19ft container trucks cannot maneuver. Commercial truck entry is
              restricted between 9:00 AM and 8:00 PM. For these addresses, we stage our container truck at outer clearance hubs (near ITI
              Chowk or Sector 12 HUDA) and execute final delivery using compact local pickup tempos (Tata Ace / Mahindra Bolero) with
              experienced porter crews.
            </li>
            <li>
              <strong>Modern HUDA Sectors &amp; Integrated Townships:</strong> Modern residential sectors—including Sector 6, Sector 7,
              Sector 8, Sector 9, Sector 12, Sector 13, Sector 14, Sector 32, Model Town, and sprawling integrated townships along NH 44 and
              Meerut Road (such as CHD City, Alpha International City, and Ras Resorts enclave)—feature broad 30 to 60-foot wide asphalt
              roads with direct container truck access right to your driveway. Gated societies enforce visitor gate pass protocols and
              observe quiet afternoon hours (1:30 PM to 3:30 PM). Our move coordinator handles all society permissions in advance for an
              effortless experience.
            </li>
            <li>
              <strong>Railway Road Overbridges &amp; Flyover Navigation:</strong> The Northern Railway mainline connecting Delhi and
              Amritsar bisects Karnal. Navigating via the elevated railway overbridges (ROBs) on Meerut Road and Kunjpura Road rather than
              ground-level crossings prevents frustrating 30–45 minute train passage delays.
            </li>
            <li>
              <strong>High-Speed Highway Cargo Stability in Closed Carriers:</strong> The smooth 6-lane surface of NH 44 encourages steady
              cruising speeds, but sudden highway braking by heavy agricultural tractor-trolleys and interstate freight carriers is common.
              To eliminate interior cargo tumbling or scuffing, every piece of furniture, appliance, and carton stack inside our container
              trucks is locked securely with industrial ratchet tie-down straps anchored to wall-mounted logistic e-tracks.
            </li>
            <li>
              <strong>Winter Fog &amp; Smog Precautions Along the GT Road:</strong> The agricultural plains of Karnal experience dense
              morning fog and seasonal smog (dhundh) in mid-winter (late December to January). We equip our vehicles with high-intensity
              yellow fog lamps and schedule daytime-only highway transit to guarantee complete safety and punctual arrival.
            </li>
          </ul>
        </div>
      </section>

      {/* 6. Process Section: H2 */}
      <section className="section svc-sec pt-0" id="process">
        <div className="wrap">
          <SectionHead
            id="process"
            eyebrow="Streamlined Moving Protocol"
            title="How Your Chandigarh to Karnal Move Works"
            lead="Our disciplined 4-step moving process ensures seamless coordination, complete cargo safety, and guaranteed same-day delivery."
            center
          />
          <div className="feature-grid">
            <article className="why">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>1. Ask for a Quote</h3>
                <p>
                  Submit your move details online, share a video walkthrough on WhatsApp, or book a free physical survey at your home or
                  office anywhere across Chandigarh, Mohali, or Panchkula.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="clock" />
              </i>
              <div>
                <h3>2. Plan Your Move</h3>
                <p>
                  Our logistics manager reviews destination accessibility in Karnal (Old Karnal transshipment vs. Sector 13 / CHD City),
                  reserves a dedicated closed container truck, and confirms your dispatch time.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="truck" />
              </i>
              <div>
                <h3>3. Safe &amp; Secure Moving</h3>
                <p>
                  Our experienced crew dismantles modular furniture, packs with 5-layer shockproof materials, locks cargo with ratchet
                  straps, and transits via NH 44 under 24/7 GPS tracking and all-risk insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>4. Unpack &amp; Settle In</h3>
                <p>
                  We arrive in Karnal on the same afternoon, safely unload and place goods into designated rooms, reassemble your double
                  beds and wardrobes, position major appliances, and haul away packing debris.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Charges Section: H2 */}
      <section className="section svc-sec pt-0" id="charges">
        <div className="wrap">
          <SectionHead
            id="charges"
            eyebrow="Honest &amp; Itemized Estimates"
            title="Chandigarh to Karnal Packers and Movers Charges"
            lead="Our moving rates are calculated scientifically based on household volume, container capacity, packing materials, and destination approach."
          />
          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Volume of Goods (BHK Size &amp; Tonnage)</h3>
                <p>
                  A 1 BHK flat typically requires a compact 14ft container truck, whereas a spacious 3 or 4 BHK family kothi requires a
                  17ft or 19ft high-cube closed container and an expanded team of trained carpenters and loaders.
                </p>
              </li>
              <li>
                <h3>Karnal Delivery Location &amp; Transshipment</h3>
                <p>
                  Direct highway access in Sector 13 HUDA, Sector 7, or CHD City incurs standard pricing. Deliveries inside Old Karnal
                  or narrow bazaar streets requiring small tempo transshipment or porter carries are itemized transparently.
                </p>
              </li>
              <li>
                <h3>Packaging Material Grade</h3>
                <p>
                  Smooth GT Road travel requires certified 5-ply cartons, virgin 80 GSM bubble wrap, and EPE foam sheets. Custom wooden
                  crating for large LED TVs, delicate temple mandirs, and glass dining tables is clearly itemized.
                </p>
              </li>
              <li>
                <h3>Floor Level &amp; Elevator Status</h3>
                <p>
                  Ground floors or buildings with large service elevators have standard labor charges. Multi-story walk-ups with narrow
                  staircases requiring manual carries are assessed upfront with zero surprise fees on moving day.
                </p>
              </li>
              <li>
                <h3>Moving Date &amp; Seasonal Demand</h3>
                <p>
                  Scheduling your move during month-ends, festival holidays (Diwali, Dussehra), or peak harvest periods experiences high
                  fleet demand. Booking 3 to 5 days in advance locks in competitive standard pricing.
                </p>
              </li>
              <li>
                <h3>Comprehensive Transit Insurance</h3>
                <p>
                  All-risk transit insurance protecting your valuable assets against highway collisions, fire, theft, or unforeseen road
                  accidents is quoted transparently at nominal standard declared-value rates.
                </p>
              </li>
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside-karnal">
              <h3 id="cost-aside-karnal">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or share an inventory video on WhatsApp. We provide an all-inclusive binding written quotation
                with zero hidden fees.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Karnal.')}
                target="_blank"
                rel="noopener"
              >
                <Icon name="chat" />
                WhatsApp us
              </a>
            </aside>
          </div>

          <div className="table-wrap wide" style={{ marginTop: '36px' }} role="region" aria-labelledby="rate-card-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-card-caption">
                Chandigarh to Karnal Relocation Rate Card (Actual Price Ranges)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Apartment / Move Scope</th>
                  <th scope="col">Crew &amp; Fleet Allocation</th>
                  <th scope="col">Estimated Price Range</th>
                  <th scope="col">Estimated Delivery Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 BHK Flat / Studio / Small Apartment</th>
                  <td>2–3 loaders, 14ft closed container / Tata Ace</td>
                  <td>₹8,000 – ₹12,000</td>
                  <td>Same-day delivery (4–6 hours)</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment / Faculty Quarter</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹12,000 – ₹17,500</td>
                  <td>Same-day delivery (5–7 hours)</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home / Kothi</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹17,000 – ₹24,500</td>
                  <td>Same-day delivery (6–8 hours)</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Villa / Independent Bungalow</th>
                  <td>6–8 movers, 2 carpenters, two 17ft trucks</td>
                  <td>₹23,000 – ₹34,000</td>
                  <td>Dedicated 1-day planned relocation</td>
                </tr>
                <tr>
                  <th scope="row">Car Transport (Enclosed Carrier)</th>
                  <td>Hydraulic covered multi-car carrier with wheel chocks</td>
                  <td>₹4,500 – ₹7,500</td>
                  <td>Same-day or next-day delivery</td>
                </tr>
                <tr>
                  <th scope="row">Bike Shifting (Crated Two-Wheeler)</th>
                  <td>Bubble wrap, foam sheets, reinforced wooden crate</td>
                  <td>₹1,800 – ₹3,200</td>
                  <td>Same-day delivery</td>
                </tr>
                <tr>
                  <th scope="row">Shared / Part Load (Consolidated)</th>
                  <td>Partitioned closed container with barcode inventory</td>
                  <td>₹3,500 – ₹6,500</td>
                  <td>1–2 days consolidation schedule</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. Packing Materials: H2 */}
      <section className="section svc-sec pt-0" id="packing-materials">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="packing-materials"
            eyebrow="Certified Packaging Standards"
            title="Packing Materials We Use for Chandigarh to Karnal Moves"
          />
          <p>
            Highway travel on high-speed GT Road corridors requires specialized packaging protection for personal household goods. We
            protect your belongings with industrial-grade packaging materials:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              audio systems, bone china dinner sets, glass display units, and mirrors to absorb highway transit shocks.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Fitted directly between polished wooden wardrobe panels, dining
              tables, and lacquered headboards to eliminate transit friction abrasions.
            </li>
            <li>
              <strong>Heavy-Gauge Waterproof Stretch Film:</strong> Upholstered sofas, memory-foam mattresses, and armchairs are encased
              in 3 layers of puncture-resistant film to seal out summer dust, rain, and highway exhaust soot.
            </li>
            <li>
              <strong>High-Burst 5-Ply &amp; 7-Ply Corrugated Cartons:</strong> Certified virgin kraft cardboard boxes in multiple sizes
              for safe containment of books, academic reference materials, kitchen cookware, clothing, and glassware.
            </li>
            <li>
              <strong>Custom Reinforced Wooden Crates:</strong> Built on-demand for sacred marble mandirs, glass tabletops, chandeliers,
              and sensitive electronic equipment, fitted with interior foam shock-dampeners.
            </li>
            <li>
              <strong>Heavy-Duty Corner &amp; Edge Protectors:</strong> L-shaped thick cardboard edge guards strapped to all wooden dressers
              and table corners to prevent chipping during loading, transit, and unloading.
            </li>
          </ul>
        </div>
      </section>

      {/* 9. Why Choose Us: H2 */}
      <section className="section svc-sec pt-0" id="why-choose-us">
        <div className="wrap">
          <SectionHead
            id="why-choose-us"
            eyebrow="The Apple Logistics Edge"
            title="Why Choose Apple Logistics for Chandigarh to Karnal Relocation"
            lead="We combine three decades of Haryana logistics expertise with certified container fleets to deliver complete peace of mind."
            center
          />
          <div className="feature-grid">
            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>GST Registered &amp; Compliant</h3>
                <p>
                  Official 15-digit GSTIN (04AZYPV2041B1ZC) with formal tax invoices fully eligible for university, corporate, government,
                  and defence relocation reimbursement claims.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>All-Risk Transit Insurance</h3>
                <p>
                  Legitimate transit insurance policies safeguarding your household furnishings, academic equipment, and vehicles against
                  accidental highway hazards with zero hassle.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Trained In-House Moving Crew</h3>
                <p>
                  Permanent company-payroll packers, highway drivers, and skilled master carpenters who safely dismantle modular beds,
                  pack delicate items, and position furniture.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="truck" />
              </i>
              <div>
                <h3>Weatherproof Closed Carriers</h3>
                <p>
                  Dedicated all-weather metal container trucks fitted with internal logistic e-tracks and ratcheting cargo belts to
                  eliminate shifting during transit.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="phone" />
              </i>
              <div>
                <h3>24×7 GPS Support &amp; Updates</h3>
                <p>
                  Live satellite tracking and dedicated move coordination via phone and WhatsApp throughout your Chandigarh to Karnal
                  journey.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>100% Transparent Pricing</h3>
                <p>
                  Binding written agreements detailing labor, vehicle freight, packaging, and tolls with absolute zero hidden fees or
                  surprise last-minute charges.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 10. Moving Checklist: H2 */}
      <section className="section svc-sec pt-0" id="moving-checklist">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="moving-checklist"
            eyebrow="Practical Preparation"
            title="Moving Checklist: Chandigarh to Karnal"
          />
          <p>
            Relocating between Chandigarh and Karnal requires systematic preparation for a completely stress-free transition:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 3 to 5 Days in Advance:</strong> Securing your move early guarantees closed container truck allocation,
              experienced crew scheduling, and preferred early-morning loading slots for guaranteed same-day delivery.
            </li>
            <li>
              <strong>Verify Karnal Delivery Address Accessibility:</strong> Check whether your home is located in Old Karnal
              (requiring small tempo transshipment) or in modern sectors like Sector 13 HUDA or CHD City (with direct truck access).
            </li>
            <li>
              <strong>Obtain Campus or Society Gate Passes:</strong> If shifting to an apartment in Sector 12/13 or faculty quarters in NDRI
              or CSSRI, inform security in advance to clear gate entry passes and reserve the service lift.
            </li>
            <li>
              <strong>Bypass Grain Mandi Rush Hours:</strong> Avoid scheduling truck entry during evening peak tractor-trolley hours near
              Meerut Road and New Anaj Mandi during harvest seasons.
            </li>
            <li>
              <strong>Label Cartons Room-Wise with Fragile Tags:</strong> Mark all boxes with their destination room (Master Bed, Kitchen,
              Living Room) and boldly tag delicate glassware and electronics so loaders place them safely on top.
            </li>
            <li>
              <strong>Carry Personal Valuables &amp; Documents With You:</strong> Keep gold jewelry, cash, property deeds, laptops, and
              daily medications in your personal travel vehicle rather than inside the moving container truck.
            </li>
            <li>
              <strong>Prepare Appliances for Highway Transit:</strong> Defrost your refrigerator 24 hours prior to prevent internal water
              leakage, drain washing machine hoses, and secure washing machine transit drum bolts.
            </li>
            <li>
              <strong>Conduct a Final Premise Inspection Before Departure:</strong> Walk through every room, wardrobe, and balcony in your
              Chandigarh residence with our supervisor before the truck doors are locked and sealed.
            </li>
          </ol>
        </div>
      </section>

      {/* 11. Related Pages (Internal Links) */}
      <section className="section svc-sec pt-0" id="related-pages">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="related-pages"
            eyebrow="Regional Moving Network"
            title="Related Locations and Moving Guides"
          />
          <p>
            Apple Logistics operates an expansive logistics network across Haryana, Punjab, Chandigarh Tricity, and Himachal Pradesh.
            Explore our regional moving resources and location guides:
          </p>
          <ul>
            <li>
              <AppLink href="/ambala">Packers and Movers in Ambala</AppLink> — Local moving, army cantonment transfers, and GT Road
              highway logistics connecting Haryana and Punjab.
            </li>
            <li>
              <AppLink href="/panchkula">Packers and Movers in Panchkula</AppLink> — Residential kothi shifting and MDC apartment moving
              connecting Haryana with the Tricity.
            </li>
            <li>
              <AppLink href="/patiala">Packers and Movers in Patiala</AppLink> — Residential house shifting, cantonment relocation, and
              intercity vehicle transport across southern Punjab.
            </li>
            <li>
              <AppLink href="/mohali">Packers and Movers in Mohali</AppLink> — Household shifting, IT park corporate relocations, and
              intercity vehicle transport across SAS Nagar.
            </li>
            <li>
              <AppLink href="/packers-and-movers-chandigarh-to-kurukshetra">Packers and Movers Chandigarh to Kurukshetra</AppLink> — Complete
              moving guide for the 95 km holy city and educational campus corridor.
            </li>
            <li>
              <AppLink href="/packers-and-movers-chandigarh-to-yamunanagar">Packers and Movers Chandigarh to Yamunanagar</AppLink> — Complete
              moving guide for the 108 km industrial timber belt and twin cities corridor.
            </li>
            <li>
              <AppLink href="/packers-and-movers-chandigarh-to-amritsar">Packers and Movers Chandigarh to Amritsar</AppLink> — Comprehensive
              intercity moving guide for the 228 km Grand Trunk road corridor.
            </li>
            <li>
              <AppLink href="/chandigarh-to-shimla-packers-and-movers">Packers and Movers Chandigarh to Shimla</AppLink> — Dedicated
              mountain highway moving guide for the 115 km Himalayan Expressway route.
            </li>
            <li>
              <AppLink href="/branches">Our Branch Offices Network</AppLink> — Discover our permanent branch facilities across Chandigarh,
              Dhakoli (Zirakpur), and Rampur Bushahr.
            </li>
            <li>
              <AppLink href="/location">All Service Locations</AppLink> — Complete operational coverage across 20+ major cities in the
              Tricity, Punjab, Haryana, Himachal Pradesh, and J&amp;K.
            </li>
            <li>
              <AppLink href="https://www.applelogisticspackers.in/">Apple Logistics Packers and Movers</AppLink> — Visit our homepage to
              learn more about our 35+ years of verified relocation excellence.
            </li>
          </ul>
        </div>
      </section>

      {/* 12. Customer Reviews */}
      <section className="section svc-sec pt-0" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Verified Feedback"
            title="Real Customer Reviews on Karnal Moves"
            lead="Read genuine reviews from research scientists, families, and professionals who relocated between Chandigarh and Karnal."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Dr. Neeraj Malik — Principal Scientist Relocation to NDRI</h3>
                <p>
                  &ldquo;I was transferred to the National Dairy Research Institute (NDRI) in Karnal from Chandigarh. Apple Logistics
                  handled the complete move of our 3 BHK home. Their crew packed all our scientific reference books, fragile glassware, and
                  hydraulic double beds with utmost care. Delivered and reassembled by 2:00 PM on the same day. Highly recommended!&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Pooja Aggarwal — 3 BHK House Shifting to Sector 13</h3>
                <p>
                  &ldquo;Shifted our family home from Mohali Phase 3B2 to Sector 13 HUDA, Karnal. The packing quality was outstanding—triple
                  layer bubble wrap on our LED TVs and sofa set. The truck arrived on schedule, and the movers placed every box into the
                  designated bedroom. Very honest pricing without any hidden surprises.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Sanjay Juneja — Basmati Rice Export Office &amp; Residence Move</h3>
                <p>
                  &ldquo;Moved our commercial office and family residence from Chandigarh to Meerut Road near CHD City, Karnal. Apple
                  Logistics navigated the heavy rice milling traffic seamlessly and delivered everything in spotless condition. Very
                  dependable moving company!&rdquo;
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 13. FAQ Section: H2 */}
      <section className="section svc-sec pt-0" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Help &amp; Clarity"
            title="Chandigarh to Karnal Packers and Movers FAQs"
            lead="Got questions about moving from Chandigarh to Karnal? Here are direct answers to our most frequent customer inquiries."
            center
          />
          <div className="feature-grid">
            {FAQS.map((faq) => (
              <article key={faq.q} className="why">
                <i>
                  <Icon name="chat" />
                </i>
                <div>
                  <h3>{faq.q}</h3>
                  <p>{faq.a.join(' ')}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Final CTA + Contact Block */}
      <section className="section svc-sec pt-0" id="contact-block">
        <div className="wrap copy copy-wide">
          <div className="quote-card" style={{ position: 'static', padding: '36px 32px' }}>
            <h2 style={{ color: '#fff', fontSize: '28px', marginBottom: '12px' }}>
              Ready for a Smooth Move? Get Your Free Chandigarh to Karnal Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are relocating an entire family kothi, an apartment, an institutional research residence, a commercial office, or
              your personal vehicle to Karnal, Apple Logistics guarantees damage-free transit, verified all-risk insurance, and 100%
              transparent pricing.
            </p>
            <div style={{ display: 'grid', gap: '12px', marginBottom: '24px', fontSize: '15px' }}>
              <p>
                <strong>Direct Phone:</strong>{' '}
                <a href={SITE.phone.href} style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  {SITE.phone.display}
                </a>
              </p>
              <p>
                <strong>WhatsApp Inquiries:</strong> +91 88727 73000
              </p>
              <p>
                <strong>Official Email:</strong> {SITE.email}
              </p>
              <p>
                <strong>Head Office Address:</strong> {OFFICES[0].street}, {OFFICES[0].city} {OFFICES[0].postalCode}
              </p>
              <p>
                <strong>Regional Haryana Network:</strong> Discover our regional routes including{' '}
                <AppLink href="/ambala" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers in Ambala
                </AppLink>{' '}
                and{' '}
                <AppLink href="/packers-and-movers-chandigarh-to-kurukshetra" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers Chandigarh to Kurukshetra
                </AppLink>
                , or view all destinations across{' '}
                <AppLink href="/location" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  All 20+ Service Locations
                </AppLink>
                .
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <a className="btn btn-y" href={SITE.phone.href}>
                <Icon name="phone" />
                Call {SITE.phone.display}
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Karnal.')}
                target="_blank"
                rel="noopener"
              >
                <Icon name="chat" />
                WhatsApp Us Now
              </a>
              <a className="btn btn-o" href="#quote">
                Fill Free Quote Form
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Moving from Chandigarh to Karnal? Get a free quote" quoteHref="#quote" />
    </>
  );
}
