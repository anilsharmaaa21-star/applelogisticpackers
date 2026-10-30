import type { Metadata } from 'next';
import photo from '@/assets/images/locations/ludhiana.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/ludhiana';
const TITLE = 'Packers and Movers in Ludhiana | Apple Logistics';
const DESCRIPTION =
  'Insured house shifting, office relocation and car & bike transport in Ludhiana. Free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Ludhiana', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How do I choose the best packers and movers in Ludhiana?',
    a: [
      'Choose verified moving companies with a registered physical office, valid 15-digit GSTIN, full-time trained moving staff, and verifiable customer reviews. Always insist on an itemized, written pre-move quotation specifying packing supplies, master carpentry, and vehicle freight, rather than relying on unverified verbal phone quotes.',
    ],
  },
  {
    q: 'How much do packers and movers in Ludhiana charge?',
    a: [
      'Local shifting in Ludhiana typically costs between ₹3,200 and ₹6,500 for a 1 BHK, ₹6,500 to ₹12,000 for a 2 BHK, and ₹10,500 to ₹18,000 for a 3 BHK home. Intercity moves to Chandigarh, Mohali, or Delhi vary based on transit distance, toll taxes, and dedicated container truck sizing.',
    ],
  },
  {
    q: 'When should I book my move in Ludhiana?',
    a: [
      'It is advisable to book your relocation 1 to 2 weeks in advance, especially for month-ends, weekend dates, or the autumn festival hosiery rush. Early booking secures your preferred morning dispatch window, guarantees our master carpentry crew, and allows sufficient time for society service lift reservations.',
    ],
  },
  {
    q: 'Are goods insured during transit from Ludhiana?',
    a: [
      'Yes. Apple Logistics provides comprehensive all-risk transit insurance for intercity household and commercial moves originating from Ludhiana. This policy protects your valuables against accidental transit damage, vehicle overturning, or fire hazards, backed by transparent paperwork and straightforward claim assistance.',
    ],
  },
  {
    q: 'Do you move cars and bikes from Ludhiana?',
    a: [
      'Yes. We provide door-to-door car and bike transport from Ludhiana across India. Two-wheelers receive multi-layer bubble wrap and custom wooden crating, while cars travel inside enclosed hydraulic multi-car carriers with wheel chocks and real-time GPS tracking.',
    ],
  },
  {
    q: 'Do you provide packing materials in Ludhiana?',
    a: [
      'Yes. Every package includes heavy-duty 5-ply and 7-ply virgin kraft cartons, 80 GSM virgin bubble wrap, 10–15mm EPE foam sheets, waterproof stretch film, and packing paper. We also build custom reinforced wooden crates for delicate marble tables and sacred temple mandirs.',
    ],
  },
  {
    q: 'How long does a Ludhiana to Chandigarh move take?',
    a: [
      'A dedicated household move from Ludhiana to Chandigarh (105 km via NH 5) takes approximately 5 to 7 hours from start to finish: 2 hours for packing and loading, 2.5 hours for highway transit, and 2 hours for unloading, reassembly, and furniture positioning.',
    ],
  },
  {
    q: 'Do you offer warehouse storage in Ludhiana?',
    a: [
      'Yes. We provide secure short-term and long-term warehouse storage. If your new home or commercial showroom in Ludhiana is undergoing renovation or lease finalization, we store your goods in sanitized, 24/7 CCTV-monitored facilities with complete moisture and fire-retardant safety.',
    ],
  },
];

