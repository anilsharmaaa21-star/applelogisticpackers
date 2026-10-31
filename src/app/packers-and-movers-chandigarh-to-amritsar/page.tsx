import type { Metadata } from 'next';
import heroImg from '@/assets/images/moving-truck-loading.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/packers-and-movers-chandigarh-to-amritsar';
const TITLE = 'Packers and Movers Chandigarh to Amritsar | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Amritsar. Insured transit, same-day delivery, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Chandigarh to Amritsar', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'What are the packers and movers charges from Chandigarh to Amritsar?',
    a: [
      'Relocation charges from Chandigarh to Amritsar typically range between ₹8,500 and ₹13,500 for a 1 BHK, ₹13,500 and ₹19,500 for a 2 BHK, and ₹18,500 and ₹27,500 for a 3 BHK home. Costs include premium multi-layer packing materials, master carpentry for dismantling, sealed closed container freight, highway toll clearances on NH 344A and NH 44, and all-risk transit insurance.',
    ],
  },
  {
    q: 'Can you deliver household goods from Chandigarh to Amritsar on the same day?',
    a: [
      'Yes. The highway distance between Chandigarh and Amritsar is approximately 228 km. When our team starts packing and loading early in the morning (around 7:30 AM to 8:30 AM) in Chandigarh Tricity, the container truck is dispatched before noon and reaches Amritsar by 4:00 PM to 6:00 PM, allowing complete same-day unloading and basic furniture reassembly.',
    ],
  },
  {
    q: 'What highway route is taken and what is the exact distance?',
    a: [
      'The primary commercial route spans ~225 to 235 km departing Chandigarh via Kharar on the 4-lane NH 344A expressway through Morinda, Nawanshahr, and Phagwara, merging directly into the 6-lane NH 44 Grand Trunk Road through the Jalandhar bypass, Kartarpur, Beas River Bridge, and Jandiala Guru into Amritsar Golden Gate. Loaded trucks comfortably cover this stretch in 6 to 8 hours.',
    ],
  },
  {
    q: 'How do you handle delivery in Old Walled City areas of Amritsar like Hall Gate or near Golden Temple?',
    a: [
      'Historic areas within the 12 gates of Old Amritsar (such as Hall Bazaar, Katra Jaimal Singh, Guru Bazaar, and Chowk Passian) have strict daylight commercial vehicle restrictions (8:00 AM to 9:00 PM) and narrow cobblestone lanes. We stage our primary container at designated perimeter hubs (near Rambagh, Ghee Mandi, or outside Hall Gate) and transship goods into compact local three-wheelers or mini-tempos (Tata Ace) with experienced manual carrying crews.',
    ],
  },
  {
    q: 'Do you transport cars and two-wheelers between Chandigarh and Amritsar?',
    a: [
      'Yes. We provide specialized vehicle transportation between Chandigarh and Amritsar. Two-wheelers receive multi-layer bubble wrap, foam handlebar padding, mirror crating, and transport in dedicated closed carriers (₹2,200 to ₹4,200). Personal cars are loaded on hydraulic carriers fitted with wheel chocks and marine insurance (₹5,500 to ₹9,500), avoiding 230 km of highway wear-and-tear.',
    ],
  },
  {
    q: 'Are my household goods insured during transit from Chandigarh to Amritsar?',
    a: [
      'Yes. Apple Logistics provides comprehensive all-risk transit insurance for every move between Chandigarh and Amritsar. This policy protects your household goods, commercial fixtures, and vehicles against accidental road collision, vehicle overturning, fire, or theft during highway transit with complete digital policy documentation.',
    ],
  },
  {
    q: 'Can you deliver household goods into Amritsar Cantonment or Khasa Military Station?',
    a: [
      'Yes. We regularly handle defence personnel transfers to and from Amritsar Cantt, Khasa Military Station, and BSF headquarters. Our drivers carry government-verified identity documents, commercial vehicle fitness papers, and itemized military packing lists (DA / bilty documentation) for seamless military police gate entry clearance.',
    ],
  },
  {
    q: 'How far in advance should I book my move from Chandigarh to Amritsar?',
    a: [
      'We recommend booking your Chandigarh to Amritsar relocation 5 to 7 days in advance. For month-end dates, long weekends, or festival periods like Gurpurab, Diwali, or Baisakhi, reserving 1 to 2 weeks early guarantees your preferred closed container vehicle, dedicated crew timing, and same-day delivery slots without rush premiums.',
    ],
  },
];

export default function ChandigarhToAmritsarPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Amritsar move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Amritsar',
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
                  name: 'Amritsar',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Amritsar',
                    addressRegion: 'Punjab',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Amritsar Moving Services',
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
        kicker="Direct Punjab Expressway Route · ~228 km via NH 344A & NH 44 GT Road"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Amritsar</span>
          </>
        }
        lead="Planning a move between the City Beautiful and the Holy City of Amritsar? Apple Logistics provides guaranteed same-day house shifting, corporate office relocation, and enclosed car & bike transport backed by 35+ years of verified relocation excellence. With a 4.9 Google rating across 135+ verified customer reviews, transparent written quotations, and zero hidden charges, we ensure your household goods arrive in pristine condition. Chandigarh se Amritsar ka safar fast GT Road corridor par hota hai, lekin Walled City aur Cantonment ke alag niyam hone ke karan timing aur local vehicle planning sabse ahem hai."
        highlights={[
          'Guaranteed same-day doorstep delivery across Amritsar on morning dispatches',
          'Specialized transshipment for Walled City lanes (Hall Gate, Katra Jaimal Singh)',
          'Defence transfer clearance for Amritsar Cantonment & Khasa Military Station',
          'All-risk transit insurance, sealed weatherproof trucks & binding written quotes',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Amritsar move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Amritsar."
        defaultFrom="Chandigarh"
        defaultTo="Amritsar"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Punjab Highway Standards</p>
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
            title="Chandigarh to Amritsar Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, toll plazas, and operational transit parameters for shifting between Chandigarh Tricity and Amritsar."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Amritsar Moving Quick Facts Table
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
                    Chandigarh (Manimajra / Sector 39) → Kharar → Morinda / Nawanshahr (NH 344A Expressway) → Phagwara → Jalandhar bypass (Rama Mandi) → Kartarpur → Beas River Bridge → Jandiala Guru → Amritsar Golden Gate (NH 44 / Grand Trunk Road)
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~225–235 km (~228 km from Manimajra head office to Amritsar Ranjit Avenue / GT Road)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    4 to 5 hours by private car; 6 to 8 hours for loaded commercial goods trucks (closed metal containers) accounting for highway speed limits, toll plazas, and city traffic
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transit Delivery Timeline</th>
                  <td>
                    <strong>Same-Day Delivery Guaranteed:</strong> Morning loading in Chandigarh Tricity (completed by 10:00 AM) arrives in Amritsar between 4:00 PM and 6:00 PM for same-day unloading and basic bed reassembly
                  </td>
                </tr>
                <tr>
                  <th scope="row">Toll Plazas on Route</th>
                  <td>Behram Toll Plaza (NH 344A), Dhilwan Toll Plaza (near Beas River on NH 44), and Nijjerpura Toll Plaza (Jandiala Guru) — all tolls included in our written quote</td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>1/2/3/4 BHK house shifting, corporate office relocation, retail showroom shifting, car carrier, bike transport, and short/long-term storage</td>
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
            eyebrow="Specialized Route Capabilities"
            title="Our Chandigarh to Amritsar Moving Services"
            lead="Every relocation is custom-planned for high-speed highway protection, Amritsar city entry rules, and punctual doorstep setup."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting Chandigarh to Amritsar</AppLink>
                </h3>
                <p>
                  Comprehensive residential moving for 1 BHK, 2 BHK, 3 BHK, and luxury duplex kothis, featuring skilled master
                  carpentry for dismantling hydraulic beds, multi-layer shockproof packing for bone china, and same-day unloading.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office, Commercial &amp; Retail Shifting</AppLink>
                </h3>
                <p>
                  Professional corporate relocation for IT companies, bank branches, educational centers, and retail showrooms to
                  Ranjit Avenue, Mall Road, and Court Road, planned over weekends for zero workday business downtime.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Chandigarh to Amritsar</AppLink>
                </h3>
                <p>
                  Avoid driving 230 km through heavy highway truck traffic and toll queues by moving your hatchback, sedan, or SUV inside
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
                  <AppLink href="/bike-transportation">Bike Transport Chandigarh to Amritsar</AppLink>
                </h3>
                <p>
                  Secure two-wheeler transport for Royal Enfields, commuter scooters, and sports motorcycles using virgin 80 GSM bubble
                  wrap, 15mm EPE foam sheets, mirror padding, and custom wooden crating to prevent road vibration scratches.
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
                  Sanitized, 24/7 CCTV-monitored short-term and extended warehouse storage in the Tricity and Punjab network while your
                  Amritsar bungalow renovation, society lease agreement, or property possession is being finalized.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Planning household moving along with your car or motorcycle to Amritsar? Consolidate both under one transparent written quote.</p>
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
            title="Moving From Chandigarh to Amritsar: Ground Realities &amp; Local Logistics"
          />
          <p>
            <strong>Chandigarh se Amritsar ka safar fast GT Road corridor par hota hai, lekin Walled City aur Cantonment ke alag niyam hone ke karan timing aur local vehicle planning sabse ahem hai.</strong>{' '}
            Relocating household goods between the capital Tricity and Amritsar across 228 kilometers of national highway is
            technically straightforward, yet local city regulations dictate whether your move is smooth or stressful:
          </p>
          <ul>
            <li>
              <strong>Highway Corridor Infrastructure &amp; Toll Gates:</strong> Leaving Chandigarh, our container trucks take the modern
              four-lane NH 344A expressway via Kharar, bypassing Morinda and connecting through Nawanshahr to Phagwara. At Phagwara, the
              freight merges onto the six-lane National Highway 44 (the iconic Grand Trunk Road), crossing the Jalandhar bypass at Rama
              Mandi, traversing the historic town of Kartarpur, crossing the sacred Beas River over the long bridge, and continuing past
              Jandiala Guru to reach Amritsar’s Golden Gate. The route crosses three toll plazas: Behram, Dhilwan, and Nijjerpura. All toll
              fees are bundled transparently into our written quote.
            </li>
            <li>
              <strong>Walled City Restrictions (Old Amritsar &amp; Golden Temple Area):</strong> Historic neighborhoods situated within
              the 12 historic gates of Amritsar—such as Hall Bazaar, Katra Jaimal Singh, Guru Bazaar, Chowk Passian, Lohgarh, and Ghee
              Mandi—feature dense pedestrian footfalls, electric rickshaws, and narrow centuries-old streetscapes. The Amritsar Traffic
              Police enforce a strict prohibition on medium and heavy commercial trucks entering the Walled City between 8:00 AM and
              9:00 PM. For clients relocating into these heritage sectors, we stage our large container truck at designated exterior
              clearance hubs (such as Rambagh or outside Hall Gate) and execute final delivery using compact three-wheelers (Piaggio Ape) or
              mini-tempos (Tata Ace / Chota Hathi) paired with experienced head-load porter crews.
            </li>
            <li>
              <strong>Modern Townships &amp; Gated Societies (Ranjit Avenue &amp; Airport Road):</strong> Modern residential and
              commercial hubs—such as Ranjit Avenue (Blocks A, B, and C), Green Avenue, Lawrence Road, Basant Avenue, Mall Road, Majitha
              Road, and premium high-rise developments along Amritsar Airport Road (Rajasansi) and the Outer Bypass—offer broad, multi-lane
              approaches with effortless container truck access. However, many gated societies and commercial plazas enforce mandatory
              advance gate security passes, dedicated service elevator booking, and quiet afternoon windows (2:00 PM to 4:00 PM) where
              heavy moving noise is restricted. Our move coordinator handles all society paperwork in advance to prevent entry friction.
            </li>
            <li>
              <strong>Amritsar Cantonment &amp; Khasa Military Station Clearances:</strong> Amritsar is a vital border military hub. For
              defence families and officers being transferred to or from Amritsar Cantonment, Khasa Cantt, or the BSF Frontier
              headquarters on GT Road, strict security entry passes are required at military police check-posts. Our drivers arrive with
              verified Aadhaar credentials, vehicle commercial fitness and emission certificates, and an official consignment packing note
              (bilty / LR copy) compliant with Army Daily Allowance (DA) and transfer reimbursement standards.
            </li>
            <li>
              <strong>Religious &amp; Tourism Congestion Around Golden Gate &amp; ISBT:</strong> The entry corridor at Golden Gate,
              Bhandari Bridge, and the elevated highway section passing near the Inter-State Bus Terminus (ISBT) and railway station
              experience massive traffic bottlenecks during weekends and major religious festivals (Shri Guru Ram Das Ji Gurpurab,
              Diwali, and Baisakhi). We time our departures from Chandigarh at 7:30 AM so our trucks cross the Beas River and enter
              Amritsar before the evening pilgrimage traffic peaks.
            </li>
            <li>
              <strong>Seasonal Weather Precautions (Summer Heat &amp; Winter Fog):</strong> The central Punjab plains endure extreme
              summer heat from May to June, with ambient temperatures surpassing 43°C. Sensitive electronics, memory-foam mattresses, and
              lacquered dining furniture require thermal bubble insulation to avoid blistering or glue softening inside metal truck bodies.
              In mid-winter (late December to January), dense agricultural smog and low-visibility morning fog (dhundh) frequently cover
              the Jalandhar-Beas-Amritsar highway corridor. We equip all vehicles with high-intensity yellow fog lights and avoid late-night
              highway driving to guarantee safety.
            </li>
            <li>
              <strong>High-Speed Cargo Stability in Closed Carriers:</strong> While mountain routes create lateral centrifugal stresses,
              long-distance four-lane highways produce continuous vertical vibrations and high-speed emergency braking hazards. An
              unsecured stack inside a truck can shift violently during sudden highway stops. We utilize sealed, all-weather metal
              container trucks equipped with interior logistic tracks and ratcheting tie-down straps, ensuring zero cargo shifting from
              origin to destination.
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
            title="How Your Chandigarh to Amritsar Move Works"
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
                  Our logistics manager reviews destination accessibility in Amritsar (Walled City transshipment vs. Ranjit Avenue),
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
                  We arrive in Amritsar on the same afternoon, safely unload and place goods into designated rooms, reassemble your double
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
            title="Chandigarh to Amritsar Packers and Movers Charges"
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
                <h3>Amritsar Delivery Location &amp; Transshipment</h3>
                <p>
                  Direct highway access in Ranjit Avenue, Green Avenue, or Cantonment incurs standard pricing. Deliveries inside the Walled
                  City (Hall Gate, Katra Jaimal Singh) requiring small tempo transshipment or porter carries are itemized transparently.
                </p>
              </li>
              <li>
                <h3>Packaging Material Grade</h3>
                <p>
                  High-speed GT Road travel requires certified 5-ply cartons, virgin 80 GSM bubble wrap, and EPE foam sheets. Custom wooden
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
                <h3>Moving Date &amp; Festival Demand</h3>
                <p>
                  Scheduling your move during month-ends, festival holidays (Diwali, Gurpurab), or long weekends experiences high fleet
                  demand. Booking 5 to 7 days in advance locks in competitive standard pricing.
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
            <aside className="quote-card" aria-labelledby="cost-aside-amritsar">
              <h3 id="cost-aside-amritsar">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or share an inventory video on WhatsApp. We provide an all-inclusive binding written quotation
                with zero hidden fees.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Amritsar.')}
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
                Chandigarh to Amritsar Relocation Rate Card (Actual Price Ranges)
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
                  <th scope="row">1 BHK Flat / Studio / Small Shop</th>
                  <td>2–3 loaders, 14ft closed container / Tata Ace</td>
                  <td>₹8,500 – ₹13,500</td>
                  <td>Same-day delivery (6–8 hours)</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment / Builder Floor</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹13,500 – ₹19,500</td>
                  <td>Same-day delivery (7–9 hours)</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home / Kothi</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹18,500 – ₹27,500</td>
                  <td>Same-day or next-morning delivery</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Villa / Penthouse</th>
                  <td>6–8 movers, 2 carpenters, two 17ft trucks</td>
                  <td>₹26,000 – ₹38,000</td>
                  <td>Dedicated 1–2 days planned relocation</td>
                </tr>
                <tr>
                  <th scope="row">Car Transport (Enclosed Carrier)</th>
                  <td>Hydraulic covered multi-car carrier with wheel chocks</td>
                  <td>₹5,500 – ₹9,500</td>
                  <td>1–2 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Bike Shifting (Crated Two-Wheeler)</th>
                  <td>Bubble wrap, foam sheets, reinforced wooden crate</td>
                  <td>₹2,200 – ₹4,200</td>
                  <td>Same-day or next-day delivery</td>
                </tr>
                <tr>
                  <th scope="row">Shared / Part Load (Consolidated)</th>
                  <td>Partitioned closed container with barcode inventory</td>
                  <td>₹4,500 – ₹8,500</td>
                  <td>2–3 days consolidation schedule</td>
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
            title="Packing Materials We Use for Chandigarh to Amritsar Moves"
          />
          <p>
            High-speed travel on national highways subjects personal household goods to sustained road vibration and sudden braking
            forces. We protect your goods with industrial-grade packaging materials:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              audio units, bone china dinner sets, glass center tables, and decorative mirrors to absorb highway transit shocks.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Placed between polished wooden dining chairs, wardrobe panels,
              and lacquered bed headboards to eliminate friction abrasions on the road.
            </li>
            <li>
              <strong>Heavy-Gauge Moisture-Proof Stretch Film:</strong> Upholstered sofas, memory-foam mattresses, and fabric headboards
              are encased in 3 layers of puncture-resistant film to seal out summer dust, rain, and highway exhaust soot.
            </li>
            <li>
              <strong>High-Burst 5-Ply &amp; 7-Ply Corrugated Cartons:</strong> Certified virgin kraft cardboard boxes in multiple sizes
              for secure containment of books, kitchen cookware, heavy clothing, and glassware.
            </li>
            <li>
              <strong>Custom Reinforced Wooden Crates:</strong> Built on-demand for sacred marble mandirs, glass display units, chandeliers,
              and expensive electronics, fitted with interior foam shock-dampeners.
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
            title="Why Choose Apple Logistics for Chandigarh to Amritsar Relocation"
            lead="We combine three decades of Punjab logistics expertise with certified container fleets to deliver complete peace of mind."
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
                  Live satellite tracking and dedicated move coordination via phone and WhatsApp throughout your Chandigarh to Amritsar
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
            title="Moving Checklist: Chandigarh to Amritsar"
          />
          <p>
            Relocating between Chandigarh and Amritsar requires systematic preparation for a completely stress-free transition:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 5 to 7 Days in Advance:</strong> Securing your move early guarantees closed container truck allocation,
              experienced crew scheduling, and preferred early-morning loading slots for same-day delivery.
            </li>
            <li>
              <strong>Verify Amritsar Delivery Address Accessibility:</strong> Check whether your home is located in the Walled City
              (requiring small tempo transshipment) or in modern townships like Ranjit Avenue (with direct container truck access).
            </li>
            <li>
              <strong>Obtain Gated Society Gate Passes:</strong> If shifting to an apartment on Airport Road or Basant Avenue, inform the
              resident welfare society (RWA) in advance to reserve the service elevator and clear gate entry passes.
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
              <strong>Prepare Defence Transfer Documentation:</strong> If moving into Amritsar Cantt or Khasa, ensure your posting orders
              and identity documents match the packing inventory declaration for quick military police gate clearance.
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
            Apple Logistics operates an expansive logistics network across Punjab, Chandigarh Tricity, Himachal Pradesh, and Jammu
            &amp; Kashmir. Explore our regional moving resources and location guides:
          </p>
          <ul>
            <li>
              <AppLink href="/ramgarh-jalandhar">Packers and Movers in Jalandhar</AppLink> — Local moving, corporate relocation, and
              industrial goods transport connecting the Grand Trunk road corridor.
            </li>
            <li>
              <AppLink href="/ludhiana">Packers and Movers in Ludhiana</AppLink> — Industrial machinery moving, household shifting, and
              corporate relocations across Punjab&apos;s industrial hub.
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
              <AppLink href="/chandigarh-to-jammu-packers-and-movers">Packers and Movers Chandigarh to Jammu</AppLink> — Complete interstate
              relocation guide covering the 350 km highway corridor, Lakhanpur border, and defence moves.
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
            title="Real Customer Reviews on Amritsar Moves"
            lead="Read genuine reviews from families, defence personnel, and professionals who relocated between Chandigarh and Amritsar."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Gurpreet Singh Sandhu — 3 BHK House Shifting</h3>
                <p>
                  &ldquo;Shifted our entire 3 BHK home from Sector 38 Chandigarh to Ranjit Avenue, Amritsar. The crew started at 8:00 AM,
                  packed every piece of furniture with heavy-duty bubble wrap and foam, and by 5:30 PM the truck was already at our new
                  home in Amritsar. Same-day delivery with zero scratches! Truly professional.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Harpreet Kaur Sodhi — 2 BHK Apartment &amp; Honda Activa Move</h3>
                <p>
                  &ldquo;We relocated from Mohali Phase 5 to Green Avenue, Amritsar along with our scooter. The team was extremely
                  courteous and skilled. My Activa was packed with thick bubble sheets and crated, while our crockery arrived completely
                  intact. Transparent pricing with no hidden charges.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Colonel S. S. Brar — Defence Household &amp; Car Shifting</h3>
                <p>
                  &ldquo;Transferred from Chandigarh Cantt to Amritsar Cantonment. Apple Logistics handled all military gate paperwork,
                  provided proper GST bilty for reimbursement, and delivered our sedan on an enclosed carrier without a speck of dust.
                  Highly dependable movers.&rdquo;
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
            title="Chandigarh to Amritsar Packers and Movers FAQs"
            lead="Got questions about moving from Chandigarh to Amritsar? Here are direct answers to our most frequent customer inquiries."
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
              Ready for a Smooth Move? Get Your Free Chandigarh to Amritsar Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are relocating an entire family kothi, a modern apartment, corporate offices, defence quarters, or your
              personal car to Amritsar, Apple Logistics guarantees damage-free transit, verified all-risk insurance, and 100% transparent
              pricing.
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
                <strong>Regional Punjab Network:</strong> Discover our regional routes including{' '}
                <AppLink href="/ramgarh-jalandhar" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers in Jalandhar
                </AppLink>{' '}
                and{' '}
                <AppLink href="/ludhiana" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers in Ludhiana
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
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Amritsar.')}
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

      <CtaBand title="Moving from Chandigarh to Amritsar? Get a free quote" quoteHref="#quote" />
    </>
  );
}
