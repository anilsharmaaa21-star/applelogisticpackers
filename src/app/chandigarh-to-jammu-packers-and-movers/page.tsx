import type { Metadata } from 'next';
import heroImg from '@/assets/images/all-india-moving-services.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/chandigarh-to-jammu-packers-and-movers';
const TITLE = 'Packers and Movers Chandigarh to Jammu | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Jammu. Insured transit, expert interstate crew, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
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
    q: 'How much do packers and movers charge from Chandigarh to Jammu?',
    a: [
      'Relocation charges from Chandigarh to Jammu typically range between ₹12,000 and ₹18,000 for a 1 BHK, ₹18,000 and ₹26,500 for a 2 BHK, and ₹25,000 and ₹38,000 for a 3 BHK home. Costs include multi-layer protective packaging, master carpentry, sealed closed container freight, Lakhanpur border toll clearances, and comprehensive transit insurance.',
    ],
  },
  {
    q: 'How long does a Chandigarh to Jammu move take?',
    a: [
      'A dedicated move from Chandigarh to Jammu takes approximately 24 to 36 hours from packing to doorstep delivery. Packing and loading in Chandigarh requires 3 to 5 hours, interstate highway transit across ~350 km takes 8 to 11 hours for commercial trucks, and unloading with furniture placement takes 3 to 4 hours.',
    ],
  },
  {
    q: 'Which documents are needed for an interstate move to Jammu?',
    a: [
      'Key documents required for the interstate move to Jammu include a government photo ID (Aadhaar or PAN Card), a signed itemized packing inventory declaration, destination residential address proof or employer transfer letter, our official consignment note (bilty/LR), and a GST e-Way Bill for consignments valued over ₹50,000.',
    ],
  },
  {
    q: 'Do you transport cars and bikes to Jammu?',
    a: [
      'Yes. We operate specialized vehicle transport between Chandigarh and Jammu. Two-wheelers receive high-density bubble wrap, mirror cushioning, and wooden crating. Personal cars are moved inside covered hydraulic multi-car carriers equipped with wheel chocks and marine transit insurance, protecting your vehicle against highway road wear.',
    ],
  },
  {
    q: 'Are goods insured during transit?',
    a: [
      'Yes. Apple Logistics provides comprehensive all-risk transit insurance for every Chandigarh to Jammu move. This policy covers household goods, office assets, and personal vehicles against accidental collision, vehicle overturning, theft, or fire during interstate transit, backed by official policy documentation.',
    ],
  },
  {
    q: 'Is my furniture safe on a long-distance move?',
    a: [
      'Yes. Over the 350 km interstate haul, cargo faces highway vibrations and braking forces. We dismantle modular beds and wardrobes, wrap panels in 80 GSM bubble wrap and 10–15mm EPE foam sheets, and lock all items using heavy-duty ratchet tie-down straps anchored to wall tracks inside sealed metal containers.',
    ],
  },
  {
    q: 'When should I book?',
    a: [
      'We recommend booking your Chandigarh to Jammu move 1 to 2 weeks in advance. Because this is an interstate corridor crossing Punjab into Jammu & Kashmir, advance booking guarantees closed container availability, timely e-Way bill and permit generation, and helps avoid peak weekend or festival moving surcharges.',
    ],
  },
  {
    q: 'Do you provide packing materials?',
    a: [
      'Yes. We provide complete industrial-grade packing materials: virgin kraft 5-ply and 7-ply cartons, 80 GSM air bubble wrap, shock-absorbent EPE foam sheets, moisture-resistant stretch film, heavy-duty duct tape, corner guards, and custom reinforced wooden crates for delicate glass tabletops, mandirs, and smart LED screens.',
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
              serviceType: 'Interstate Relocation',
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

      {/* 2. Hero + Intro Section */}
      <QuoteHero
        crumbs={CRUMBS}
        kicker="Interstate Relocation Corridor · ~350 km via NH 344A & NH 44"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Jammu</span>
          </>
        }
        lead="Looking for reliable, insured packers and movers Chandigarh to Jammu? Apple Logistics delivers seamless household shifting, defence and corporate relocation, and car & bike transport backed by 35+ years of moving excellence. With a 4.9 Google rating across 135+ verified reviews, free pre-move surveys, and transparent binding quotations with zero hidden fees, we ensure complete asset security. Chandigarh se Jammu ki interstate shifting me route, documents aur timing ki planning zaroori hoti hai."
        highlights={[
          'Complete interstate documentation, GST e-Way bills & Lakhanpur border clearance',
          'Weatherproof sealed closed container trucks with internal cargo ratchet straps',
          'Specialized multi-layer packaging for high summer heat & winter fog delays',
          'All-risk transit insurance & guaranteed doorstep delivery across Jammu colonies',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Jammu move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Jammu."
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

      {/* 3. Quick Facts Box */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Interstate Parameters"
            title="Chandigarh to Jammu Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, and operational parameters for relocating between Chandigarh Tricity and Jammu."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Jammu Moving Quick Facts Table
              </caption>
              <thead>
                <tr>
                  <th scope="col">Detail</th>
                  <th scope="col">Information</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Highway Corridors</th>
                  <td>
                    Chandigarh (Manimajra) → Rupnagar → Balachaur → Hoshiarpur → Dasuya → Mukerian → Pathankot → Lakhanpur Border → Kathua → Samba → Jammu (NH 205, NH 344A &amp; NH 44)
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~345–355 km (~340 to 360 km depending on exact pickup sector in Tricity and destination colony in Jammu)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    6–8 hours by passenger car; 8–11 hours for loaded commercial goods vehicles due to state border check-posts, toll plazas, and highway speed regulations
                  </td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>House shifting, office &amp; corporate relocation, defence transfers, car transport, bike transport, and warehouse storage</td>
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
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office, Shop &amp; Corporate Shifting to Jammu</AppLink>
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
                  <AppLink href="/warehouse-storage">Warehouse and Storage Facilities</AppLink>
                </h3>
                <p>
                  Secure short-term and extended warehouse storage in our sanitized, 24/7 CCTV-monitored facilities across the Tricity
                  and northern hubs while your Jammu property lease or renovation is being finalized.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Planning household moving along with your car or motorcycle to Jammu? Combine under one transparent written quote.</p>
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
            eyebrow="Interstate Highway Intelligence"
            title="Moving From Chandigarh to Jammu: What You Should Know"
          />
          <p>
            <strong>Chandigarh se Jammu ki interstate shifting me route, documents aur timing ki planning zaroori hoti hai.</strong>{' '}
            Relocating household and commercial consignments across approximately 350 kilometers between the Chandigarh Tricity and the
            City of Temples requires careful operational planning and regulatory compliance:
          </p>
          <ul>
            <li>
              <strong>Highway Route Overview &amp; Corridor Options:</strong> The standard commercial route departs Chandigarh along
              NH 205 towards Rupnagar (Ropar), crosses the Sutlej plains via Balachaur and Garhshankar to Hoshiarpur, continues along
              NH 344A through Dasuya and Mukerian to Pathankot, and enters Jammu &amp; Kashmir at the Lakhanpur border. From Lakhanpur,
              the modern 4/6-lane stretch of NH 44 runs smoothly past Kathua, Samba, and Bari Brahmana into Jammu city, serving major
              residential sectors like Gandhi Nagar, Channi Himmat, Trikuta Nagar, Sainik Colony, Greater Kailash, and Talab Tillo.
            </li>
            <li>
              <strong>Mandatory Interstate Documentation:</strong> Moving household goods across Punjab into Jammu &amp; Kashmir involves
              statutory tax and security checkpoints. To ensure seamless transit, our team prepares all necessary legal paperwork:
              official 15-digit GST invoices, consignment notes (bilty / LR copies), and electronic GST e-Way bills (mandatory for
              consignments valued over ₹50,000). Clients only need to provide a government photo ID (Aadhaar or PAN Card), a signed
              packing declaration, and destination address proof or employer transfer letter.
            </li>
            <li>
              <strong>Lakhanpur Border Check-Post &amp; Toll Clearances:</strong> Lakhanpur on the Ravi River serves as the primary entry
              point into Jammu &amp; Kashmir. While private cars pass quickly, commercial goods carriers must clear commercial vehicle
              entry tax, toll points, and transport department document verifications. Our experienced drivers carry complete pre-cleared
              e-Way documentation to bypass administrative delays and ensure swift highway clearance.
            </li>
            <li>
              <strong>Jammu Residential Colony Access &amp; Parking Guidelines:</strong> Well-established Jammu residential colonies—such
              as Channi Himmat, Gandhi Nagar, and Sainik Colony—often have restricted daytime commercial truck entry hours and narrow
              interior residential streets with low-hanging utility wires. We coordinate arrival times with local resident welfare
              societies (RWAs) and, if larger 17ft or 19ft trucks cannot access your specific street, arrange quick transshipment using
              compact local pickup tempos (Tata Ace / Mahindra Bolero) for effortless doorstep delivery.
            </li>
            <li>
              <strong>Seasonal Weather Extremes &amp; Thermal Packaging:</strong> The plains of Punjab and Jammu experience intense summer
              heat from April to June, with temperatures frequently exceeding 42°C. Sensitive electronics, memory-foam mattresses, and
              lacquered wooden furniture can sustain heat damage if left uninsulated. We utilize heat-resistant virgin bubble wrap and
              breathable corrugated padding inside closed metal container trucks. During winter (December to January), dense morning fog
              blankets the Pathankot-Jammu corridor, so we schedule daytime dispatches to maintain highway safety.
            </li>
            <li>
              <strong>Yatra &amp; Pilgrimage Peak Traffic Seasons:</strong> During peak tourist windows and the holy pilgrimage seasons
              of Shri Mata Vaishno Devi (Navratris) and the annual Shri Amarnath Yatra, vehicular volume and security check-posts along
              the Pathankot-Lakhanpur-Jammu corridor intensify. Booking your move 1 to 2 weeks early ensures guaranteed vehicle scheduling
              and avoids transit route bottlenecks.
            </li>
            <li>
              <strong>Long-Distance Cargo Security in Closed Carriers:</strong> Covering 350 km on national highways exposes cargo to
              continuous road vibrations, emergency braking forces, and highway dust. We use fully sealed, weatherproof metal container
              trucks equipped with internal logistic tracks and heavy-duty ratchet tie-down straps, ensuring that all furniture,
              appliances, and carton stacks remain 100% immobilized throughout transit.
            </li>
          </ul>
        </div>
      </section>

      {/* 6. Process Section: H2 */}
      <section className="section svc-sec pt-0" id="process">
        <div className="wrap">
          <SectionHead
            id="process"
            eyebrow="Systematic Interstate Protocol"
            title="How Your Chandigarh to Jammu Move Works"
            lead="Our disciplined 4-step relocation framework ensures total transparency, border compliance, and zero transit stress."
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
                  Submit your inventory list online, share a room walkthrough video on WhatsApp, or book a free physical survey at your
                  home or office anywhere in Chandigarh, Mohali, or Panchkula.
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
                  Our interstate move manager confirms destination access in Jammu, generates the mandatory GST e-Way bill and consignment
                  bilty, reserves a sealed closed-container truck, and locks in the dispatch schedule.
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
                  Our expert crew dismantles furniture, packs items in 5-layer shockproof materials, secures cargo with ratchet straps, and
                  transits via NH 44 under 24/7 GPS tracking and all-risk transit insurance.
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
                  We safely deliver to your doorstep across Jammu, reassemble your double beds, wardrobes, and dining tables, position
                  major appliances, and haul away all unpacked cardboard debris.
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
            eyebrow="Fair &amp; Transparent Rates"
            title="Chandigarh to Jammu Packers and Movers Charges"
            lead="Interstate moving charges are calculated scientifically based on volume, container size, packaging standards, and destination accessibility."
          />
          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Volume of Goods (BHK Size &amp; Weight)</h3>
                <p>
                  A compact 1 BHK requires a 14ft container truck, whereas a spacious 3 or 4 BHK family kothi requires a 17ft or 19ft
                  high-cube truck and an enlarged crew of professional packers, master carpenters, and loaders.
                </p>
              </li>
              <li>
                <h3>Distance &amp; Interstate Toll Permits</h3>
                <p>
                  Covering ~350 km across Punjab into Jammu &amp; Kashmir involves multiple national highway toll plazas and the Lakhanpur
                  border commercial entry checkpoint. All tolls and entry taxes are bundled into our clear written quote.
                </p>
              </li>
              <li>
                <h3>Packing Material Specifications</h3>
                <p>
                  Long-distance highway hauls require high-burst 5-ply cartons, virgin 80 GSM bubble wrap, and EPE foam sheets. Specialized
                  wooden crating for LED TVs, marble mandirs, and glass tabletops is itemized transparently.
                </p>
              </li>
              <li>
                <h3>Floor Level &amp; Elevator Availability</h3>
                <p>
                  Ground-floor moves with elevator access have standard labor costs. Multi-story walk-ups with narrow stairwells requiring
                  manual carries are assessed and quoted upfront with zero surprise fees.
                </p>
              </li>
              <li>
                <h3>Moving Date &amp; Seasonal Timing</h3>
                <p>
                  Relocations scheduled during month-ends, festive holiday weeks, or peak summer/pilgrimage periods experience heavy fleet
                  demand. Booking 1 to 2 weeks early guarantees regular competitive rates.
                </p>
              </li>
              <li>
                <h3>Comprehensive Transit Insurance</h3>
                <p>
                  All-risk transit insurance covering your valued household assets against road collisions, overturning, fire, or theft
                  is clearly quoted at standard declared-value nominal rates.
                </p>
              </li>
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside-jammu">
              <h3 id="cost-aside-jammu">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or share an inventory video on WhatsApp. We provide an all-inclusive binding written estimate
                with zero hidden charges.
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

          <div className="table-wrap wide" style={{ marginTop: '36px' }} role="region" aria-labelledby="rate-card-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-card-caption">
                Chandigarh to Jammu Relocation Rate Card (Estimated Price Ranges)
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
                  <th scope="row">1 BHK Flat / Studio</th>
                  <td>2–3 loaders, 14ft closed container</td>
                  <td>₹12,000 – ₹18,000</td>
                  <td>24–36 hours</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹18,000 – ₹26,500</td>
                  <td>24–48 hours</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹25,000 – ₹38,000</td>
                  <td>36–48 hours</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Kothi / Villa</th>
                  <td>6–8 movers, 2 carpenters, two 17ft/19ft trucks</td>
                  <td>₹36,000 – ₹52,000+</td>
                  <td>Dedicated 2–3 days planned move</td>
                </tr>
                <tr>
                  <th scope="row">Car Transport (Enclosed Carrier)</th>
                  <td>Hydraulic covered multi-car carrier with wheel chocks</td>
                  <td>₹7,500 – ₹13,000</td>
                  <td>2–3 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Bike Shifting (Crated Two-Wheeler)</th>
                  <td>Bubble wrap, foam sheets, reinforced wooden crate</td>
                  <td>₹3,000 – ₹5,500</td>
                  <td>1–2 days delivery window</td>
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

      {/* 8. Packing Materials: H2 */}
      <section className="section svc-sec pt-0" id="packing-materials">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="packing-materials"
            eyebrow="Certified Packaging Standards"
            title="Packing Materials We Use"
          />
          <p>
            Standard cardboard cartons and basic newspaper wrapping cannot protect personal household effects against the sustained
            vibrations and heat of a 350 km interstate highway move. We protect your goods with industrial-grade packaging materials:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              desktop monitors, chinaware crockery, microwave ovens, and mirrors to absorb highway shock vibrations.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Applied between polished dining table leaves, wooden wardrobes,
              and lacquer furniture panels to eliminate transit friction abrasions.
            </li>
            <li>
              <strong>Heavy-Gauge Waterproof Stretch Wrap:</strong> Upholstered sofas, memory-foam mattresses, and armchairs are encased
              in 3 layers of puncture-resistant film to seal out summer dust, rain, and road exhaust soot.
            </li>
            <li>
              <strong>High-Burst 5-Ply &amp; 7-Ply Corrugated Cartons:</strong> Certified virgin kraft cardboard boxes in multiple sizes
              for safe packing of books, kitchen utensils, heavy winter clothing, and glassware.
            </li>
            <li>
              <strong>Custom Reinforced Wooden Crates:</strong> Built on-demand for delicate marble mandirs, glass tabletops, chandeliers,
              and sensitive electronic equipment, fitted with interior foam shock-dampeners.
            </li>
            <li>
              <strong>Heavy-Duty Corner &amp; Edge Guards:</strong> L-shaped thick cardboard edge protectors strapped to all wooden dressers
              and table corners to prevent chipping during container loading and transit.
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
            title="Why Choose Apple Logistics for Chandigarh to Jammu"
            lead="We combine three decades of interstate relocation expertise with modern container fleets to deliver total peace of mind."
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
                  Official 15-digit GSTIN (04AZYPV2041B1ZC) with formal tax invoices fully eligible for defence, government, and corporate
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
                  Legitimate marine transit insurance policies safeguarding your household furnishings, office assets, and vehicles
                  against accidental highway hazards.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Trained Interstate Crew</h3>
                <p>
                  Experienced long-haul highway drivers and skilled master carpenters who expertly dismantle modular beds, pack delicate
                  items, and handle careful doorstep placement.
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
                  Continuous satellite tracking and dedicated move coordination via phone and WhatsApp throughout your Chandigarh to Jammu
                  highway transit.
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
            title="Moving Checklist: Chandigarh to Jammu"
          />
          <p>
            Relocating across state borders requires structured preparation. Follow this practical checklist for a completely
            stress-free transition:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 1 to 2 Weeks in Advance:</strong> Securing your move early guarantees closed container truck allocation,
              experienced interstate crew scheduling, and timely generation of GST e-Way bills.
            </li>
            <li>
              <strong>Prepare Interstate Documentation:</strong> Keep government ID proofs (Aadhaar/PAN), transfer orders or residential
              lease agreements, and signed inventory declarations readily available for border compliance.
            </li>
            <li>
              <strong>Verify Jammu Colony Entry &amp; Parking Permissions:</strong> Coordinate with your Jammu society or RWA (e.g., in
              Channi Himmat or Gandhi Nagar) regarding commercial truck arrival hours and parking clearances.
            </li>
            <li>
              <strong>Label Cartons Room-Wise with Fragile Tags:</strong> Mark all boxes with their destination room (Master Bed, Kitchen,
              Living Room) and boldly tag delicate chinaware and electronics so loaders place them safely on top.
            </li>
            <li>
              <strong>Carry Personal Valuables &amp; Documents With You:</strong> Keep jewelry, cash, property deeds, laptops, and daily
              medications in your personal travel bag rather than inside the moving container.
            </li>
            <li>
              <strong>Prepare Appliances for Highway Transit:</strong> Defrost your refrigerator 24 hours prior to prevent water leakage,
              drain washing machine water hoses, and secure washing machine transit drum bolts.
            </li>
            <li>
              <strong>Account for Seasonal Weather Factors:</strong> For summer moves, ensure thermal insulation for sensitive electronics;
              for winter moves, plan for early-morning fog delays along the Pathankot-Jammu highway stretch.
            </li>
            <li>
              <strong>Conduct a Final Premise Inspection Before Departure:</strong> Walk through every room, loft, and balcony in your
              Chandigarh residence with our supervisor before the container doors are locked and sealed.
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
            Apple Logistics operates an expansive logistics network connecting Punjab, Chandigarh Tricity, Himachal Pradesh, and Jammu
            &amp; Kashmir. Explore our regional moving resources and location guides:
          </p>
          <ul>
            <li>
              <AppLink href="/ramgarh-jalandhar">Packers and Movers in Jalandhar</AppLink> — Local moving, corporate relocation, and
              industrial goods transport connecting the Grand Trunk road corridor.
            </li>
            <li>
              <AppLink href="/patiala">Packers and Movers in Patiala</AppLink> — Residential house shifting, cantonment relocation, and
              intercity vehicle transport across southern Punjab.
            </li>
            <li>
              <AppLink href="/chandigarh-to-shimla-packers-and-movers">Packers and Movers Chandigarh to Shimla</AppLink> — Dedicated
              mountain highway moving guide for the 115 km Himalayan Expressway route.
            </li>
            <li>
              <AppLink href="/chandigarh-to-manali-packers-and-movers">Packers and Movers Chandigarh to Manali</AppLink> — Comprehensive
              guide covering the 285 km Kiratpur-Nerchowk expressway, Aut Tunnel, and Kullu Valley relocations.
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
            title="Real Customer Reviews on Jammu Moves"
            lead="Read genuine reviews from defence officers, families, and professionals who relocated from Chandigarh to Jammu."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Major R. K. Sharma — 3 BHK Defence Relocation</h3>
                <p>
                  &ldquo;I was transferred from Chandigarh Cantonment to Jammu. Apple Logistics managed our entire 3 BHK household move
                  flawlessly. Full GST documentation, smooth Lakhanpur border clearance, and delivery right on time in Sainik Colony.
                  Exceptional professionalism.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Sunita Raina — 2 BHK Family Move to Channi Himmat</h3>
                <p>
                  &ldquo;Shifted from Mohali Phase 7 to Channi Himmat, Jammu. The packing team used high-quality bubble wrap and foam on all
                  our fragile glassware and rosewood furniture. Arrived without a single scratch. Highly recommended!&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Vikramaditya Singh — Corporate IT &amp; Car Shifting</h3>
                <p>
                  &ldquo;Relocated our regional branch IT assets and my sedan from Chandigarh IT Park to Bahu Plaza, Jammu. Transparent
                  written quotation, zero hidden charges, and vehicle was delivered securely on an enclosed hydraulic carrier.&rdquo;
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
            title="Chandigarh to Jammu Packers and Movers FAQs"
            lead="Got questions about moving from Chandigarh to Jammu? Here are direct answers to our most frequent customer inquiries."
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
              Ready for a Safe Interstate Move? Get Your Free Chandigarh to Jammu Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are relocating an entire family kothi, a corporate office, defence quarters, or your personal car to Jammu,
              Apple Logistics guarantees damage-free transit, verified all-risk insurance, and 100% transparent pricing.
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
                <strong>Northern Network:</strong> Discover our regional routes including{' '}
                <AppLink href="/chandigarh-to-shimla-packers-and-movers" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Chandigarh to Shimla
                </AppLink>{' '}
                and{' '}
                <AppLink href="/chandigarh-to-manali-packers-and-movers" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Chandigarh to Manali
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
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Jammu.')}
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

      <CtaBand title="Moving from Chandigarh to Jammu? Get a free quote" quoteHref="#quote" />
    </>
  );
}