export default function LudhianaPage() {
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
              url: absoluteUrl(photo.src),
              caption: 'Historic Ghanta Ghar (Clock Tower), Ludhiana',
              creditText: 'Ranjity',
              creator: { '@type': 'Person', name: 'Ranjity' },
              license: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
              acquireLicensePage: 'https://commons.wikimedia.org/wiki/File:Ghanta_Ghar_Ludhiana.jpg',
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers in Ludhiana',
              serviceType: 'Packing and moving',
              description: DESCRIPTION,
              url,
              image: { '@id': `${url}#photo` },
              provider: { '@id': absoluteUrl('/#business') },
              areaServed: {
                '@type': 'City',
                name: 'Ludhiana',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Ludhiana',
                  addressRegion: 'Punjab',
                  addressCountry: 'IN',
                },
                containedInPlace: {
                  '@type': 'AdministrativeArea',
                  name: 'Ludhiana district, Punjab',
                },
              },
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Moving Services in Ludhiana',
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
        kicker="Ludhiana district, Punjab · 105 km from our Manimajra head office"
        h1={
          <>
            Packers and Movers in <span>Ludhiana</span>
          </>
        }
        lead="Looking for trusted and verified packers and movers in Ludhiana? Apple Logistics delivers insured house shifting, corporate office relocation, and car & bike transport with 35+ years of experience, a 4.9 Google rating across 135+ reviews, free on-site surveys, and all-inclusive written quotes with zero hidden charges."
        highlights={[
          'Free on-site or WhatsApp video pre-move survey',
          'Dedicated closed container trucks & master carpentry',
          'All-risk transit insurance with zero paperwork hassle',
          'Guaranteed binding written quotes with no hidden fees',
        ]}
        image={{
          src: photo,
          alt: 'Packers and movers in Ludhiana loading household goods',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote in Ludhiana."
      />

      {/* 3. Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Verified Standards</p>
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
              <Icon name="phone" />
              24×7 Support
            </span>
            <span className="trust-item">
              <Icon name="truck" />
              Closed Carriers
            </span>
            <span className="trust-item">
              <Icon name="home" />
              Door-to-Door
            </span>
          </div>
        </div>
      </section>

      {/* 4. About Section: H2 */}
      <section className="section svc-sec" id="about-ludhiana">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="about-ludhiana"
            eyebrow="Company Overview"
            title="Trusted Packers and Movers Serving Ludhiana"
          />
          <p>
            Established with headquarters in Manimajra, Chandigarh (Sector 13),{' '}
            <AppLink href="https://www.applelogisticspackers.in/">Apple Logistics Packers and Movers</AppLink> has
            served over 475+ corporate and household clients across 528+ cities throughout India. As Punjab’s largest
            economic engine and industrial epicenter, Ludhiana demands rigorous relocation logistics—ranging from
            delicate household heirlooms to heavy factory machinery.
          </p>
          <p>
            Ludhiana moves are handled directly by our trained, full-time crews dispatched from our regional Tricity
            operational network. Rather than outsourcing your valuable goods to unverified third-party transport brokers
            or casual roadside laborers, our dedicated teams arrive in specialized closed container vehicles equipped with
            hydraulic loading ramps, high-grade cushioning materials, and professional carpentry toolkits. Every consignment
            travels under an all-inclusive written contract backed by authentic GST invoices and comprehensive transit
            protection.
          </p>
        </div>
      </section>

      {/* 5. Services Section: H2 */}
      <section className="section svc-sec pt-0" id="services">
        <div className="wrap">
          <SectionHead
            id="services"
            eyebrow="Comprehensive Solutions"
            title="Our Moving Services in Ludhiana"
            lead="Every relocation service is executed with certified multi-layer packing, transparent pricing, and punctual delivery."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting in Ludhiana</AppLink>
                </h3>
                <p>
                  End-to-end household shifting for 1 BHK, 2 BHK, 3 BHK, and luxury kothis with complete furniture dismantling,
                  hydraulic double bed unbolting, delicate crockery packing, and prompt destination setup.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office Shifting Ludhiana</AppLink>
                </h3>
                <p>
                  Zero-downtime corporate workplace, bank, and showroom relocations along Ferozepur Road and Mall Road,
                  featuring anti-static server packing, modular workstation setups, and weekend overnight execution.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>
                  <AppLink href="/warehouse-storage">Warehouse & Storage Solutions</AppLink>
                </h3>
                <p>
                  Sanitized, 24/7 CCTV-monitored climate-managed warehouse storage for short-term home transit gaps or long-term
                  commercial inventory preservation with complete moisture and fire-retardant safety.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Ludhiana</AppLink>
                </h3>
                <p>
                  Doorstep car carrier shipping across India inside enclosed hydraulic multi-car trucks with wheel chocks,
                  pre-loading digital photo inspections, and comprehensive marine transit insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>
                  <AppLink href="/bike-transportation">Bike Transport Ludhiana</AppLink>
                </h3>
                <p>
                  High-protection two-wheeler transport using multi-layer virgin bubble wrap, 15mm EPE foam sheets, and customized
                  reinforced wooden crates to prevent scratches and structural transit damage.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Need household shifting combined with car or bike transport? Consolidate under one written quote.</p>
              <a className="btn btn-n" href="#quote">
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Informative Section: H2 */}
      <section className="section svc-sec pt-0" id="local-knowledge">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="local-knowledge"
            eyebrow="Local Know-How"
            title="Moving in Ludhiana: What You Should Know"
          />
          <p>
            Operating successfully as <strong>movers and packers in Ludhiana</strong> requires intimate familiarity with the
            city’s unique urban topography, commercial hubs, and municipal traffic regulations:
          </p>
          <ul>
            <li>
              <strong>Industrial & Commercial Dynamics:</strong> As Punjab’s industrial capital, Ludhiana features extensive
              hosiery manufacturing clusters, cycle parts factories, and machine tool units in Focal Point (Phases 1 to 8) and
              Industrial Areas A & B. Our commercial fleet handles heavy equipment, retail store fixtures from Chaura Bazaar,
              and upscale corporate offices on Ferozepur Road with dedicated hydraulic equipment.
            </li>
            <li>
              <strong>High-Rise Societies & Colony Bylaws:</strong> Gated communities and modern residential enclaves along
              Pakhowal Road and Ferozepur Road (including Sunview Enclave, Hampton Court, Rajgadh Estates, and Omaxe Royal
              Residency) enforce strict Resident Welfare Association (RWA) charters. Shifting requires 24 to 48 hours prior
              service lift reservations, security gate passes, and designated vehicle parking permits.
            </li>
            <li>
              <strong>Congested Bazaar Logistics:</strong> Historic trading alleys in Chaura Bazaar, Ghumar Mandi, Field Ganj,
              and Meena Bazaar are heavily congested during business hours. We schedule loading between 6:00 AM and 8:30 AM
              using nimble mini-trucks (Tata Ace) before transshipping goods to our covered container fleet.
            </li>
            <li>
              <strong>Peak Relocation Seasons:</strong> Relocation inquiries surge significantly during month-ends, weekend
              turnarounds, and the festive autumn hosiery production cycle (September through November). Booking your move 1 to 2
              weeks in advance guarantees vehicle availability and master carpentry scheduling.
            </li>
            <li>
              <strong>Key Residential Localities We Serve:</strong> Our daily operations span prime neighborhoods including
              Model Town, Sarabha Nagar, BRS Nagar (Bhai Randhir Singh Nagar), Pakhowal Road, Dugri, South City, Civil Lines,
              and Ferozepur Road.
            </li>
          </ul>
        </div>
      </section>

      {/* 7. Process Section: H2 */}
      <section className="section svc-sec pt-0" id="process">
        <div className="wrap">
          <SectionHead
            id="process"
            eyebrow="Simple & Transparent"
            title="Our 4-Step Moving Process"
            lead="Our time-tested relocation methodology guarantees complete safety and zero stress from start to finish."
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
                  Share your inventory list or send a room-by-room walkthrough video on WhatsApp, or schedule a free physical
                  pre-move survey at your Ludhiana home.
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
                  Our logistics coordinator finalizes vehicle sizing, allocates trained packing technicians, reserves master
                  carpenters, and coordinates society lift timings.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="truck" />
              </i>
              <div>
                <h3>3. Safe & Secure Moving</h3>
                <p>
                  Our crew applies multi-layer packing, dismantles heavy double beds and modular wardrobes, loads goods in locked
                  weatherproof containers, and transits securely.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>4. Unpack & Settle In</h3>
                <p>
                  We unload goods into designated rooms, reassemble and level all modular furniture, place major electrical
                  appliances, and haul away all discarded packaging debris.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Routes Table: H2 */}
      <section className="section svc-sec pt-0" id="routes">
        <div className="wrap">
          <SectionHead
            id="routes"
            eyebrow="Intercity Corridors"
            title="Popular Moving Routes From Ludhiana"
            lead="We operate daily scheduled moving corridors connecting Ludhiana with the Tricity, National Capital Region, and neighbouring states."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="routes-table-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="routes-table-caption" className="sr-only">
                Popular Moving Routes and Verified Distances from Ludhiana
              </caption>
              <thead>
                <tr>
                  <th scope="col">Route</th>
                  <th scope="col">Typical Service</th>
                  <th scope="col">Road Distance</th>
                  <th scope="col">Estimated Transit Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Ludhiana to Chandigarh</th>
                  <td>House, office, vehicle</td>
                  <td>105 km (via NH 5)</td>
                  <td>2.5 – 3.5 hours (Same-day delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Ludhiana to Mohali / Panchkula / Zirakpur</th>
                  <td>House, office shifting</td>
                  <td>91 – 114 km</td>
                  <td>2.5 – 4 hours (Same-day delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Ludhiana to Delhi NCR</th>
                  <td>House, car, bike transport</td>
                  <td>310 km (via NH 44)</td>
                  <td>6 – 8 hours (Same-day or overnight)</td>
                </tr>
                <tr>
                  <th scope="row">Ludhiana to Jalandhar / Patiala</th>
                  <td>House, commercial cargo</td>
                  <td>61 km (Jalandhar) / 95 km (Patiala)</td>
                  <td>1.5 – 2.5 hours (Same-day delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Ludhiana to Shimla / Himachal</th>
                  <td>House shifting, storage</td>
                  <td>217 km (via NH 5)</td>
                  <td>5 – 7 hours (Mountain route)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="block-note">
            For moves connecting northern Punjab with Malwa, explore our specialized guides for{' '}
            <AppLink href="/ramgarh-jalandhar">packers and movers in Jalandhar</AppLink> and{' '}
            <AppLink href="/patiala">packers and movers in Patiala</AppLink>.
          </p>
        </div>
      </section>

      {/* 9. Pricing Factors: H2 */}
      <section className="section svc-sec pt-0" id="pricing-factors">
        <div className="wrap">
          <SectionHead
            id="pricing-factors"
            eyebrow="Transparent Estimates"
            title="Packers and Movers Charges in Ludhiana"
            lead="We do not rely on misleading generic rate lists. Every quotation is calculated transparently from verified operational variables."
          />
          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Volume of Goods</h3>
                <p>
                  A student’s room or compact 1 BHK requires a mini pickup tempo, whereas an expansive 3 or 4 BHK kothi requires
                  a dedicated 17ft or 19ft closed container truck and an expanded packing crew.
                </p>
              </li>
              <li>
                <h3>Distance & Toll Plazas</h3>
                <p>
                  Local intra-city moves within Ludhiana are priced on flat logistics. Intercity relocations to Chandigarh (105 km)
                  or Delhi (310 km) factor in NH 44 / NH 5 highway toll clearances and transit fuel consumption.
                </p>
              </li>
              <li>
                <h3>Packing Materials Grade</h3>
                <p>
                  Standard domestic moves utilize 5-ply cartons, while fragile chinaware, glass tabletops, and artwork require
                  virgin bubble wrap, EPE foam sheets, and customized wooden crating.
                </p>
              </li>
              <li>
                <h3>Floor Level & Lift Access</h3>
                <p>
                  Ground-floor properties or high-rise societies with dedicated freight elevators carry base rates. Carrying heavy
                  furniture up multiple flights of narrow stairs involves additional physical handling labor.
                </p>
              </li>
              <li>
                <h3>Moving Date & Seasonality</h3>
                <p>
                  Fleet demand peaks during month-ends and festival holidays. Scheduling your move mid-week or mid-month ensures
                  optimal crew allocation and flexible scheduling.
                </p>
              </li>
              <li>
                <h3>Transit Insurance & Storage Needs</h3>
                <p>
                  Optional all-risk transit insurance policies (protecting against road accidents) and temporary climate-safe
                  warehouse storage are quoted separately with zero hidden additions.
                </p>
              </li>
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside-ludhiana">
              <h3 id="cost-aside-ludhiana">Get an Exact Price for Ludhiana</h3>
              <p>
                Book a free pre-move survey, or send a room-by-room video on WhatsApp. We provide a binding written quotation with
                no hidden charges.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote in Ludhiana.')}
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
                Estimated Shifting Rate Card for Ludhiana (Local vs Intercity)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Apartment / Move Scope</th>
                  <th scope="col">Crew & Vehicle Allocation</th>
                  <th scope="col">Local Ludhiana Move</th>
                  <th scope="col">Ludhiana to Chandigarh / Tricity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 BHK Flat / Studio</th>
                  <td>2–3 loaders, Tata Ace / Bolero</td>
                  <td>₹3,200 – ₹6,500</td>
                  <td>₹6,500 – ₹10,500</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment</th>
                  <td>3–4 movers, 1 carpenter, 14ft container</td>
                  <td>₹6,500 – ₹11,500</td>
                  <td>₹10,500 – ₹15,500</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home</th>
                  <td>5 movers, 1 master carpenter, 17ft container</td>
                  <td>₹10,500 – ₹17,500</td>
                  <td>₹15,000 – ₹22,500</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Kothi</th>
                  <td>6–8 movers, 2 carpenters, two 17ft/19ft trucks</td>
                  <td>₹16,500 – ₹26,000</td>
                  <td>₹22,000 – ₹34,000</td>
                </tr>
                <tr>
                  <th scope="row">Car Transport (Intercity)</th>
                  <td>Enclosed multi-car hydraulic carrier</td>
                  <td>Not Applicable</td>
                  <td>₹4,500 – ₹8,500</td>
                </tr>
                <tr>
                  <th scope="row">Bike Shifting (Crated)</th>
                  <td>Bubble wrap, foam, wooden crate</td>
                  <td>₹1,500 – ₹2,500</td>
                  <td>₹2,500 – ₹4,500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. Packing Materials: H2 */}
      <section className="section svc-sec pt-0" id="packing-materials">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="packing-materials"
            eyebrow="Superior Protection"
            title="Packing Materials We Use"
          />
          <p>
            The safety of your furniture, electronics, and kitchenware depends fundamentally on packaging material quality. We
            never use cheap recycled paper or flimsy cartons. Every Ludhiana relocation deploys:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              microwave ovens, bone china crockery, glass display units, and mirrors to absorb highway transit vibration shocks.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Fitted directly against polished wood, teak dining sets, and
              lacquered surfaces to eliminate friction abrasions.
            </li>
            <li>
              <strong>Heavy-Gauge Waterproof Stretch Film:</strong> Upholstered sofas, mattresses, and armchairs are encased in 3
              layers of puncture-resistant stretch film to guard against dust, grime, and inclement weather.
            </li>
            <li>
              <strong>Heavy-Duty 5-Ply & 7-Ply Corrugated Cartons:</strong> Certified high-burst kraft cardboard boxes in small, medium,
              and large dimensions for secure packing of books, utensils, garments, and decorative accents.
            </li>
            <li>
              <strong>Custom Reinforced Wooden Crates:</strong> Italian marble dining slabs, fragile chandeliers, and sacred temple
              mandirs receive custom plywood crate enclosures with internal foam cushioning.
            </li>
          </ul>
        </div>
      </section>

      {/* 11. Why Choose Us: H2 */}
      <section className="section svc-sec pt-0" id="why-choose-us">
        <div className="wrap">
          <SectionHead
            id="why-choose-us"
            eyebrow="The Apple Logistics Edge"
            title="Why Choose Apple Logistics in Ludhiana"
            lead="We combine three decades of relocation excellence with modern container logistics to guarantee customer satisfaction."
            center
          />
          <div className="feature-grid">
            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>GST Registered & Compliant</h3>
                <p>
                  Official 15-digit GSTIN (04AZYPV2041B1ZC) with formal tax invoices suitable for corporate reimbursement claims.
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
                  Authentic marine transit insurance policies protecting your household goods against transit accidents with simple claims.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Trained Full-Time Moving Crew</h3>
                <p>
                  Certified movers and skilled master carpenters who handle hydraulic beds, wardrobes, and appliances with expert care.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>Transparent Written Quotations</h3>
                <p>
                  Clear, binding contracts detailing labor, vehicle freight, and packing materials with zero hidden surprise charges.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="phone" />
              </i>
              <div>
                <h3>24×7 Customer Support</h3>
                <p>
                  Round-the-clock telephone and WhatsApp support with real-time GPS fleet updates throughout your relocation.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Dedicated Move Coordinator</h3>
                <p>
                  A single-point logistics specialist who oversees scheduling, society gate passes, route clearances, and destination setup.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 12. Moving Checklist: H2 */}
      <section className="section svc-sec pt-0" id="moving-checklist">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="moving-checklist"
            eyebrow="Expert Relocation Guide"
            title="Moving Checklist for Ludhiana Residents"
          />
          <p>
            Planning an upcoming move in Ludhiana? Follow this practical checklist to ensure an organized, stress-free moving day:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 1 to 2 Weeks Early:</strong> Contact certified packers and movers well in advance, particularly when moving
              around month-ends or the autumn festive season when transport capacity is constrained.
            </li>
            <li>
              <strong>Secure Society Permissions:</strong> If living in gated societies along Pakhowal Road or Ferozepur Road, reserve the
              freight/service elevator 48 hours prior and obtain an RWA move-out/move-in gate pass.
            </li>
            <li>
              <strong>Plan Around Heavy Vehicle Restrictions:</strong> Schedule truck loading early in the morning (before 8:00 AM) or
              after 8:30 PM to avoid municipal heavy vehicle no-entry windows on main urban roads.
            </li>
            <li>
              <strong>Label Cartons Room-Wise:</strong> Clearly mark each box with its destination room (Master Bed, Kitchen, Drawing Room)
              and tag fragile items boldly in red marker.
            </li>
            <li>
              <strong>Carry Personal Valuables Separately:</strong> Keep personal jewelry, passports, property deeds, bank documents, and
              daily medications in a dedicated travel bag that travels directly with you.
            </li>
            <li>
              <strong>Prepare Major Appliances:</strong> Defrost refrigerators 24 hours prior, drain washing machine hoses, and install drum
              transit safety bolts before moving crew arrival.
            </li>
            <li>
              <strong>Coordinate Loading in Busy Bazaars:</strong> If relocating from Chaura Bazaar or Ghumar Mandi, arrange parking
              clearance early in the morning before commercial shops open.
            </li>
            <li>
              <strong>Perform a Final Inspection:</strong> Walk through all rooms, balconies, and closets with our crew supervisor before the
              container truck is sealed and dispatched.
            </li>
          </ol>
        </div>
      </section>

      {/* 13. Customer Reviews */}
      <section className="section svc-sec pt-0" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Verified Feedback"
            title="Real Customer Reviews from Punjab"
            lead="Read what families and commercial enterprises across Punjab say about our moving services."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Rohit Sharma — Household Move</h3>
                <p>
                  &ldquo;I booked Apple Packers and Movers for our household shifting and the experience was exceptional. The team
                  packed with immense care, delivered right on schedule, and explained charges upfront without any hidden extras.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Neha Verma — 2 BHK Apartment Relocation</h3>
                <p>
                  &ldquo;Outstanding service for our 2 BHK shifting. The packing quality was top-notch and the crew took extra care of
                  every fragile crockery set. Transparent pricing and a seamless experience throughout.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Amit Singh — Commercial Office Shifting</h3>
                <p>
                  &ldquo;Very satisfied with their office shifting service. Our office desks, files, and IT computer equipment were
                  transported safely over the weekend without interrupting business operations. Highly recommended!&rdquo;
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 14. FAQ Section: H2 */}
      <section className="section svc-sec pt-0" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Help & Clarity"
            title="Packers and Movers Ludhiana FAQs"
            lead="Got questions about shifting in Ludhiana? Here are direct answers to our most frequent customer inquiries."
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

      {/* 15. Final CTA + Contact Block */}
      <section className="section svc-sec pt-0" id="contact-block">
        <div className="wrap copy copy-wide">
          <div className="quote-card" style={{ position: 'static', padding: '36px 32px' }}>
            <h2 style={{ color: '#fff', fontSize: '28px', marginBottom: '12px' }}>
              Ready for a Smooth Move in Ludhiana? Get Your Free Written Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are shifting locally within Ludhiana, moving to the Tricity (Chandigarh, Mohali, Panchkula), or
              relocating to Delhi NCR, Apple Logistics guarantees damage-free execution, verified transit insurance, and
              honest pricing.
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
                <strong>Network Hubs:</strong> Explore our verified branches across{' '}
                <AppLink href="/branches" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  All India Branches
                </AppLink>{' '}
                and view our complete coverage across{' '}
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
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote in Ludhiana.')}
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

      <CtaBand title="Moving in or from Ludhiana? Get a free quote" quoteHref="#quote" />
    </>
  );
}
