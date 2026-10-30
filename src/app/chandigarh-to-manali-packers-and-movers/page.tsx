import type { Metadata } from 'next';
import heroImg from '@/assets/images/intercity-relocation-himachal.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/chandigarh-to-manali-packers-and-movers';
const TITLE = 'Packers and Movers Chandigarh to Manali | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Manali. Insured transit, expert hill drivers, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Chandigarh to Manali', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How much do packers and movers charge from Chandigarh to Manali?',
    a: [
      'Shifting charges from Chandigarh to Manali typically range between ₹11,500 and ₹17,500 for a 1 BHK, ₹17,500 and ₹27,500 for a 2 BHK, and ₹25,500 and ₹39,000 for a 3 BHK home. Costs include multi-layer shock-absorbing packing, master carpentry, sealed closed container transport, hill entry tolls, and all-risk transit insurance.',
    ],
  },
  {
    q: 'How long does a Chandigarh to Manali move take?',
    a: [
      'A dedicated move from Chandigarh to Manali generally takes 24 to 36 hours from initial packing to final delivery. Packing and loading in Chandigarh requires 3 to 5 hours, highway transit across the ~285 km mountain route takes 11 to 14 hours for loaded commercial trucks, and unloading with furniture setup takes 3 to 5 hours.',
    ],
  },
  {
    q: 'Is my furniture safe on the hill road?',
    a: [
      'Yes. Mountain roads feature numerous curves, gradient climbs, and surface vibrations. We wrap all furniture in 80 GSM virgin bubble wrap, 10–15mm EPE foam sheets, and corrugated edge guards. Inside our closed containers, heavy goods are immobilized with heavy-duty ratchet tie-down straps anchored to wall-mounted logistic tracks.',
    ],
  },
  {
    q: 'Do you transport cars and bikes to Manali?',
    a: [
      'Yes. We provide specialized vehicle transportation between Chandigarh and Manali. Motorcycles and scooters receive bubble wrapping, mirror cushioning, and reinforced wooden crating. Personal cars are moved inside covered hydraulic carriers with wheel chocks, preventing wear and tear on grueling mountain highway stretches.',
    ],
  },
  {
    q: 'Are goods insured during transit?',
    a: [
      'Yes. Apple Logistics provides comprehensive all-risk transit insurance for every Chandigarh to Manali relocation. This policy protects your household furnishings, commercial assets, and vehicles against accidental damage, vehicle overturning, falling rocks, or unforeseen road emergencies throughout the mountain journey with official documentation.',
    ],
  },
  {
    q: 'Can you move goods during monsoon or snowfall?',
    a: [
      'Yes, we operate year-round with strict route monitoring. During peak monsoon rains (July–August) or winter snowfall (December–February), we track real-time advisories from Himachal Traffic Police and NHAI. We schedule flexible 12 to 24-hour buffer windows to ensure transit occurs only when roads are certified safe.',
    ],
  },
  {
    q: 'Can you deliver to areas where trucks cannot reach?',
    a: [
      'Yes. Many residential lanes in Old Manali, Vashisht, Hadimba Road, and high-altitude homestay tracks are non-motorable for large trucks. We stage the container at an accessible designated hub (such as Aleo or Private Bus Stand) and transship goods using compact 4x4 pickup tempos or experienced mountain porter teams.',
    ],
  },
  {
    q: 'When should I book?',
    a: [
      'We recommend booking your Chandigarh to Manali move 2 to 3 weeks in advance. Because of the 285 km mountain haul, early booking guarantees dedicated closed-container truck allocation, experienced mountain crew scheduling, and timely coordination for Himachal commercial entry permits without tourist-season rate hikes.',
    ],
  },
];

