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

const PATH = '/chandigarh-to-shimla-packers-and-movers';
const TITLE = 'Packers and Movers Chandigarh to Shimla | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Shimla. Insured hill transit, experienced drivers, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Chandigarh to Shimla', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How much do packers and movers charge from Chandigarh to Shimla?',
    a: [
      'Relocation charges from Chandigarh to Shimla typically range from ₹7,500 to ₹12,000 for a 1 BHK, ₹11,500 to ₹17,500 for a 2 BHK, and ₹16,500 to ₹25,000 for a 3 BHK home. Costs include multi-layer hill-route packing, master carpentry, toll clearances on the Himalayan Expressway, and transit insurance.',
    ],
  },
  {
    q: 'How long does a Chandigarh to Shimla move take?',
    a: [
      'A dedicated household move from Chandigarh to Shimla takes approximately 5 to 7 hours overall: 1.5 to 2 hours for packing and loading in Chandigarh, 3.5 to 5 hours for hill-highway transit (115 km via NH 5), and 1.5 to 2.5 hours for unloading, reassembly, and step carries in Shimla.',
    ],
  },
  {
    q: 'Is my furniture safe on the hill road?',
    a: [
      'Yes. Mountain routes subject cargo to sustained centrifugal forces and road vibrations. We apply 80 GSM virgin bubble wrap, 10–15mm EPE foam padding, heavy-duty 5-ply cartons, and internal container ratcheting tie-downs to ensure all furniture panels and appliances remain completely immobilized during transit.',
    ],
  },
  {
    q: 'Do you transport cars and bikes to Shimla?',
    a: [
      'Yes. We provide specialized vehicle transportation between Chandigarh and Shimla. Two-wheelers receive multi-layer bubble wrap, mirror cushioning, and custom wooden crating, while passenger cars are transported on enclosed hydraulic carriers equipped with wheel locks and marine transit insurance.',
    ],
  },
  {
    q: 'Are goods insured during the Chandigarh to Shimla transit?',
    a: [
      'Yes. Apple Logistics provides comprehensive all-risk transit insurance for every hill-station relocation. This policy protects your household goods against unforeseen road accidents, vehicle overturning, falling rocks, or transit damage with official documentation and zero hassle.',
    ],
  },
  {
    q: 'Can you deliver to areas where trucks cannot reach in Shimla?',
    a: [
      'Yes. Many residential areas in Shimla—such as Mall Road, Lower Bazaar, Lakkar Bazaar, and steep pedestrian paths—are strictly non-motorable for large trucks. We arrange local transshipment into small pickup tempos or deploy experienced hill porters to carry goods safely up or down stairways.',
    ],
  },
  {
    q: 'When should I book my Chandigarh to Shimla move?',
    a: [
      'We recommend booking 1 to 2 weeks in advance. This ensures early morning vehicle dispatch, dedicated closed container allocation, advance coordination for Shimla municipal entry permits, and flexible scheduling around monsoon weather or winter snowfall forecasts.',
    ],
  },
  {
    q: 'Do you provide packing materials for hill moves?',
    a: [
      'Yes. We provide all packing materials needed for mountain transit: virgin kraft 5-ply and 7-ply cartons, 80 GSM bubble wrap, EPE foam sheets, waterproof stretch film, edge protectors, and custom reinforced wooden crates for delicate glass tabletops, chandeliers, and mandirs.',
    ],
  },
];

