import type { Metadata } from 'next';
import Image from 'next/image';
import heroImg from '@/assets/images/all-india-moving-services.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead, UpdatedNote } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, SERVICES, SITE, WORK_PHOTOS, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/chandigarh-to-jammu-packers-and-movers';
const TITLE = 'Packers and Movers Chandigarh to Jammu | Rates, Car & Bike Transport';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Jammu. Insured closed container transit, Lakhanpur border clearance, 1/2/3 BHK rate table, car/bike transport & free quote.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Branches', path: NAV.branches },
  { name: 'Chandigarh to Jammu', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'What are the packers and movers charges from Chandigarh to Jammu?',
    a: [
      'Relocation charges from Chandigarh to Jammu typically range between ₹12,000 and ₹18,000 for a 1 BHK flat, ₹18,000 and ₹26,500 for a 2 BHK apartment, and ₹25,000 and ₹38,000 for a 3 BHK family home. Luxury 4 BHK kothis and independent villas range from ₹36,000 to ₹52,000+. These rates include 5-layer certified packaging materials, master carpentry for dismantling hydraulic beds and modular furniture, closed container vehicle freight across 350 km, Lakhanpur border commercial toll clearances, loading, unloading, and transit insurance.',
    ],
  },
  {
    q: 'How long does a moving truck take from Chandigarh to Jammu?',
    a: [
      'A dedicated closed container truck move from Chandigarh to Jammu takes approximately 24 to 36 hours from packing commencement to final doorstep delivery. Morning packing and container loading in Chandigarh Tricity takes 3 to 5 hours, interstate highway transit across ~350 km via NH 344A and NH 44 takes 8 to 11 hours for commercial trucks (accounting for toll points, security convoys, and Lakhanpur border verification), and unloading with room-by-room furniture reassembly takes 3 to 4 hours in Jammu.',
    ],
  },
  {
    q: 'Which documents are required for interstate commercial clearance at the Lakhanpur J&K border?',
    a: [
      'Key documents required for the interstate move from Punjab into Jammu & Kashmir include a government photo ID (Aadhaar or PAN Card), a signed itemized packing inventory declaration, destination residential address proof or employer transfer letter, our official consignment note (bilty / LR copy), and a digital GST e-Way Bill generated for consignments valued over ₹50,000. Apple Logistics pre-generates all digital tax declarations to ensure express green-corridor clearance at Lakhanpur toll plaza.',
    ],
  },
  {
    q: 'How do you handle deliveries inside military cantonments like Satwari Cantt, Nagrota, and Sunjuwan?',
    a: [
      'Jammu is home to vital military and defense establishments, including Jammu Cantonment (Satwari), 16 Corps Headquarters (Nagrota), Sunjuwan Military Station, Ratnuchak Military Camp, Miran Sahib, and Air Force Station Jammu. We regularly execute defense officer and army family relocations. Our moving crew carries government-verified Aadhaar documentation, commercial vehicle fitness papers, and pollution certificates to clear Military Police (CMP) and Station Headquarters (SHQ) security gate protocols efficiently during permitted non-parade hours (9:00 AM to 5:00 PM).',
    ],
  },
  {
    q: 'What are the charges and safety procedures for car and bike transport from Chandigarh to Jammu?',
    a: [
      'Two-wheeler shipping costs between ₹2,500 and ₹3,800 for commuter scooters and motorcycles, and ₹3,500 to ₹5,200 for Royal Enfield Bullet, cruiser, or sports bikes, including high-density foam wrapping, bubble cushioning, and wooden mirror crating. Personal car transportation in covered hydraulic car carriers ranges from ₹6,500 to ₹9,000 for hatchbacks, ₹7,500 to ₹11,000 for sedans, and ₹9,000 to ₹15,500 for compact, mid-size, and luxury SUVs. Every vehicle undergoes a 24-point physical inspection report before dispatch and is covered by marine transit insurance.',
    ],
  },
  {
    q: 'How far in advance should I book my relocation from Chandigarh to Jammu?',
    a: [
      'We recommend booking your Chandigarh to Jammu relocation 5 to 7 days in advance. Because this is an interstate corridor crossing Punjab into Jammu & Kashmir—and during peak Shri Mata Vaishno Devi pilgrimage (Navratris) or Amarnath Yatra seasons highway security intensifies—advance reservation guarantees your preferred closed container vehicle size, dedicated packing crew timing, and timely e-Way bill clearances without rush surcharges.',
    ],
  },
];