export default function ChandigarhToManaliPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Manali move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Manali',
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
                  name: 'Manali',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Manali',
                    addressRegion: 'Himachal Pradesh',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Manali Moving Services',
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
        kicker="Himachal Mountain Highway · ~285 km via NH 205 & NH 3 Expressway"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Manali</span>
          </>
        }
        lead="Looking for verified, experienced packers and movers Chandigarh to Manali? Apple Logistics delivers insured house shifting, hotel & cafe relocation, corporate office moves, and secure car & bike transport backed by 35+ years of moving excellence. With a 4.9 Google rating across 135+ verified reviews, free on-site surveys, and binding written quotations with zero hidden fees, we ensure a seamless mountain transition. Manali ka route lamba aur pahadi hai, isliye planning aur packing alag tarah se hoti hai."
        highlights={[
          'Specialized multi-layer hill packaging & container ratchet tie-downs',
          'Experienced mountain highway drivers & sealed weatherproof closed trucks',
          'Doorstep delivery with local pickup transshipment & porter carries',
          'Comprehensive all-risk transit insurance & transparent written estimates',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Manali move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Manali."
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Mountain Route Standards</p>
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

      {/* 3. Quick Facts Box */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Relocation Parameters"
            title="Chandigarh to Manali Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, and operational parameters for relocating between the Chandigarh Tricity and the Kullu-Manali Valley."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Manali Moving Quick Facts Table
              </caption>
              <thead>
                <tr>
                  <th scope="col">Detail</th>
                  <th scope="col">Information</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Route Corridors</th>
                  <td>
                    Chandigarh (Manimajra) → Rupnagar → Kiratpur Sahib → Bilaspur / Sundernagar → Mandi → Pandoh → Aut Tunnel → Bhuntar → Kullu → Manali (NH 205 &amp; NH 3)
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~285 km (~270 to 290 km depending on exact pickup address in Tricity and destination sector in Manali)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    8–10 hours by passenger car; 11–14 hours for loaded commercial goods vehicles due to steep hill gradients, sharp hairpins, and safety speed limits
                  </td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>House shifting, office &amp; shop relocation, hotel &amp; cafe shifting, car transport, bike transport, and warehouse storage</td>
                </tr>
                <tr>
                  <th scope="row">Insurance Coverage</th>
                  <td>Comprehensive all-risk transit insurance available on all household, commercial, and vehicle shipments</td>
                </tr>
                <tr>
                  <th scope="row">Quotation &amp; Survey</th>
                  <td>Free pre-move survey (in-person across Tricity or via WhatsApp video) + itemized binding written quotation</td>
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
            eyebrow="Specialized Mountain Solutions"
            title="Our Chandigarh to Manali Moving Services"
            lead="Every relocation is meticulously tailored for long-distance mountain safety, non-motorable hill terrain, and weather variables."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting Chandigarh to Manali</AppLink>
                </h3>
                <p>
                  Comprehensive residential relocation for 1 BHK, 2 BHK, 3 BHK, and duplex kothis, featuring skilled master
                  carpentry for dismantling double beds, multi-layer shockproof packing for chinaware, and mountain porter support.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office, Shop &amp; Hotel-Cafe Shifting to Manali</AppLink>
                </h3>
                <p>
                  Specialized commercial relocation for corporate branches, boutique hotels, cafes, and homestays across Manali,
                  including delicate espresso machines, commercial bakery ovens, bar glassware, and rustic wooden dining furniture.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Chandigarh to Manali</AppLink>
                </h3>
                <p>
                  Protect your hatchback, sedan, or SUV from punishing mountain highway road debris, high-altitude engine wear, and
                  potholes by transporting it in covered hydraulic carriers equipped with wheel chocks and transit insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>
                  <AppLink href="/bike-transportation">Bike Transport Chandigarh to Manali</AppLink>
                </h3>
                <p>
                  Secure two-wheeler shifting for touring motorcycles, Royal Enfields, and scooters using heavy-density 80 GSM bubble
                  wrap, 15mm EPE foam sheets, mirror padding, and custom wooden crating to withstand long mountain vibrations.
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
                  Secure short-term and extended warehouse storage in our sanitized, 24/7 CCTV-monitored facilities across the Tricity
                  and Himachal network while your Manali lease, villa construction, or homestay renovation is being finalized.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Planning household moving along with car or bike shifting to Manali? Consolidate both under one transparent written quote.</p>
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
            eyebrow="Mountain Logistics Intelligence"
            title="Moving From Chandigarh to Manali: What You Should Know"
          />
          <p>
            <strong>Manali ka route lamba aur pahadi hai, isliye planning aur packing alag tarah se hoti hai.</strong> Shifting
            belongings across approximately 285 kilometers of elevation gain—from 321 meters in Chandigarh to over 2,050 meters in
            Manali—demands an advanced level of logistical foresight that standard plains movers cannot deliver:
          </p>
          <ul>
            <li>
              <strong>Highway Route Overview &amp; Four-Lane Tunnels:</strong> The route begins on NH 205 exiting Chandigarh via
              Kurali and Rupnagar to Kiratpur Sahib, then merges onto the modern Kiratpur-Nerchowk four-lane expressway on NH 21 / NH 3.
              This newly engineered highway bypasses historic bottleneck curves near Swarghat through scenic tunnels toward Bilaspur
              and Sundernagar. Past Mandi, the road hugs the deep Beas River gorge, traversing the engineering marvel of the 2.8 km Aut
              Tunnel before emerging into the wider Kullu Valley through Bhuntar, Raison, and Patlikuhal to Manali.
            </li>
            <li>
              <strong>Long Mountain Haul &amp; Overnight Halt Planning:</strong> While personal cars take 8 to 10 hours, heavy commercial
              container trucks require 11 to 14 hours of steady driving at regulated hill speeds (30–45 km/h). To maximize safety, we
              initiate packing and loading early in Chandigarh, dispatching trucks by 5:00 AM so the vehicle navigates the Kullu Valley
              before sunset. If loading concludes late in the evening, we schedule a secure, supervised overnight halt at our verified
              network checkpoints near Sundernagar or Mandi.
            </li>
            <li>
              <strong>Monsoon Landslides &amp; Winter Snowfall Delays:</strong> Mountain weather in Himachal Pradesh requires respect and
              vigilance. During the heavy monsoon months (July to September), the stretch between Mandi, Pandoh, and Aut is susceptible to
              flash torrents, falling rocks, and mudslides. In mid-winter (late December to February), sub-zero temperatures produce
              invisible black ice on shaded tarmac past Kullu, with heavy snow accumulation around Manali, Old Manali, and Solang Valley.
              We maintain direct communication with the Himachal Pradesh Traffic Police and NHAI control rooms, integrating flexible
              12–24 hour transit buffers into every move schedule.
            </li>
            <li>
              <strong>Narrow Lanes, Mall Road Bans &amp; Manali Vehicle Access:</strong> Distinctive areas such as Old Manali,
              Vashisht village, Clubhouse Road, and Hadimba Temple road feature narrow, steep, cobblestone paths where full-sized 14ft or
              17ft container trucks cannot turn. Furthermore, central Mall Road and the main market are strictly pedestrianized zones
              where commercial vehicles cannot enter during daytime hours. We stage our primary container at designated arterial points
              (such as Aleo, the Private Bus Stand, or Green Tax Barrier) and execute last-mile transshipment using compact 4x4 pickup
              trucks (Mahindra Bolero / Tata Ace) or experienced mountain porters.
            </li>
            <li>
              <strong>Specialized Relocation for Hotels, Cafes &amp; Homestays:</strong> Manali is northern India’s bustling tourism
              capital, with regular entrepreneur and hospitality migrations from Chandigarh and Delhi. Relocating a boutique hotel,
              cafe, or homestay requires expert handling of commercial espresso machines, industrial blenders, glass barware, heavy cast-iron
              tandoors, outdoor garden teak furniture, and antique wooden artifacts. We construct custom plywood crates lined with foam
              shock-absorbers to guarantee zero vibration fractures.
            </li>
            <li>
              <strong>Multi-Layer Cushioning for Mountain Curves &amp; Bumps:</strong> Over 150 kilometers of winding curves between
              Kiratpur and Manali subject truck cargo to relentless lateral G-forces and road vibrations. Unpadded furniture panels can
              rub against each other, causing surface abrasions and joint looseness. We apply high-density 80 GSM virgin bubble wrap,
              15mm EPE foam sheets, reinforced corrugated corner angles, and internal logistic ratchet tie-downs inside closed metal
              containers to ensure complete cargo immobility.
            </li>
          </ul>
        </div>
      </section>

      {/* 6. Process Section: H2 */}
      <section className="section svc-sec pt-0" id="process">
        <div className="wrap">
          <SectionHead
            id="process"
            eyebrow="Systematic Hill Methodology"
            title="How Your Chandigarh to Manali Move Works"
            lead="Our disciplined 4-step relocation protocol guarantees complete transparency, total asset safety, and zero stress."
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
                  Submit your item inventory online, share a video walkthrough on WhatsApp, or book a free physical pre-move survey at
                  your home or commercial property anywhere in Chandigarh, Mohali, or Panchkula.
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
                  Our mountain logistics coordinator inspects your destination road accessibility in Manali, books a dedicated
                  weatherproof closed-container truck, arranges transshipment pickups if needed, and sets a dispatch schedule.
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
                  Our experienced crew dismantles modular furniture, packs with 5-layer shockproof materials, locks items with heavy-duty
                  ratchet straps, and transits across NH 3 under 24/7 GPS tracking and all-risk transit insurance.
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
                  We safely deliver to your doorstep in Manali (including steep hill carries and local transshipment), reassemble your
                  double beds and wardrobes, position major appliances, and remove all packing carton debris.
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
            eyebrow="Fair &amp; Transparent Pricing"
            title="Chandigarh to Manali Packers and Movers Charges"
            lead="Our moving rates are calculated scientifically based on household volume, vehicle specifications, packing materials, and destination approach."
          />
          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Volume of Goods (BHK Size &amp; Tonnage)</h3>
                <p>
                  A compact 1 BHK requires a 14ft closed container or Tata Ace, whereas an expansive 3 or 4 BHK family kothi or cafe
                  requires a 17ft or 19ft high-cube truck and an enlarged crew of trained carpenters and mountain loaders.
                </p>
              </li>
              <li>
                <h3>Manali Destination Approach &amp; Transshipment</h3>
                <p>
                  Properties along the broad National Highway near Rangri or Aleo have direct truck access. If your residence or homestay
                  is situated on narrow slopes in Old Manali, Vashisht, or Hadimba Road, local pickup transshipment or porter carries are
                  itemized transparently.
                </p>
              </li>
              <li>
                <h3>Packing Material Specifications</h3>
                <p>
                  Long-haul mountain journeys demand superior materials: high-burst 5-ply cartons, virgin 80 GSM bubble wrap, and EPE foam
                  padding. Custom wooden crating for televisions, espresso machines, and glass dining tops is clearly itemized.
                </p>
              </li>
              <li>
                <h3>Tolls &amp; Commercial Border Clearances</h3>
                <p>
                  The route crosses multiple toll plazas along the Kiratpur-Nerchowk expressway, the Bilaspur bypass, and the Manali Green
                  Tax barrier. All highway tolls and Himachal Pradesh commercial vehicle permits are fully included in our written quote.
                </p>
              </li>
              <li>
                <h3>Peak Tourist Season &amp; Seasonal Demand</h3>
                <p>
                  During peak tourist windows (May–June summer holidays, autumn Kullu Dussehra, and December–January snowfall holidays),
                  highway traffic surges and local hill tempo availability tightens. Booking 2 to 3 weeks ahead locks in standard rates.
                </p>
              </li>
              <li>
                <h3>Comprehensive Transit Insurance</h3>
                <p>
                  All-risk transit insurance protecting your valuable assets against accidental road hazards and mountain landslides is
                  quoted transparently at standard declared-value nominal rates.
                </p>
              </li>
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside-manali">
              <h3 id="cost-aside-manali">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or send a room walkthrough video on WhatsApp. We provide a binding written quotation with zero
                hidden charges.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Manali.')}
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
                Chandigarh to Manali Relocation Rate Card (Estimated Price Ranges)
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
                  <td>2–3 loaders, 14ft container / Tata Ace</td>
                  <td>₹11,500 – ₹17,500</td>
                  <td>24–36 hours</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment / Cottage</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹17,500 – ₹27,500</td>
                  <td>24–48 hours</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home / Villa</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹25,500 – ₹39,000</td>
                  <td>36–48 hours</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Kothi / Hotel / Cafe</th>
                  <td>6–8 movers, 2 carpenters, two 17ft trucks</td>
                  <td>₹37,000 – ₹55,000+</td>
                  <td>Dedicated 2–3 days planned move</td>
                </tr>
                <tr>
                  <th scope="row">Car Transport (Enclosed Carrier)</th>
                  <td>Hydraulic covered multi-car carrier with wheel chocks</td>
                  <td>₹8,000 – ₹14,000</td>
                  <td>2–3 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Bike Shifting (Crated Two-Wheeler)</th>
                  <td>Bubble wrap, foam sheets, reinforced wooden crate</td>
                  <td>₹3,500 – ₹6,500</td>
                  <td>1–2 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Shared / Part Load (Consolidated)</th>
                  <td>Partitioned closed container with individual inventory tagging</td>
                  <td>₹6,500 – ₹12,000</td>
                  <td>3–5 days consolidation schedule</td>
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
            title="Packing Materials We Use"
          />
          <p>
            Standard cardboard cartons and basic plastic wrap are insufficient for the heavy centrifugal forces and vibrations of a
            285 km mountain highway haul. We wrap and secure your personal belongings with industrial-grade materials:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              audio systems, bone china, kitchen appliances, and delicate glassware to neutralize highway vibrations.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Fitted directly between polished wooden wardrobe panels, dining
              tables, and lacquer furniture to prevent abrasive friction during mountain hairpins.
            </li>
            <li>
              <strong>Heavy-Gauge Waterproof Stretch Film:</strong> Upholstered sofas, memory-foam mattresses, and armchairs are encased
              in 3 layers of puncture-resistant film to protect against mountain fog, sudden rain, and road dust.
            </li>
            <li>
              <strong>High-Burst 5-Ply &amp; 7-Ply Corrugated Cartons:</strong> Heavy-duty virgin kraft paper boxes in varying dimensions
              for safe containment of books, cookware, heavy winter garments, and home decor.
            </li>
            <li>
              <strong>Custom Reinforced Wooden Crates:</strong> Built on-demand for commercial coffee machines, bakery ovens, glass tabletops,
              chandeliers, and sacred marble mandirs, fitted with interior foam shock-dampeners.
            </li>
            <li>
              <strong>Corrugated Edge &amp; Corner Protectors:</strong> L-shaped thick cardboard corner guards strapped over all table
              corners and dresser edges to prevent transit impact chipping.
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
            title="Why Choose Apple Logistics for Chandigarh to Manali"
            lead="We combine three decades of mountain logistics experience with certified container fleets to guarantee total peace of mind."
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
                  Official 15-digit GSTIN (04AZYPV2041B1ZC) with formal tax invoices fully eligible for government, corporate, and PSU
                  relocation reimbursement claims.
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
                  Legitimate marine transit insurance policies safeguarding your household furnishings, commercial stock, and vehicles
                  against accidental highway hazards.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Trained Hill Route Crew</h3>
                <p>
                  Experienced mountain drivers and skilled master carpenters who expertly navigate steep gradients, dismantle modular
                  beds, and manage mountain staircase carries.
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
                  eliminate shifting on hairpin bends.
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
                  Continuous satellite tracking and dedicated move coordination via phone and WhatsApp throughout your Chandigarh to
                  Manali mountain journey.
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
            title="Moving Checklist: Chandigarh to Manali"
          />
          <p>
            Relocating across 285 kilometers of mountain highway requires disciplined preparation. Follow this practical checklist
            for a stress-free transition:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 2 to 3 Weeks in Advance:</strong> Given the long haul and mountain truck scheduling, advance reservation
              ensures priority container vehicle allocation and avoids peak holiday vehicle shortages.
            </li>
            <li>
              <strong>Check Real-Time Weather &amp; Road Status:</strong> Monitor highway advisories from Himachal Traffic Police and
              NHAI regarding the Kiratpur-Nerchowk expressway, Pandoh bypass, and Kullu valley river conditions.
            </li>
            <li>
              <strong>Verify Manali Destination Vehicle Permissions:</strong> Ascertain whether your destination address in Old Manali,
              Vashisht, or Hadimba Road allows 14ft/17ft trucks, or if local small pickup transshipment will be required.
            </li>
            <li>
              <strong>Label Cartons Room-Wise with Waterproof Markers:</strong> Clearly mark each box (e.g., Master Bed, Kitchen, Living
              Room, Fragile Glass) to streamline systematic room-by-room unloading in Manali.
            </li>
            <li>
              <strong>Keep Personal Valuables, IDs &amp; Woollens With You:</strong> Carry cash, jewelry, laptops, property documents,
              daily medications, and immediate warm clothing in your personal car rather than the moving truck.
            </li>
            <li>
              <strong>Prepare Appliances for Mountain Transit:</strong> Defrost your refrigerator 24 hours prior to prevent internal water
              leakage, drain washing machine hoses, and secure washing machine transit drum bolts.
            </li>
            <li>
              <strong>Plan Winter Heating &amp; Heavy Weather Gear Separately:</strong> If moving in winter, keep oil radiators, electric
              room heaters, heavy thermal duvets, and gas geyser fittings in clearly marked &ldquo;Open First&rdquo; priority cartons.
            </li>
            <li>
              <strong>Perform a Final Premise Inspection Before Departure:</strong> Inspect every closet, balcony, and storage cabinet
              in your Chandigarh residence alongside our supervisor before the container doors are locked and security-sealed.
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
            Apple Logistics operates an extensive intercity network across northern India and the Himachal mountain corridor. Explore
            our localized relocation resources and branch network:
          </p>
          <ul>
            <li>
              <AppLink href="/chandigarh-to-shimla-packers-and-movers">Packers and Movers Chandigarh to Shimla</AppLink> — Detailed route
              guide, elevation specifics, Cart Road transshipment, and pricing for the 115 km Shivalik highway corridor.
            </li>
            <li>
              <AppLink href="/shimla">Packers and Movers in Shimla</AppLink> — Local shifting, porter logistics, and municipal entry rules
              across Shimla, Sanjauli, Chotta Shimla, and Summer Hill.
            </li>
            <li>
              <AppLink href="/dharmshala">Packers and Movers in Dharmshala</AppLink> — Specialized household and commercial shifting across
              Kangra valley, McLeod Ganj, and surrounding hill areas.
            </li>
            <li>
              <AppLink href="/palampur">Packers and Movers in Palampur</AppLink> — Reliable tea-city residential moves, tea-estate villa
              relocations, and vehicle transportation.
            </li>
            <li>
              <AppLink href="/branches">Our Branch Offices Network</AppLink> — View our permanent operating hubs across Chandigarh,
              Dhakoli (Zirakpur), and Rampur Bushahr.
            </li>
            <li>
              <AppLink href="/location">All Service Locations</AppLink> — Complete coverage spanning 20+ major cities and towns across
              Punjab, Haryana, Chandigarh Tricity, and Himachal Pradesh.
            </li>
            <li>
              <AppLink href="https://www.applelogisticspackers.in/">Apple Logistics Packers and Movers</AppLink> — Visit our main portal to
              learn more about our 35+ years of verified moving excellence.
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
            title="Real Customer Reviews on Manali Moves"
            lead="Read genuine testimonials from families, hotel owners, and professionals who relocated from Chandigarh to Manali."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Amit Singla — 2 BHK Apartment &amp; Royal Enfield Move</h3>
                <p>
                  &ldquo;Shifted our 2 BHK apartment from Sector 21 Chandigarh to Aleo, Manali along with my Royal Enfield. The team was
                  superb—packed every item with multiple layers, delivered on schedule through the new expressway, and not a single
                  scratch on the bike or furniture.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Neha Thakur — Cafe &amp; Homestay Setup in Old Manali</h3>
                <p>
                  &ldquo;We relocated commercial kitchen equipment, espresso machines, and delicate glassware for our new cafe in Old
                  Manali. Apple Logistics coordinated small pickup transshipment smoothly up the narrow road. Honest pricing and very
                  professional staff.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Rajeshwar Verma — Household &amp; SUV Transport to Kullu Valley</h3>
                <p>
                  &ldquo;Outstanding experience from start to finish. The written estimate was completely transparent with zero hidden
                  costs, our car was safely moved on an enclosed carrier, and household items arrived safely in perfect shape.&rdquo;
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
            title="Chandigarh to Manali Packers and Movers FAQs"
            lead="Have questions about relocating from Chandigarh to Manali? Here are direct answers to our most frequent customer inquiries."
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
              Ready for a Safe Mountain Move? Get Your Free Chandigarh to Manali Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are shifting an entire household kothi, a holiday apartment, a boutique cafe, or personal vehicles to
              Manali, Apple Logistics guarantees damage-free mountain transit, verified transit insurance, and honest pricing.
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
                <strong>Regional Himachal Network:</strong> Explore our mountain corridor via{' '}
                <AppLink href="/chandigarh-to-shimla-packers-and-movers" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Chandigarh to Shimla Movers
                </AppLink>{' '}
                and view our full operational coverage across{' '}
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
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Manali.')}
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

      <CtaBand title="Moving from Chandigarh to Manali? Get a free quote" quoteHref="#quote" />
    </>
  );
}