export default function ChandigarhToShimlaPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Shimla move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Shimla',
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
                  name: 'Shimla',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Shimla',
                    addressRegion: 'Himachal Pradesh',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Shimla Moving Services',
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
        kicker="Hill Station Route · 115 km via NH 5 Himalayan Expressway"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Shimla</span>
          </>
        }
        lead="Planning your relocation with professional packers and movers Chandigarh to Shimla? Apple Logistics delivers insured house shifting, corporate office relocation, and car & bike transport with 35+ years of moving excellence, a 4.9 Google rating across 135+ reviews, free on-site surveys, and all-inclusive written quotations with zero hidden fees."
        highlights={[
          'Specialized hill-route packaging & internal container tie-downs',
          'Experienced mountain drivers & sealed closed container trucks',
          'Doorstep delivery with local porter transshipment for steep steps',
          'All-risk transit insurance & transparent binding quotations',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Shimla move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Shimla."
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Hill Route Standards</p>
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

      {/* 3. Quick Facts Box (Featured Snippet) */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Relocation Parameters"
            title="Chandigarh to Shimla Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, and operational parameters for relocating between the City Beautiful and the Queen of Hills."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Shimla Moving Quick Facts Table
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
                  <td>Chandigarh (Manimajra) → Himalayan Expressway (NH 5) → Kalka bypass → Parwanoo → Solan → Kandaghat → Shimla</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~115 km (110–115 km from Manimajra head office to Shimla Cart Road / ISBT Tutikandi)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>3.5 to 5 hours (mountain gradient driving time for loaded commercial goods vehicles)</td>
                </tr>
                <tr>
                  <th scope="row">Services Offered</th>
                  <td>House shifting, office & shop relocation, car transport, bike transport, and warehouse storage</td>
                </tr>
                <tr>
                  <th scope="row">Insurance Coverage</th>
                  <td>Comprehensive all-risk transit insurance available on all household and vehicle consignments</td>
                </tr>
                <tr>
                  <th scope="row">Quotation & Survey</th>
                  <td>Free pre-move survey (in-person or via WhatsApp video) + itemized binding written quotation</td>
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
            eyebrow="Specialized Hill Solutions"
            title="Our Chandigarh to Shimla Moving Services"
            lead="Every relocation is custom-planned for mountain road safety, non-motorable hill terrain, and unpredictable weather."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>
                  <AppLink href="/house-shifting">House Shifting Chandigarh to Shimla</AppLink>
                </h3>
                <p>
                  Complete residential relocation for 1 BHK, 2 BHK, 3 BHK, and duplex homes, featuring master carpentry for
                  hydraulic double beds, multi-layer crockery packing, and porter support for steep hill stairways.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>
                  <AppLink href="/office-shifting">Office & Shop Shifting to Shimla</AppLink>
                </h3>
                <p>
                  Commercial relocation for government departments, branch offices, hotels, and retail shops on Cart Road and
                  Chotta Shimla, planned around hill entry permits and minimal business downtime.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="car" />
              </i>
              <div>
                <h3>
                  <AppLink href="/car-transportation">Car Transport Chandigarh to Shimla</AppLink>
                </h3>
                <p>
                  Avoid tortuous mountain highway driving and steep wear-and-tear by transporting your sedan, hatchback, or SUV
                  inside enclosed hydraulic carriers with wheel chocks and marine transit insurance.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>
                  <AppLink href="/bike-transportation">Bike Transport Chandigarh to Shimla</AppLink>
                </h3>
                <p>
                  Safe two-wheeler shifting using 80 GSM bubble wrap, 15mm EPE foam sheets, and customized wooden crating to
                  protect motorcycles, scooters, and Royal Enfields from highway road vibrations.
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
                  Secure short-term and long-term storage in our sanitized, 24/7 CCTV-monitored facilities in the Tricity and
                  Himachal network while your Shimla property lease or renovation is being finalized.
                </p>
              </div>
            </article>

            <div className="cta-mini">
              <p>Planning household shifting along with vehicle transport to Shimla? Combine under one written quote.</p>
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
            eyebrow="Mountain Logistics Expertise"
            title="Moving From Chandigarh to Shimla: What You Should Know"
          />
          <p>
            <strong>Chandigarh se Shimla ka route pahadi hai, isliye packing aur vehicle planning alag tarah se hoti hai.</strong>{' '}
            Relocating goods up into the Shivalik and Himalayan ranges presents unique challenges that plain-terrain movers
            frequently underestimate:
          </p>
          <ul>
            <li>
              <strong>Highway Route & Elevation Profile:</strong> The drive follows National Highway 5 across the modern 4-lane
              Himalayan Expressway, bypassing Pinjore and Kalka, before climbing past Parwanoo, Jabli, Dharampur, Kumarhatti, Solan,
              Kandaghat, Shoghi, and Taradevi. The elevation climbs dramatically from approximately 350 meters in Chandigarh to over
              2,205 meters in Shimla across 115 kilometers, placing heavy continuous demands on vehicle brakes and cooling systems.
            </li>
            <li>
              <strong>Mountain Gradient & Heavy Truck Planning:</strong> Loaded commercial moving trucks cannot travel at highway
              speeds on mountain inclines. Vehicles cruise at steady, controlled speeds of 30 to 45 km/h. Inside our covered containers,
              heavy furniture and appliances are strapped directly to wall logistic tracks using industrial ratchet tie-downs to
              prevent cargo shifting during tight hairpin turns and steep ascents.
            </li>
            <li>
              <strong>Non-Motorable Zones & Mall Road Access Rules:</strong> Shimla’s core historic areas—including Mall Road, The
              Ridge, and Lower Bazaar—are strictly non-motorable sealed pedestrian zones where commercial vehicles are prohibited
              24/7. Restricted roads require special district magistrate permits. We coordinate unloading at designated arterial hubs
              (such as Cart Road, Circular Road, Sanjauli bypass, or Tutikandi bypass) and transship goods using compact mini-trucks
              (Tata Ace) or experienced local hill porters.
            </li>
            <li>
              <strong>Steep Steps & Multi-Tier Hill Architecture:</strong> Residential buildings in Shimla are often built on steep
              hill slopes without road-level access or elevators. Reaching an apartment may require carrying goods down 50 to 100
              steep concrete stairs or through narrow mountain lanes. Our crews deploy specialized shoulder dollies, heavy-duty
              harnesses, and experienced loaders trained specifically for mountain terrains.
            </li>
            <li>
              <strong>Weather, Monsoons & Snowfall Buffers:</strong> Mountain weather can change abruptly. Heavy monsoon rains
              (July–August) frequently cause temporary landslides and falling rocks between Parwanoo, Dharampur, and Solan. In winter
              (December–February), morning black ice on shaded curves and heavy snowfall around Dhalli, Sanjauli, and Kufri can delay
              truck traffic. We monitor daily weather and NHAI road advisories, building flexible travel buffers into every move.
            </li>
            <li>
              <strong>Extra Cushioning for Mountain Curves:</strong> The hundreds of continuous curves between Parwanoo and Shimla
              create sustained centrifugal forces that can cause delicate china, glassware, and electronics to rub and fracture. We
              apply double layers of 80 GSM virgin bubble wrap, 15mm EPE foam sheets, and reinforced corrugated edge guards to ensure
              zero friction damage.
            </li>
          </ul>
        </div>
      </section>

      {/* 6. Process Section: H2 */}
      <section className="section svc-sec pt-0" id="process">
        <div className="wrap">
          <SectionHead
            id="process"
            eyebrow="Step-by-Step Methodology"
            title="How Your Chandigarh to Shimla Move Works"
            lead="Our systematic 4-step moving process guarantees complete transparency and peace of mind on hill station relocations."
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
                  Share your inventory or send a room-by-room walkthrough video on WhatsApp, or book a free physical survey in
                  Chandigarh, Mohali, or Panchkula.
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
                  Our logistics specialist evaluates your destination address in Shimla, reserves a mountain-capable container truck,
                  plans transshipment if needed, and confirms the schedule.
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
                  Our team dismantles modular furniture, packs with high-density materials, loads with ratcheting straps, and transits
                  safely along NH 5 under real-time GPS tracking.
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
                  We unload goods at your Shimla residence (including steep stairway carries), reassemble and level double beds and
                  wardrobes, position appliances, and haul away packaging debris.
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
            eyebrow="Fair & Transparent Pricing"
            title="Chandigarh to Shimla Packers and Movers Charges"
            lead="Every relocation is priced scientifically based on household volume, vehicle size, packing standards, and Shimla property accessibility."
          />
          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Volume of Goods (BHK Size)</h3>
                <p>
                  A compact 1 BHK requires a 14ft container or pickup tempo, whereas an expansive 3 or 4 BHK family kothi requires a
                  17ft or 19ft high-cube container and an enlarged crew of trained movers and carpenters.
                </p>
              </li>
              <li>
                <h3>Shimla Delivery Access & Stairway Carries</h3>
                <p>
                  If your Shimla home has direct road access, standard rates apply. If goods must be carried down 50+ stairs or
                  transshipped into small pickup tempos due to narrow lanes, manual carry labor is factored in transparently.
                </p>
              </li>
              <li>
                <h3>Packing Material Specifications</h3>
                <p>
                  Mountain roads require high-burst 5-ply cartons, 80 GSM bubble wrap, and EPE foam padding. Custom wooden crating for
                  glass dining tops, televisions, and mandirs is itemized clearly.
                </p>
              </li>
              <li>
                <h3>Tolls & Commercial Border Clearances</h3>
                <p>
                  The route passes Chandimandir toll plaza, Parwanoo commercial entry tax barriers, and Sanwara toll plazas. All
                  highway tolls and HP commercial vehicle taxes are bundled into our written quote.
                </p>
              </li>
              <li>
                <h3>Moving Season & Weather Buffers</h3>
                <p>
                  Peak summer vacation months (May–June) and winter snowfall periods experience high demand. Booking 1 to 2 weeks early
                  ensures optimal pricing and guaranteed vehicle availability.
                </p>
              </li>
              <li>
                <h3>Transit Insurance Coverage</h3>
                <p>
                  Comprehensive all-risk transit insurance protecting your valuable assets against accidental road risks is quoted
                  transparently at standard nominal rates.
                </p>
              </li>
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside-shimla">
              <h3 id="cost-aside-shimla">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or send a room video on WhatsApp. We provide a binding written quotation with zero hidden
                charges.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Shimla.')}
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
                Chandigarh to Shimla Relocation Rate Card (Estimated Price Ranges)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Apartment / Move Scope</th>
                  <th scope="col">Crew & Fleet Allocation</th>
                  <th scope="col">Estimated Price Range</th>
                  <th scope="col">Estimated Delivery Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 BHK Flat / Studio</th>
                  <td>2–3 loaders, 14ft container / Tata Ace</td>
                  <td>₹7,500 – ₹12,000</td>
                  <td>Same-day delivery (4–6 hours)</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment</th>
                  <td>3–4 movers, 1 carpenter, 14ft/17ft container</td>
                  <td>₹11,500 – ₹17,500</td>
                  <td>Same-day delivery (5–7 hours)</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft container</td>
                  <td>₹16,500 – ₹25,000</td>
                  <td>Same-day or next-morning delivery</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Kothi / Duplex</th>
                  <td>6–8 movers, 2 carpenters, two 17ft trucks</td>
                  <td>₹22,000 – ₹35,000</td>
                  <td>Dedicated 2-day planned relocation</td>
                </tr>
                <tr>
                  <th scope="row">Car Transport (Enclosed Carrier)</th>
                  <td>Hydraulic multi-car carrier with wheel chocks</td>
                  <td>₹6,500 – ₹10,500</td>
                  <td>1–2 days delivery window</td>
                </tr>
                <tr>
                  <th scope="row">Bike Shifting (Crated Two-Wheeler)</th>
                  <td>Bubble wrap, foam, wooden crate</td>
                  <td>₹2,500 – ₹4,500</td>
                  <td>Same-day or next-day delivery</td>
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
            Standard cardboard boxes and thin cling film cannot withstand the intense vibration and cornering forces of a mountain
            highway move. We protect your household goods with industrial-grade packaging materials:
          </p>
          <ul>
            <li>
              <strong>Virgin Bubble Wrap (80 GSM):</strong> High-density air bubble film wrapped generously around smart LED TVs,
              microwave ovens, bone china crockery, glass display units, and mirrors to absorb highway transit vibration shocks.
            </li>
            <li>
              <strong>Shock-Absorbent EPE Foam Sheets (10–15mm):</strong> Fitted directly against polished wood, teak dining sets, and
              lacquered surfaces to eliminate friction abrasions on mountain bends.
            </li>
            <li>
              <strong>Heavy-Gauge Waterproof Stretch Film:</strong> Upholstered sofas, mattresses, and armchairs are encased in 3
              layers of puncture-resistant stretch film to guard against mountain mist, monsoon rain, and diesel soot.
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

      {/* 9. Why Choose Us: H2 */}
      <section className="section svc-sec pt-0" id="why-choose-us">
        <div className="wrap">
          <SectionHead
            id="why-choose-us"
            eyebrow="The Apple Logistics Edge"
            title="Why Choose Apple Logistics for Chandigarh to Shimla"
            lead="We combine three decades of hill-route moving expertise with dedicated container logistics to guarantee customer satisfaction."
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
                  Official 15-digit GSTIN (04AZYPV2041B1ZC) with formal tax invoices suitable for government and corporate
                  reimbursement claims.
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
                <h3>Trained Hill-Experienced Crew</h3>
                <p>
                  Seasoned drivers and skilled master carpenters who navigate steep slopes, unbolt hydraulic beds, and handle stairway carries.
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
                  Sealed metal container trucks equipped with internal logistic e-tracks and ratcheting tie-downs to eliminate cargo shifting.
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
                  Round-the-clock telephone and WhatsApp support with real-time GPS fleet updates throughout your mountain relocation.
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
                  Clear, binding written contracts detailing labor, vehicle freight, tolls, and packing materials with zero hidden charges.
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
            title="Moving Checklist: Chandigarh to Shimla"
          />
          <p>
            Relocating to a hill station requires structured preparation. Follow this practical moving checklist for a smooth transition:
          </p>
          <ol className="post-steps">
            <li>
              <strong>Book 1 to 2 Weeks Early:</strong> Schedule your move well in advance to secure preferred container vehicles and
              ensure proper crew allocation, especially during summer vacation and festival seasons.
            </li>
            <li>
              <strong>Check Shimla Building Entry & Vehicle Permissions:</strong> Verify whether moving trucks can park near your
              residence, or if you will need local pickup transshipment or porter assistance on Cart Road or Sanjauli bypass.
            </li>
            <li>
              <strong>Keep Weather Buffers for Rain & Snow:</strong> During monsoon (July–August) and winter snowfall (December–February),
              keep your schedule flexible by 12 to 24 hours in case highway authorities temporarily restrict heavy vehicles.
            </li>
            <li>
              <strong>Label Cartons Room-Wise with Fragile Tags:</strong> Mark all boxes with their destination room (Master Bed, Kitchen,
              Living Room) and boldly tag delicate items so loaders position them on top of heavier goods.
            </li>
            <li>
              <strong>Carry Personal Valuables & Warm Clothing:</strong> Keep jewelry, cash, property deeds, personal laptops, daily
              medicines, and warm woollen jackets in a separate bag that travels directly with you in your passenger vehicle.
            </li>
            <li>
              <strong>Prepare Refrigerators & Appliances:</strong> Defrost your refrigerator 24 hours prior, drain washing machine hoses,
              and secure the drum transit bolts to prevent suspension damage on bumpy hill roads.
            </li>
            <li>
              <strong>Arrange Porter Support for Steep Stairs:</strong> If your Shimla property has multi-level downward or upward steps,
              inform our team beforehand so we can schedule additional porter personnel with carrying harnesses.
            </li>
            <li>
              <strong>Perform a Final Inspection Before Departure:</strong> Walk through every room in your Chandigarh residence with our
              crew supervisor to verify nothing is left behind before the container is locked and sealed.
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
            As a leading moving company across northern India, Apple Logistics operates extensive regional moving hubs. Explore our
            localized moving guides and branch resources:
          </p>
          <ul>
            <li>
              <AppLink href="/shimla">Packers and Movers in Shimla</AppLink> — Local shifting, porter logistics, and society rules across
              Shimla city, Sanjauli, Chotta Shimla, and Summer Hill.
            </li>
            <li>
              <AppLink href="/mohali">Packers and Movers in Mohali</AppLink> — Household shifting, IT park corporate relocations, and
              intercity vehicle transport across SAS Nagar.
            </li>
            <li>
              <AppLink href="/panchkula">Packers and Movers in Panchkula</AppLink> — Residential kothi shifting and MDC apartment moving
              connecting Haryana with the hills.
            </li>
            <li>
              <AppLink href="/branches">Our Branch Offices Network</AppLink> — View our permanent operational offices across Chandigarh,
              Dhakoli (Zirakpur), and Rampur Bushahr.
            </li>
            <li>
              <AppLink href="/location">All Service Locations</AppLink> — Comprehensive coverage across 20+ cities in the Tricity, Punjab,
              Haryana, and Himachal Pradesh.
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
            title="Real Customer Reviews on Hill Moves"
            lead="Read genuine reviews from families and professionals who relocated between Chandigarh and Himachal Pradesh."
            center
          />
          <div className="feature-grid loc-services">
            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Vikas Mehta — Household & Bike Shifting</h3>
                <p>
                  &ldquo;I booked household shifting and bike transport from Chandigarh to Himachal. Nothing broken, everything safe
                  and delivered on time despite the steep hill climbs. Truly dependable movers.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Rohit Sharma — 2 BHK Apartment Move</h3>
                <p>
                  &ldquo;I chose Apple Packers and Movers for our relocation and the experience was outstanding. The team packed with
                  extreme care, delivered as promised, and explained every charge clearly without any surprises.&rdquo;
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="star" />
              </i>
              <div>
                <h3>Sandeep Kumar — Safe Household Relocation</h3>
                <p>
                  &ldquo;A completely stress-free moving experience. Very professional from packing to unpacking, and the transparent
                  explanation of hill transport charges gave me full confidence.&rdquo;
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
            eyebrow="Help & Clarity"
            title="Chandigarh to Shimla Packers and Movers FAQs"
            lead="Got questions about moving from Chandigarh to Shimla? Here are direct answers to our most frequent customer inquiries."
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
              Ready for a Safe Hill Move? Get Your Free Chandigarh to Shimla Quote Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              Whether you are shifting an entire family apartment, a single room, or personal vehicles to Shimla, Apple Logistics
              guarantees damage-free hill transit, verified all-risk insurance, and honest pricing.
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
                <strong>Himachal Network:</strong> Discover our specialized regional support via{' '}
                <AppLink href="/shimla" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers in Shimla
                </AppLink>
                , read our seasonal{' '}
                <AppLink href="/blog/shimla-solan-winter-house-shifting-guide" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Shimla &amp; Solan Winter Shifting Guide
                </AppLink>
                ,{' '}
                <AppLink href="/blog/packers-and-movers-in-shimla-cost-tips-and-hill-road-challenges" style={{ color: 'var(--yellow)', textDecoration: 'underline' }}>
                  Packers and Movers in Shimla: Cost, Tips &amp; Hill Challenges
                </AppLink>
                , and explore our full network across{' '}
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
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote from Chandigarh to Shimla.')}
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

      <CtaBand title="Moving from Chandigarh to Shimla? Get a free quote" quoteHref="#quote" />
    </>
  );
}
