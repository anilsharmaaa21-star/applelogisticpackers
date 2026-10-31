import type { Metadata } from 'next';
import heroImg from '@/assets/images/household-shifting-chandigarh.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/packers-and-movers-chandigarh-to-yamunanagar';
const TITLE = 'Packers and Movers Chandigarh to Yamunanagar | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Yamunanagar. Same-day delivery, insured transit, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Chandigarh to Yamunanagar', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'What are the packers and movers charges from Chandigarh to Yamunanagar?',
    a: [
      'Relocation charges from Chandigarh to Yamunanagar typically range between ₹7,500 and ₹11,500 for a 1 BHK, ₹11,500 and ₹16,500 for a 2 BHK, and ₹16,000 and ₹23,500 for a 3 BHK home. Costs include 5-layer protective packing, master carpentry for dismantling hydraulic beds, closed container truck freight, highway toll clearances on NH 344, and comprehensive transit insurance.',
    ],
  },
  {
    q: 'Can you deliver household goods from Chandigarh to Yamunanagar on the same day?',
    a: [
      'Yes. The highway distance between Chandigarh and Yamunanagar is only 108 km. When our crew begins packing in Chandigarh Tricity at 7:30 AM to 8:30 AM, the truck is loaded and dispatched before 11:00 AM, arriving in Yamunanagar or Jagadhri by 2:00 PM for complete afternoon unloading, room placement, and bed reassembly.',
    ],
  },
  {
    q: 'What highway route is taken and what is the exact distance?',
    a: [
      'The primary commercial route spans approximately 105 to 115 km departing Chandigarh via Zirakpur and Dera Bassi along NH 152 to the Ambala Cantt bypass, connecting directly into the 4-lane NH 344 expressway via Saha, Mullana, and Dosarka into Jagadhri and Yamunanagar. Loaded container trucks comfortably cover this smooth highway stretch in 3 to 4.5 hours.',
    ],
  },
  {
    q: 'How do you handle delivery in congested areas of Old Jagadhri or narrow market streets?',
    a: [
      'Historic areas in Old Jagadhri (such as Bartan Bazar, Chowk Bazar) and central Yamunanagar markets have narrow lanes and daytime commercial vehicle restrictions (9:00 AM to 8:00 PM). We stage our primary container truck at outer arterial points (near Sector 17 HUDA or ITI Chowk) and transship goods using compact pickup tempos (Tata Ace / Mahindra Bolero) with experienced porter crews.',
    ],
  },
  {
    q: 'Do you transport cars and two-wheelers between Chandigarh and Yamunanagar?',
    a: [
      'Yes. We provide specialized vehicle transportation between Chandigarh and Yamunanagar. Two-wheelers receive multi-layer bubble wrap, foam handlebar padding, mirror crating, and transport in dedicated closed carriers (₹1,800 to ₹3,200). Personal cars are moved on enclosed hydraulic carriers fitted with wheel chocks and marine insurance (₹4,500 to ₹7,500).',
    ],
  },
  {
    q: 'How do you protect household furniture from industrial dust and timber market traffic in Yamunanagar?',
    a: [
      'Yamunanagar is India’s largest plywood and timber manufacturing hub, with significant airborne wood dust near sawmills and factories. We encase all upholstered sofas, mattresses, and dining sets in 3 layers of puncture-proof stretch film and heavy-gauge polythene wrapping inside sealed metal container trucks, guaranteeing zero dust contamination.',
    ],
  },
  {
    q: 'Are my household goods insured during transit from Chandigarh to Yamunanagar?',
    a: [
      'Yes. Apple Logistics provides comprehensive all-risk transit insurance for every move between Chandigarh and Yamunanagar. This policy covers household goods, industrial equipment, and personal vehicles against accidental road collision, vehicle overturning, fire, or theft during highway transit with complete digital policy documentation.',
    ],
  },
  {
    q: 'How far in advance should I book my move from Chandigarh to Yamunanagar?',
    a: [
      'We recommend booking your Chandigarh to Yamunanagar relocation 3 to 5 days in advance. For month-end dates, long weekends, or festival periods like Diwali, reserving 1 week early guarantees your preferred closed container vehicle, dedicated crew timing, and same-day delivery slots without rush premiums.',
    ],
  },
];

export default function ChandigarhToYamunanagarPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Yamunanagar move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Yamunanagar',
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
                  name: 'Yamunanagar',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Yamunanagar',
                    addressRegion: 'Haryana',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Yamunanagar Moving Services',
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
        kicker="Direct 4-Lane Highway Corridor · ~108 km via NH 152 & NH 344 Expressway"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Yamunanagar</span>
          </>
        }
        lead="Looking for reliable, verified packers and movers Chandigarh to Yamunanagar? Apple Logistics provides guaranteed same-day house shifting, industrial & corporate relocation, and safe car & bike transport backed by 35+ years of moving excellence. With a 4.9 Google rating across 135+ verified customer reviews, transparent written quotations, and zero hidden charges, we ensure your household goods arrive in flawless condition. Chandigarh se Yamunanagar-Jagadhri ka route industrial aur timber belt se hokar guzarta hai, isliye morning dispatch, bypass routing aur local market entry planning behad zaroori hai."
        highlights={[
          'Guaranteed same-day doorstep delivery across Yamunanagar and Jagadhri',
          'Industrial dustproof wrapping for furniture, mattresses & sensitive electronics',
          'Specialized transshipment for narrow lanes in Old Jagadhri & market areas',
          'All-risk transit insurance, sealed weatherproof trucks & binding written quotes',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Yamunanagar move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Yamunanagar."
        defaultFrom="Chandigarh"
        defaultTo="Yamunanagar"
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
            title="Chandigarh to Yamunanagar Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, toll plazas, and operational transit parameters for shifting between Chandigarh Tricity and the Yamunanagar-Jagadhri twin cities."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Yamunanagar Moving Quick Facts Table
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
                    Chandigarh (Manimajra / Panchkula) → Zirakpur / Dera Bassi → Ambala Cantt bypass (NH 152 / NH 44) → NH 344 4-lane expressway via Saha, Mullana, Dosarka, and Mustafabad → Jagadhri → Yamunanagar (Model Town / Sector 17 HUDA)
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~105–115 km (~108 km from Manimajra head office to Yamunanagar Model Town / Sector 17 HUDA)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    2 to 2.5 hours by private car; 3 to 4.5 hours for loaded commercial goods container trucks accounting for highway speed limits, toll plazas, and city entry clearance
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transit Delivery Timeline</th>
                  <td>
                    <strong>Same-Day Delivery Guaranteed:</strong> Morning loading in Chandigarh Tricity (completed by 9:30 AM) arrives in Yamunanagar or Jagadhri between 1:30 PM and 2:30 PM for complete same-day unloading and basic bed reassembly
                  </td>
                </tr>
                <tr>
                  <th scope="row">Toll Plazas on Route</th>
                  <td>Dappar Toll Plaza (NH 152) and Saha / Mullana Toll Plaza (NH 344) — all toll taxes are bundled into our clear written quote</td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>1/2/3/4 BHK house shifting, corporate office relocation, timber &amp; industrial commercial shifting, car carrier, bike transport, and warehouse storage</td>
                </tr>
                <tr>
                  <th scope="row">Transit Insurance</th>
                  <td>Comprehensive all-risk transit insurance policy available on all household furnishings, commercial stock, and personal vehicles</td>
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
            title="Our Chandigarh to Yamunanagar Moving Services"
            lead="Every relocation is custom-planned for smooth highway protection, twin-city access regulations, and punctual doorstep setup."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting Chandigarh to Yamunanagar</AppLink>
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
                  <AppLink href="/office-shifting">Office, Industrial &amp; Commercial Shifting</AppLink>
                </h3>
                <p>
                  Specialized commercial relocation for corporate branches, timber &amp; plywood industrial administrative offices,
                  sugar mill staff quarters, and retail showrooms in Model Town and Gobind Pura with zero business downtime.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Chandigarh to Yamunanagar</AppLink>
                </h3>
                <p>
                  Avoid driving through heavy tractor-trolley timber traffic and highway toll plazas by moving your hatchback, sedan,
                  or SUV inside covered hydraulic carriers equipped with heavy-duty wheel chocks and marine transit insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>
                  <AppLink href="/bike-transportation">Bike Transport Chandigarh to Yamunanagar</AppLink>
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
                  Yamunanagar kothi construction, lease agreement, or property possession is being finalized.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Planning household moving along with your car or motorcycle to Yamunanagar? Consolidate both under one transparent written quote.</p>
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
            title="Moving From Chandigarh to Yamunanagar: Ground Realities &amp; Local Logistics"
          />
          <p>
            <strong>Chandigarh se Yamunanagar-Jagadhri ka route industrial aur timber belt se hokar guzarta hai, isliye morning dispatch, bypass routing aur local market entry planning behad zaroori hai.</strong>{' '}
            Relocating household and commercial consignments across 108 kilometers between the Chandigarh Tricity and the industrial
            twin cities of Yamunanagar-Jagadhri involves distinctive local operating environments:
          </p>
          <ul>
            <li>
              <strong>Highway Corridor Infrastructure &amp; Expressway Tolls:</strong> Departing Chandigarh (Manimajra / Panchkula),
              our container carriers take the smooth 4/6-lane NH 152 via Zirakpur and Dera Bassi, bypassing Ambala Cantt before merging
              onto the modern four-lane National Highway 344 (Ambala-Roorkee highway). This well-engineered expressway passes through
              Saha, Mullana, Dosarka, and Mustafabad, leading directly into the twin cities of Jagadhri and Yamunanagar. The route
              crosses two major toll plazas: Dappar Toll Plaza on NH 152 and Saha / Mullana Toll Plaza on NH 344. All highway tolls are
              fully bundled into our transparent written quote.
            </li>
            <li>
              <strong>Twin-Cities Structure (Yamunanagar vs. Jagadhri):</strong> Yamunanagar and Jagadhri are contiguous municipal twin
              cities with distinct urban topographies. Jagadhri is an ancient city celebrated across India for its metal and brassware
              craftsmanship, characterized by narrow historical galis and traditional havelis. Yamunanagar is the industrial economic
              powerhouse, home to India&apos;s largest timber market (Lakkar Mandi), massive paper mills (Ballarpur Industries / BILT), the
              Saraswati Sugar Mill, and heavy industrial engineering giants (ISGEC). Understanding whether your delivery is in Jagadhri’s
              heritage sectors or Yamunanagar’s industrial belt determines truck sizing and crew allocation.
            </li>
            <li>
              <strong>Heavy Timber Tractor-Trolleys &amp; Industrial Choke Points:</strong> Over 300 plywood manufacturing units, sawmills,
              and veneer pressing plants operate across Yamunanagar and Radaur. During business hours, thousands of tractor-trolleys loaded
              with tall eucalyptus and poplar tree logs crowd key approach arteries, especially Radaur Road, Bilaspur Road, and the
              Timber Market bypass. Major urban junctions—such as Pyara Chowk, Fountain Chowk, Madhu Chowk, and Railway Road—experience
              heavy industrial traffic bottlenecks. Our drivers take outer bypass routes to bypass congested city center intersections.
            </li>
            <li>
              <strong>Commercial Vehicle Restrictions in Congested Market Bazaars:</strong> Dense shopping and residential zones in Old
              Jagadhri (Bartan Bazar, Chowk Bazar) and central Yamunanagar (Railway Road, Old Model Town, Camp area, Gobind Pura) enforce
              strict daylight commercial vehicle restrictions between 9:00 AM and 8:00 PM. Full-sized 17ft or 19ft container trucks cannot
              physically negotiate these narrow lanes. For clients moving into these sectors, we stage our container truck at outer
              clearance hubs (near Sector 17 HUDA or ITI Chowk) and execute final doorstep delivery using compact local pickup tempos
              (Tata Ace / Mahindra Bolero) with experienced porter crews.
            </li>
            <li>
              <strong>Modern HUDA Sectors &amp; Gated Colony Access:</strong> Modern residential neighborhoods—such as Sector 17 HUDA,
              Sector 18, Model Town, Sarojini Colony, Prof Colony, and Jagadhri HUDA sectors—feature broad 30 to 60-foot wide asphalt
              roads with seamless container truck access right to your gate. However, many residential welfare associations (RWAs) enforce
              mandatory visitor gate passes and observe afternoon quiet hours (1:30 PM to 3:30 PM) where noisy power tools and heavy
              furniture dragging are discouraged. Our move coordinator handles society permissions in advance to ensure smooth entry.
            </li>
            <li>
              <strong>Railway Crossings &amp; Jagadhri Workshop Overbridge (ROB):</strong> The Northern Railway mainline connecting Delhi,
              Amritsar, and Saharanpur bisects Yamunanagar and Jagadhri, alongside the historic Jagadhri Railway Carriage &amp; Wagon
              Workshop. Ground-level railway crossings frequently remain closed for 30 to 45 minutes for passenger and freight trains. Our
              drivers exclusively utilize elevated railway overbridges (ROBs) to avoid frustrating railway delays.
            </li>
            <li>
              <strong>Protection from Airborne Industrial Sawdust &amp; Wood Particulates:</strong> The high density of timber sawmills
              and plywood processing factories produces fine airborne wood dust, which easily penetrates unsealed fabrics and upholstery.
              We encase all mattresses, fabric sofas, curtains, and dining chair cushions in 3 layers of puncture-proof stretch film and
              heavy-duty virgin plastic wrap inside sealed metal containers, ensuring your home furnishings remain spotless.
            </li>
            <li>
              <strong>High-Speed Cargo Stability in Closed Carriers:</strong> The smooth 4-lane surface of NH 344 encourages high cruising
              speeds, but sudden braking by heavily loaded timber tractors represents an ever-present hazard. To prevent interior cargo
              tumbling, every piece of furniture, appliance, and carton stack inside our container trucks is locked securely with
              industrial ratchet tie-down straps anchored to wall-mounted logistic e-tracks.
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
            title="How Your Chandigarh to Yamunanagar Move Works"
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
                  Our logistics manager reviews destination accessibility in Yamunanagar or Jagadhri (market transshipment vs. Sector 17
                  HUDA), reserves a dedicated closed container truck, and confirms your dispatch time.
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
                  straps, and transits via NH 344 under 24/7 GPS tracking and all-risk insurance.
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
                  We arrive in Yamunanagar on the same afternoon, safely unload and place goods into designated rooms, reassemble your double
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
            title="Chandigarh to Yamunanagar Packers and Movers Charges"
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
                <h3>Yamunanagar Delivery Location &amp; Transshipment</h3>
                <p>
                  Direct highway access in Sector 17 HUDA, Sector 18, or Model Town incurs standard pricing. Deliveries inside Old Jagadhri
                  or congested market streets requiring small tempo transshipment or porter carries are itemized transparently.
                </p>
              </li>
              <li>
                <h3>Packaging Material Grade</h3>
                <p>
                  Four-lane expressway travel and industrial timber dust require certified 5-ply cartons, virgin 80 GSM bubble wrap, and
                  dustproof stretch film. Custom wooden crating for large LED TVs, marble mandirs, and glass tables is itemized clearly.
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
                <h3>Moving Date &amp; Month-End Demand</h3>
                <p>
                  Scheduling your move during month-ends, festival holidays (Diwali, Dussehra), or long weekends experiences high fleet
                  demand. Booking 3 to 5 days in advance locks in competitive standard pricing.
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
            <aside className="quote-card" aria-labelledby="cost-aside-yamunanagar">
              <h3 id="cost-aside-yamunanagar">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or share an inventory video on WhatsApp. We provide an all-inclusive binding written quotation
                with zero hidden fees.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Yamunanagar.')}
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
                Chandigarh to Yamunanagar Relocation Rate Card (Actual Price Ranges)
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
                  <th scope="row">1 BHK Flat / Studio / Small Office</th>
                  <td>2–3 loaders, 14ft closed container / Tata Ace</td>
                  <td>₹7,500 – ₹11,500</td>
                  <td>Same-day delivery (4–6 hours)</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment / Builder Floor</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹11,500 – ₹16,500</td>
                  <td>Same-day delivery (5–7 hours)</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home / Kothi</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹16,000 – ₹23,500</td>
                  <td>Same-day delivery (6–8 hours)</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Villa / Bungalow</th>
                  <td>6–8 movers, 2 carpenters, two 17ft trucks</td>
                  <td>₹22,000 – ₹32,000</td>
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
            title="Packing Materials We Use for Chandigarh to Yamunanagar Moves"
          />
          <p>
            Highway travel and industrial sawmill airborne dust require specialized protection for personal household goods. We protect
            your belongings with industrial-grade packaging materials:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              audio systems, bone china crockery, glass display cabinets, and decorative mirrors to absorb highway transit shocks.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Fitted directly between polished wooden wardrobe panels, dining
              table surfaces, and lacquered headboards to eliminate transit friction abrasions.
            </li>
            <li>
              <strong>Heavy-Gauge Dustproof Stretch Film:</strong> Upholstered sofas, memory-foam mattresses, and armchairs are encased
              in 3 layers of puncture-resistant film to seal out fine sawmill wood dust, highway exhaust soot, and moisture.
            </li>
            <li>
              <strong>High-Burst 5-Ply &amp; 7-Ply Corrugated Cartons:</strong> Certified virgin kraft cardboard boxes in multiple sizes
              for safe containment of books, kitchen cookware, heavy clothing, and glassware.
            </li>
            <li>
              <strong>Custom Reinforced Wooden Crates:</strong> Built on-demand for sacred marble mandirs, glass tabletops, chandeliers,
              and expensive electronic equipment, fitted with interior foam shock-dampeners.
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
            title="Why Choose Apple Logistics for Chandigarh to Yamunanagar Relocation"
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
                  Official 15-digit GSTIN (04AZYPV2041B1ZC) with formal tax invoices fully eligible for corporate, government, and
                  defence relocation reimbursement claims.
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
                  Legitimate transit insurance policies safeguarding your household furnishings, office assets, and vehicles against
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
                  Live satellite tracking and dedicated move coordination via phone and WhatsApp throughout your Chandigarh to Yamunanagar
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
            title="Moving Checklist: Chandigarh to Yamunanagar"
          />
          <p>
            Relocating between Chandigarh and Yamunanagar requires systematic preparation for a completely stress-free transition:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 3 to 5 Days in Advance:</strong> Securing your move early guarantees closed container truck allocation,
              experienced crew scheduling, and preferred early-morning loading slots for guaranteed same-day delivery.
            </li>
            <li>
              <strong>Verify Yamunanagar Delivery Address Accessibility:</strong> Check whether your home is located in Old Jagadhri
              (requiring small tempo transshipment) or in modern sectors like Sector 17 HUDA or Model Town (with direct truck access).
            </li>
            <li>
              <strong>Obtain Gated Society Gate Passes:</strong> If shifting to an apartment in Sector 17 or Sarojini Colony, inform the
              resident welfare society (RWA) in advance to clear gate security passes and reserve the service lift.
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
              <strong>Ensure Dustproof Wrap for Upholstery:</strong> Given Yamunanagar’s timber market and industrial activity, ensure all
              fabric sofas and mattresses have heavy-gauge stretch wrap protection.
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
              <AppLink href="/packers-and-movers-chandigarh-to-amritsar">Packers and Movers Chandigarh to Amritsar</AppLink> — Complete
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
            title="Real Customer Reviews on Yamunanagar Moves"
            lead="Read genuine reviews from families, business owners, and professionals who relocated between Chandigarh and Yamunanagar."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Anil Garg — 3 BHK House Shifting to Model Town</h3>
                <p>
                  &ldquo;Shifted our complete 3 BHK house from Sector 21 Chandigarh to Model Town, Yamunanagar. The team arrived on time at
                  8:00 AM, packed every fragile dish and wooden wardrobe with multi-layer bubble wrap, and by 3:00 PM everything was
                  unloaded and assembled in Yamunanagar. Truly professional same-day service!&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Sunita Kamboj — 2 BHK Apartment &amp; Honda City Move</h3>
                <p>
                  &ldquo;Relocated from Panchkula Sector 20 to Sector 17 HUDA, Jagadhri along with our car. The enclosed car carrier service
                  was spotless, and our household furnishings arrived without a single scratch or dust mark. Very honest pricing without any
                  hidden costs.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Rajeev Bansal — Plywood Office &amp; Residence Shifting</h3>
                <p>
                  &ldquo;Moved our administrative office equipment and family household from Chandigarh to Radaur Road, Yamunanagar. Apple
                  Logistics navigated the heavy timber truck traffic effortlessly and placed every heavy filing cabinet and desk exactly
                  where needed. Highly recommended!&rdquo;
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
            title="Chandigarh to Yamunanagar Packers and Movers FAQs"
            lead="Got questions about moving from Chandigarh to Yamunanagar? Here are direct answers to our most frequent customer inquiries."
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
              Ready for a Smooth Move? Get Your Free Chandigarh to Yamunanagar Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are relocating an entire family kothi, an apartment, a commercial showroom, an industrial office, or your
              personal car to Yamunanagar or Jagadhri, Apple Logistics guarantees damage-free transit, verified all-risk insurance, and
              100% transparent pricing.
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
                <AppLink href="/panchkula" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers in Panchkula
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
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Yamunanagar.')}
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

      <CtaBand title="Moving from Chandigarh to Yamunanagar? Get a free quote" quoteHref="#quote" />
    </>
  );
}