export default function ChandigarhToJammuPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Jammu move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Jammu',
              serviceType: 'Interstate Relocation & Defence Moving',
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
                  name: 'Jammu',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Jammu',
                    addressRegion: 'Jammu and Kashmir',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Jammu Moving Services',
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

      {/* 1. Hero with Prefilled Quote Form */}
      <QuoteHero
        crumbs={CRUMBS}
        kicker="Interstate Relocation Corridor · ~350 km via NH 344A & NH 44"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Jammu</span>
          </>
        }
        lead={
          <>
            Looking for reliable, verified <AppLink href="https://www.applelogisticspackers.in/">packers and movers chandigarh</AppLink> to Jammu? Apple Logistics provides guaranteed next-day household shifting, defence and corporate relocation, and safe car &amp; bike transport backed by 35+ years of moving excellence. With a 4.9 Google rating across 135+ verified customer reviews, transparent binding written quotations, and zero hidden charges, we ensure complete asset security across the 350 km interstate highway. Chandigarh se Jammu ki shifting me Lakhanpur border clearance, cantonment gate pass aur Shivalik weather timing ki planning behad zaroori hoti hai.
          </>
        }
        highlights={[
          'Complete interstate documentation, GST e-Way bills & Lakhanpur border clearance',
          'Defence & institutional relocation clearance for Satwari Cantt, Nagrota & Sunjuwan',
          'Weatherproof sealed closed container trucks with internal cargo ratchet straps',
          'All-risk transit insurance & guaranteed doorstep delivery across Jammu colonies',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Jammu move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Jammu."
        defaultFrom="Chandigarh"
        defaultTo="Jammu"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Interstate Quality Standards</p>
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
              Door-to-Door
            </span>
          </div>
        </div>
      </section>

      {/* 2. Quick Facts Section */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Interstate Parameters"
            title="Chandigarh to Jammu Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, border checkpoints, cantonment access, and operational parameters for relocating between Chandigarh Tricity and the City of Temples."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Jammu Moving Quick Facts Table
              </caption>
              <thead>
                <tr>
                  <th scope="col">Logistics Parameter</th>
                  <th scope="col">Operational Details &amp; Highway Corridors</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Highway Corridors</th>
                  <td>
                    <strong>Primary Interstate Route (~350 km):</strong> Chandigarh (Manimajra / Mohali / Panchkula) → Rupnagar (Ropar) → Balachaur → Hoshiarpur → Dasuya → Mukerian → Pathankot → Madhopur (Ravi River Bridge) → Lakhanpur Border (J&amp;K Entry) → Kathua → Samba → Bari Brahmana → Jammu (Satwari / Gandhi Nagar / Channi Himmat). Route via NH 205, NH 344A &amp; 4-lane NH 44.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>
                    ~345–355 km (~350 km from Chandigarh Manimajra head office to Jammu Tawi, Gandhi Nagar, or Satwari Cantonment).
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    6 to 7 hours by passenger car; 8 to 11 hours for loaded commercial goods container trucks accounting for toll plazas, security convoy priority movement, and Lakhanpur border document verification.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>
                    Household shifting (1–4 BHK &amp; Villas), military &amp; defence transfers, corporate office relocation, enclosed car transport, crated bike transport, and short/long-term storage.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Interstate Documentation</th>
                  <td>
                    Official 15-digit GST invoice, consignment note (bilty / LR), digital GST e-Way Bill, customer Aadhaar/PAN, and signed packing inventory declaration.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transit Insurance Coverage</th>
                  <td>
                    Comprehensive all-risk transit insurance protecting your household goods, electronics, and vehicles against highway accidents, collision, fire, and overturning.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="section svc-sec pt-0" id="services">
        <div className="wrap">
          <SectionHead
            id="services"
            eyebrow="Specialized Interstate Solutions"
            title="Our Chandigarh to Jammu Moving Services"
            lead="Every relocation is custom-planned for long-distance highway safety, border compliance, and punctual doorstep delivery."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting Chandigarh to Jammu</AppLink>
                </h3>
                <p>
                  Comprehensive residential moving for 1 BHK, 2 BHK, 3 BHK, and duplex kothis, featuring skilled master
                  carpentry for dismantling double beds, multi-layer shockproof packing for chinaware, and unloading across Jammu colonies.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Military, Defence &amp; Paramilitary Relocation</h3>
                <p>
                  Specialized transfer services for Army, Air Force, BSF, and CRPF personnel moving to Jammu Cantonment (Satwari), 16 Corps (Nagrota), Sunjuwan, and Miran Sahib with complete military gate pass coordination.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office, Bank &amp; Corporate Relocation</AppLink>
                </h3>
                <p>
                  Professional commercial and corporate branch relocation to Bahu Plaza, Gandhi Nagar, and transport nagar hubs,
                  planned with scheduled weekend execution to eliminate office workflow downtime.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Chandigarh to Jammu</AppLink>
                </h3>
                <p>
                  Protect your luxury sedan, hatchback, or SUV from 350 km of highway wear-and-tear by shipping it inside covered
                  hydraulic car carriers equipped with heavy-duty wheel chocks and transit insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>
                  <AppLink href="/bike-transportation">Bike Transport Chandigarh to Jammu</AppLink>
                </h3>
                <p>
                  Safe two-wheeler shifting for touring motorcycles, Royal Enfields, and commuter scooters using 80 GSM bubble wrap,
                  15mm EPE foam padding, mirror protectors, and reinforced wooden crates.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>
                  <AppLink href="/warehouse-storage">Warehouse &amp; Storage Facilities</AppLink>
                </h3>
                <p>
                  Secure short-term and extended warehouse storage in our sanitized, 24/7 CCTV-monitored facilities across the Tricity
                  and northern hubs while your Jammu property lease or renovation is being finalized.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Ground Realities & Local Regulations */}
      <section className="section svc-sec pt-0" id="route-knowhow">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="route-knowhow"
            eyebrow="Ground Realities &amp; Regulations"
            title="Moving From Chandigarh to Jammu: Essential Ground Realities &amp; City Rules"
            lead="Relocating household and commercial consignments across approximately 350 kilometers between the Chandigarh Tricity and the City of Temples requires careful operational planning, border protocol knowledge, and cantonment coordination."
          />
          <p>
            <strong>Chandigarh se Jammu ki interstate shifting me route, documents aur timing ki planning zaroori hoti hai.</strong>{' '}
            As experienced <AppLink href="https://www.applelogisticspackers.in/">packers and movers chandigarh</AppLink>, Apple Logistics has navigated this strategic corridor for over three decades. Here are the vital local ground realities you should know before your moving day:
          </p>

          <div className="feature-grid" style={{ marginTop: '28px' }}>
            <article className="why">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>Lakhanpur Border Checkpost &amp; Commercial Tax Verification</h3>
                <p>
                  Lakhanpur, situated on the banks of the Ravi River, is the primary entry gateway into the Union Territory of Jammu &amp; Kashmir from Punjab. While private passenger vehicles cross with minimal delay, commercial goods transport trucks must clear tax authority verification, e-Way bill RFID scans, and transport department documentation. Trucks with incomplete paperwork face multi-hour border queues. Apple Logistics pre-generates digital GST e-Way bills and valid LR consignment notes, ensuring express green-corridor clearance at Lakhanpur.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Military Cantonment Gate Passes (Satwari, Nagrota &amp; Sunjuwan)</h3>
                <p>
                  Jammu is one of India&apos;s most critical military hubs, housing Jammu Cantonment (Satwari), 16 Corps Headquarters (Nagrota), Sunjuwan Military Station, Ratnuchak Military Camp, and Miran Sahib. Entering these secure defence perimeters requires strict compliance with Station Headquarters (SHQ) and Military Police (CMP) regulations. Our moving crew carries verified Government photo IDs (Aadhaar cards), vehicle commercial fitness certificates, and pollution papers to clear security checkposts during authorized non-parade hours (9:00 AM to 5:00 PM).
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Old Jammu Hillside Lanes vs Modern Sectors</h3>
                <p>
                  Historic areas in Old Jammu—such as Raghunath Bazar, Kanak Mandi, Panjtirthi, Pacca Danga, Jain Bazar, and Mastgarh—feature narrow, steep hillside lanes, overhead electrical cables, and daytime commercial vehicle restrictions. Large 17ft or 19ft container trucks cannot navigate these streets. Apple Logistics stages the main truck at outer depots (such as Vikram Chowk or Warehouse area) and transships goods using compact Tata Ace / Mahindra Bolero feeder tempos. Conversely, modern colonies like Gandhi Nagar, Trikuta Nagar, Channi Himmat, Sainik Colony, and Greater Kailash have wide 40–60 ft sector roads allowing direct container truck access.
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
                  The Chandigarh Union Territory Traffic Police enforces a strict ban on heavy commercial goods vehicles entering or plying on major city roads (Madhya Marg, Dakshin Marg, Jan Marg) during morning peak hours (<strong>8:30 AM to 10:30 AM</strong>) and evening peak hours (<strong>5:00 PM to 8:30 PM</strong>). To eliminate traffic fines or transit delays, Apple Logistics schedules morning packing early, ensuring our long-distance container trucks depart Chandigarh before 8:00 AM or exit via outer ring bypass corridors towards Rupnagar and Dasuya.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="truck" />
              </i>
              <div>
                <h3>Highway Convoys &amp; Monsoon Drainage Crossings</h3>
                <p>
                  The NH 44 corridor between Pathankot, Kathua, Samba, and Jammu crosses several seasonal Shivalik riverbeds (including Tarnah Nullah and the Basantar River). During heavy monsoon cloudbursts in July and August, sudden hillside water runoff can cause temporary bridge diversions. Furthermore, military and security convoys have movement priority along this corridor. Apple Logistics deploys 100% all-weather, sealed, leak-proof steel container trucks (never open-body trucks with tarpaulins) to guarantee that your belongings remain completely dry and secure throughout the journey.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>Yatra &amp; Pilgrimage Peak Traffic Seasons</h3>
                <p>
                  During the holy pilgrimage periods of Shri Mata Vaishno Devi (Navratris) and the annual Shri Amarnath Yatra, vehicular density along the Pathankot-Lakhanpur-Jammu corridor escalates significantly. Highway security checks are heightened, which can extend driving times by 2 to 3 hours. Booking your move 5 to 7 days in advance allows our route managers to schedule highway transit during optimal low-traffic night or early-morning windows.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. 1/2/3/4 BHK Rate Table */}
      <section className="section svc-sec pt-0" id="charges">
        <div className="wrap">
          <SectionHead
            id="charges"
            eyebrow="Honest &amp; Itemized Estimates"
            title="Chandigarh to Jammu Packers and Movers Charges (Actual Rate Table)"
            lead="Our moving rates are calculated scientifically based on household cubic volume, container capacity, packing materials, toll clearances, and destination accessibility. Below is our transparent, itemized rate table with zero hidden surcharges."
          />
          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Volume of Goods (BHK Size &amp; Tonnage)</h3>
                <p>
                  A 1 BHK flat typically fits inside a compact 14ft container truck, whereas a spacious 3 or 4 BHK family kothi requires a 17ft or 19ft high-cube closed container and an expanded team of trained carpenters and loaders.
                </p>
              </li>
              <li>
                <h3>Jammu Delivery Location &amp; Transshipment</h3>
                <p>
                  Direct highway access in Gandhi Nagar, Trikuta Nagar, or Channi Himmat incurs standard pricing. Deliveries inside Old Jammu or narrow bazaar streets requiring small tempo transshipment or porter carries are itemized transparently upfront.
                </p>
              </li>
              <li>
                <h3>Packaging Material Grade</h3>
                <p>
                  Long-distance highway travel over 350 km requires certified 5-ply cartons, virgin 80 GSM bubble wrap, and EPE foam sheets. Custom wooden crating for large LED TVs, delicate temple mandirs, and glass dining tables is clearly itemized.
                </p>
              </li>
              <li>
                <h3>Floor Level &amp; Elevator Status</h3>
                <p>
                  Ground floors or buildings with service elevators have standard labor charges. Multi-story walk-ups with narrow staircases requiring manual carries are assessed upfront with zero surprise fees on moving day.
                </p>
              </li>
              <li>
                <h3>Interstate Taxes &amp; Lakhanpur Toll Clearance</h3>
                <p>
                  Our quotations include all interstate commercial tolls, national highway toll plaza fees on NH 44, and GST e-Way bill documentation costs, so your final bill matches your written quote to the rupee.
                </p>
              </li>
              <li>
                <h3>Comprehensive Transit Insurance</h3>
                <p>
                  All-risk transit insurance protecting your valuable assets against highway collisions, fire, theft, or unforeseen road accidents is quoted transparently at nominal standard declared-value rates.
                </p>
              </li>
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside-jammu">
              <h3 id="cost-aside-jammu">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or share an inventory video on WhatsApp. We provide an all-inclusive binding written quotation with zero hidden fees.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Jammu.')}
                target="_blank"
                rel="noopener"
              >
                <Icon name="chat" />
                WhatsApp us
              </a>
            </aside>
          </div>

          <div className="table-wrap wide" style={{ marginTop: '36px' }} role="region" aria-labelledby="rate-card-caption-jammu" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-card-caption-jammu">
                Chandigarh to Jammu Relocation Rate Card (Actual Price Ranges)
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
                  <th scope="row">1 BHK Flat / Studio / Bachelor Setup</th>
                  <td>2–3 loaders, 14ft closed container</td>
                  <td>₹12,000 – ₹18,000</td>
                  <td>24–36 hours</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment / Faculty Quarter / Officer Flat</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹18,000 – ₹26,500</td>
                  <td>24–48 hours</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home / Kothi</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹25,000 – ₹38,000</td>
                  <td>36–48 hours</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Kothi / Independent Villa</th>
                  <td>6–8 movers, 2 carpenters, two 17ft/19ft trucks</td>
                  <td>₹36,000 – ₹52,000+</td>
                  <td>Dedicated 2–3 days planned move</td>
                </tr>
                <tr>
                  <th scope="row">Shared / Part Load (Consolidated)</th>
                  <td>Partitioned closed container with individual inventory tagging</td>
                  <td>₹6,000 – ₹11,000</td>
                  <td>3–5 days consolidation schedule</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Car and Bike Transportation Table */}
      <section className="section svc-sec pt-0" id="vehicle-transport">
        <div className="wrap">
          <SectionHead
            id="vehicle-transport"
            eyebrow="Specialized Vehicle Relocation"
            title="Car &amp; Bike Transportation Charges from Chandigarh to Jammu"
            lead="Transporting your private vehicle safely over 350 km of national highway requires dedicated covered hydraulic carriers, wheel chocks, multi-layer foam cushioning, and door-to-door delivery. Below are our actual vehicle shipping rates."
          />

          <div className="table-wrap wide" role="region" aria-labelledby="vehicle-table-caption-jammu" tabIndex={0}>
            <table className="data-table">
              <caption id="vehicle-table-caption-jammu">
                Car and Bike Transportation Charges: Chandigarh to Jammu
              </caption>
              <thead>
                <tr>
                  <th scope="col">Vehicle Classification</th>
                  <th scope="col">Protective Packing &amp; Carrier Type</th>
                  <th scope="col">Estimated Price Range (₹)</th>
                  <th scope="col">Delivery Window</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Standard Scooter / Commuter Bike (Activa, Jupiter, Splendor, Pulsar)</th>
                  <td>Bubble wrap, foam sheets on tank &amp; handlebars, wooden mirror crate</td>
                  <td>₹2,500 – ₹3,800</td>
                  <td>1–2 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Royal Enfield Bullet / Classic / Sports Bike (350cc–650cc)</th>
                  <td>High-density EPE foam on fuel tank, engine guard wrap, reinforced crate</td>
                  <td>₹3,500 – ₹5,200</td>
                  <td>1–2 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Hatchback Car (Swift, i10, Baleno, Tiago)</th>
                  <td>Covered hydraulic car carrier, wheel chocks, battery terminal isolation</td>
                  <td>₹6,500 – ₹9,000</td>
                  <td>2–3 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Sedan Car (City, Verna, Ciaz, Dzire)</th>
                  <td>Enclosed multi-car carrier with wheel safety lashing &amp; GPS tracking</td>
                  <td>₹7,500 – ₹11,000</td>
                  <td>2–3 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Compact SUV / Luxury SUV (Creta, Fortuner, BMW, Mercedes)</th>
                  <td>Dedicated hydraulic carrier bay with marine transit insurance cover</td>
                  <td>₹9,000 – ₹15,500</td>
                  <td>2–3 days delivery window</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="copy copy-wide" style={{ marginTop: '28px' }}>
            <p>
              <strong>Vehicle Safety Protocol:</strong> Before dispatching your car or bike to Jammu, an Apple Logistics vehicle inspector conducts an itemized 24-point pre-dispatch condition survey detailing odometer readings, fuel levels (fuel must be below 25% capacity for highway safety compliance), and existing surface marks. All vehicles travel inside closed hydraulic car carriers and covered motorcycle bays with zero open-road exposure.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Real Shifting Photos Showcase */}
      <section className="section svc-sec pt-0" id="photos" aria-labelledby="photos-title-jammu">
        <div className="wrap">
          <SectionHead
            id="photos-title-jammu"
            eyebrow="Proof of Work"
            title="Real Shifting &amp; Packing Photos from Our Interstate Operations"
            lead="We believe in complete operational transparency. Here is how our certified moving team packs, secures, and transports household goods, fragile appliances, and motorcycles on long-distance interstate routes."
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
            Authentic operational photography from Apple Logistics field relocations across Chandigarh Tricity, Punjab, and Jammu &amp; Kashmir.
          </p>
        </div>
      </section>

      {/* 8. Packing Materials & Carpentry Mastery */}
      <section className="section svc-sec pt-0" id="packing-materials">
        <div className="wrap">
          <SectionHead
            id="packing-materials"
            eyebrow="Certified Protection"
            title="Premium Packaging Materials for 350 km Highway Transit"
            lead="Quality packaging is the single most critical factor distinguishing a successful move from a disastrous one. We never compromise on protective materials."
          />

          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>5-Ply &amp; 7-Ply Heavy-Duty Cartons</h3>
                <p>
                  We utilize virgin, double-walled 5-ply and 7-ply corrugated cartons manufactured to withstand 35+ kg vertical crushing pressure. Books, kitchen crockery, and decorative artefacts are packed upright with tissue cushioning and room-by-room colour-coded labeling.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Virgin 80 GSM Air Bubble Wrap</h3>
                <p>
                  Every delicate glass tabletop, porcelain service set, picture frame, and smart television screen is wrapped in high-density 80 GSM air bubble wrap that absorbs highway vibrations and prevents pressure cracks during transport.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>Master Carpentry: Bed &amp; Wardrobe Dismantling</h3>
                <p>
                  Modern homes feature intricate modular wardrobes, hydraulic storage beds, and imported dining sets. Our full-time professional carpenters dismantle them systematically, bag every bolt and hinge, and assemble them precisely in your new Jammu residence.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="truck" />
              </i>
              <div>
                <h3>Dust-Proof &amp; Waterproof Stretch Film Sealing</h3>
                <p>
                  To combat highway grime, exhaust soot, and sudden Shivalik monsoon rain, upholstered sofas, recliners, and orthopaedic mattresses are completely sealed with 25-micron industrial stretch film, ensuring spotless delivery.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 9. Verified Client Testimonials */}
      <section className="section svc-sec pt-0" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Verified Testimonials"
            title="What Customers Say About Our Chandigarh to Jammu Shifting"
            lead="Real feedback from families, corporate executives, and defence personnel who relocated between Chandigarh and Jammu with Apple Logistics."
          />

          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Lt. Col. R. S. Jamwal — Satwari Cantonment, Jammu</h3>
                <p>
                  &ldquo;I was transferred from Western Command Chandimandir to Jammu Cantonment. Apple Logistics handled our complete 3 BHK household and our Royal Enfield Bullet. Their team arrived on time with all driver Aadhaar papers for military gate clearance. The truck reached Jammu right on schedule, and not a single glass item was broken. Excellent military relocation service!&rdquo;
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Anil Gupta — Gandhi Nagar, Jammu</h3>
                <p>
                  &ldquo;We relocated our family from Chandigarh Sector 35 to our home in Gandhi Nagar, Jammu. Apple Logistics provided a binding written quote with zero hidden charges. Their carpentry team dismantled our heavy hydraulic bed and reassembled it perfectly in Jammu. Their closed container truck was clean and completely waterproof. Highly recommended!&rdquo;
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Dr. Pooja Sharma — Trikuta Nagar, Jammu</h3>
                <p>
                  &ldquo;Moving our clinic assets and 2 BHK apartment from Mohali to Trikuta Nagar was made completely stress-free by Apple Logistics. Their pre-dispatch e-Way bill coordination cleared the Lakhanpur border checkpost without any delay. Their supervisor was courteous and kept us updated on GPS throughout the highway drive.&rdquo;
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section className="section svc-sec pt-0" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Got Questions?"
            title="Frequently Asked Questions: Chandigarh to Jammu Relocation"
            lead="Clear answers to common queries regarding moving charges, border clearances, military cantonments, and vehicle transport between Chandigarh and Jammu."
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

      {/* 11. Localities Covered in Jammu */}
      <section className="section svc-sec pt-0" id="localities">
        <div className="wrap">
          <SectionHead
            id="localities"
            eyebrow="Doorstep Delivery Network"
            title="Key Residential Colonies &amp; Cantonments We Cover in Jammu"
            lead="Our long-distance container trucks and local feeder shuttles deliver to every residential sector, military establishment, and commercial hub across Jammu and surrounding districts."
          />
          <ul className="loc-chips">
            <li>Gandhi Nagar</li>
            <li>Channi Himmat</li>
            <li>Trikuta Nagar</li>
            <li>Sainik Colony</li>
            <li>Greater Kailash (Jammu)</li>
            <li>Satwari Cantonment</li>
            <li>16 Corps (Nagrota)</li>
            <li>Sunjuwan Military Station</li>
            <li>Ratnuchak Military Camp</li>
            <li>Miran Sahib</li>
            <li>Talab Tillo</li>
            <li>Roop Nagar</li>
            <li>Bantalab</li>
            <li>Bahu Plaza Commercial Hub</li>
            <li>Bari Brahmana Industrial Area</li>
            <li>Kathua &amp; Lakhanpur</li>
            <li>Samba &amp; Vijaypur</li>
            <li>Raghunath Bazar (Old City)</li>
          </ul>
        </div>
      </section>

      <UpdatedNote date="2026-11-11" label="November 11, 2026" />
      <CtaBand
        title="Planning a move from Chandigarh to Jammu? Get your free quote today."
        quoteHref="#quote"
      />
    </>
  );
}
