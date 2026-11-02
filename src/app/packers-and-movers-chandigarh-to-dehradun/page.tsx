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

const PATH = '/packers-and-movers-chandigarh-to-dehradun';
const TITLE = 'Packers and Movers Chandigarh to Dehradun | Apple Logistics';
const DESCRIPTION =
  'Safe house shifting from Chandigarh to Dehradun. Same-day delivery, insured transit, free survey, written quote, no hidden charges. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Chandigarh to Dehradun', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'What are the packers and movers charges from Chandigarh to Dehradun?',
    a: [
      'Relocation charges from Chandigarh to Dehradun typically range between ₹9,500 and ₹15,500 for a 1 BHK, ₹14,500 and ₹24,000 for a 2 BHK, and ₹21,000 and ₹33,500 for a 3 BHK home. Costs include 5-layer protective packing materials, specialized carpentry for dismantling modular furniture and hydraulic beds, dedicated closed container vehicle freight, inter-state green cess and toll clearances, loading, unloading, and transit insurance.',
    ],
  },
  {
    q: 'Can household goods be delivered from Chandigarh to Dehradun on the same day?',
    a: [
      'Yes. The highway distance between Chandigarh and Dehradun is approximately 170 km. When our packing crew begins operations in Chandigarh Tricity at 7:30 AM to 8:30 AM, your household goods are securely packed, loaded, and dispatched before 10:30 AM. The container truck arrives in Dehradun by 2:30 PM to 3:30 PM, enabling complete same-day unloading, room placement, and furniture reassembly.',
    ],
  },
  {
    q: 'Which highway route is used between Chandigarh and Dehradun and how long does it take?',
    a: [
      'Our commercial container fleet primarily operates via NH 7 (formerly NH 72) passing through Panchkula, Raipur Rani, Shahzadpur, Narayangarh / Kala Amb foothills, Paonta Sahib (Yamuna bridge at the Himachal Pradesh border), Herbertpur, Vikasnagar, Selaqui, and Premnagar into Dehradun (~170 km, 4.5 to 6 hours for loaded trucks). Alternatively, during border congestions, we utilize the NH 344 / NH 307 corridor via Ambala, Yamunanagar, Saharanpur, and the Mohand Pass elevated corridor through Rajaji National Park buffer zone (~185 km).',
    ],
  },
  {
    q: 'How do you handle delivery in steep foothill areas of Dehradun like Rajpur Road or Mussoorie bypass?',
    a: [
      'Upper Dehradun localities such as Rajpur Road, Malsi, Old Rajpur, Kairwaan, and Mussoorie Diversion feature steep hill gradients, sharp hairpin turns, and narrow residential entry driveways where 19ft or 24ft multi-axle container trucks cannot turn. We deploy compact 14ft container trucks or organize dedicated small feeder shuttle tempos (Tata Ace / Mahindra Bolero) with experienced hill-porter crews to safely transfer your goods without any transit delays.',
    ],
  },
  {
    q: 'Do you manage moving into Cantonment areas like Garhi Cantt, Clement Town, and IMA Dehradun?',
    a: [
      'Yes. Dehradun houses key defense, military, and scientific institutions including the Indian Military Academy (IMA Chakrata Road), Clement Town Cantonment, Garhi Cantt, Birpur Army Station, Forest Research Institute (FRI), and Survey of India. We regularly handle defense officer and scientific faculty relocations. Our moving crew carries government-verified Aadhaar documentation, valid commercial vehicle permits, and pollution certificates to clear security gate protocols efficiently during permitted non-parade hours.',
    ],
  },
  {
    q: 'What is the cost of car and bike transport from Chandigarh to Dehradun?',
    a: [
      'Specialized two-wheeler transport (motorcycles and scooters) costs between ₹2,500 and ₹3,800 for standard commuter bikes and ₹3,500 to ₹5,200 for Royal Enfield, cruiser, or sports bikes, including foam wrapping, bubble cushioning, and mirror crating. Personal car transportation in dedicated hydraulic enclosed car carriers ranges from ₹6,000 to ₹8,500 for hatchbacks, ₹7,000 to ₹10,000 for sedans, and ₹8,000 to ₹14,500 for compact, mid-size, and luxury SUVs.',
    ],
  },
  {
    q: 'How do you protect household furniture and electronics during heavy Dehradun rains?',
    a: [
      'Dehradun and the Doon Valley experience heavy seasonal monsoon rainfall and sudden foothill downpours (over 2,000 mm annually). We exclusively utilize 100% all-weather, sealed, leak-proof steel container trucks (never open-body trucks with tarpaulins). Furthermore, your wooden furniture, mattresses, sofas, and delicate electronics are wrapped in waterproof stretch film, heavy bubble sheets, corrugated cardboard, and silica moisture-absorption pouches.',
    ],
  },
  {
    q: 'How far in advance should I book my relocation from Chandigarh to Dehradun?',
    a: [
      'We recommend booking your Chandigarh to Dehradun relocation 3 to 5 days in advance. For month-end relocations, academic transfer seasons, or long holiday weekends, reserving 7 days ahead guarantees your preferred morning packing slot, dedicated enclosed container vehicle size, and confirmed same-day delivery schedule.',
    ],
  },
];

export default function ChandigarhToDehradunPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Dehradun move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Dehradun',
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
                  name: 'Dehradun',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Dehradun',
                    addressRegion: 'Uttarakhand',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Dehradun Moving Services',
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
        kicker="Direct Shivalik Foothill Corridor · ~170 km via NH 7 & Paonta Sahib"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Dehradun</span>
          </>
        }
        lead="Looking for reliable, verified packers and movers Chandigarh to Dehradun? Apple Logistics provides guaranteed same-day house shifting, defense & institutional relocation, and safe car & bike transport backed by 35+ years of moving excellence. With a 4.9 Google rating across 135+ verified customer reviews, transparent written quotations, and zero hidden charges, we ensure your household goods arrive in flawless condition. Chandigarh se Dehradun ka safar foothill terrain, inter-state border checkposts aur Doon Valley ki unchi-nichi chadaiyon se gujarta hai, isliye vehicle selection aur weatherproof packing alag tarah se hoti hai."
        highlights={[
          'Guaranteed same-day doorstep delivery across Dehradun, Rajpur Road & Vasant Vihar',
          'Defense & institutional relocation clearance for IMA, Garhi Cantt & Clement Town',
          'Small feeder tempo transshipment for narrow foothill lanes and steep gradients',
          'All-risk transit insurance, sealed weatherproof trucks & binding written quotes',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Dehradun move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Dehradun."
        defaultFrom="Chandigarh"
        defaultTo="Dehradun"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Inter-State Foothill Standards</p>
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
              Weatherproof Containers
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
            title="Chandigarh to Dehradun Moving: Quick Facts at a Glance"
            lead="Essential highway distance, travel time, border checkpoints, hill terrain considerations, and operational transit parameters for shifting between Chandigarh Tricity and the capital city of Uttarakhand."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                Chandigarh to Dehradun Moving Quick Facts Table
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
                    <strong>Primary Route (NH 7 / old NH 72):</strong> Chandigarh (Manimajra / Panchkula / Zirakpur) → Raipur Rani → Shahzadpur → Narayangarh / Kala Amb foothills → Paonta Sahib (Yamuna River bridge, HP border) → Herbertpur (Uttarakhand border) → Vikasnagar → Selaqui → Premnagar → Dehradun (Ballupur Chowk / Clock Tower / ISBT / Rajpur Road).<br />
                    <strong>Alternative Expressway Route (NH 344 &amp; NH 307):</strong> Chandigarh → Dera Bassi → Ambala → Yamunanagar → Saharanpur → Mohand Pass / Dat Kali Mandir elevated tunnel corridor (Rajaji National Park buffer zone) → Asharodi checkpost → Dehradun ISBT.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approx. Highway Distance</th>
                  <td>~165–175 km (~170 km from Chandigarh / Manimajra head office to Dehradun Clock Tower, Rajpur Road, Dalanwala, or Vasant Vihar)</td>
                </tr>
                <tr>
                  <th scope="row">Approx. Travel Time</th>
                  <td>
                    3.5 to 4.5 hours by private car; 4.5 to 6 hours for loaded commercial goods container trucks accounting for foothill curves, river bridge crossings, and border checkpost verifications
                  </td>
                </tr>
                <tr>
                  <th scope="row">Typical Transit Window</th>
                  <td>
                    <strong>Guaranteed Same-Day Doorstep Delivery:</strong> Household packing begins in Chandigarh Tricity at 7:30 AM–8:30 AM; container truck departs before 10:30 AM and reaches Dehradun by 2:30 PM–3:30 PM for afternoon unloading, room placement, and bed reassembly.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Border Checkpoints &amp; Tolls</th>
                  <td>
                    Kala Amb / Narayangarh toll plaza, Paonta Sahib (Yamuna bridge HP border entry), Kulhal / Herbertpur (Uttarakhand commercial border checkpost for e-Way bill &amp; green tax clearance), or Asharodi checkpost on the Saharanpur-Mohand corridor.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Dedicated Vehicle Fleet</th>
                  <td>
                    14ft, 17ft, 19ft, and 24ft all-weather sealed steel container trucks with hydraulic tailgates and internal cargo lashing belts. Dedicated small feeder shuttle tempos (Tata Ace / Mahindra Bolero Maxi Truck) provided for narrow foothill residential colonies and steep inclines.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transit Insurance</th>
                  <td>
                    Comprehensive all-risk marine transit insurance (1.2% to 3% declared goods value) covering loading, transit vibration on hill curves, unloading, and accidental physical risk.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Free Survey &amp; Binding Quote</th>
                  <td>
                    Free physical pre-move survey across Chandigarh, Mohali, and Panchkula or instant video inventory audit; written binding quotation with zero hidden fees.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Complete Shifting Rate Card */}
      <section className="section" id="rates">
        <div className="wrap">
          <SectionHead
            id="rates"
            eyebrow="Transparent Route Pricing"
            title="Packers and Movers Chandigarh to Dehradun Rate Card"
            lead="Realistic, itemized cost estimates for household relocations from Chandigarh Tricity to Dehradun. Every quote includes professional 5-layer packing, skilled labor, dedicated closed container transport, toll fees, and basic placement."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="rate-table-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-table-caption" className="sr-only">
                Chandigarh to Dehradun Shifting Cost Estimates by Apartment Size
              </caption>
              <thead>
                <tr>
                  <th scope="col">House Configuration</th>
                  <th scope="col">Packing &amp; Materials</th>
                  <th scope="col">Loading &amp; Handling</th>
                  <th scope="col">Dedicated Truck Freight</th>
                  <th scope="col">Unloading &amp; Placement</th>
                  <th scope="col">Total Estimated Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 BHK Flat / Studio</th>
                  <td>₹3,000 – ₹4,500</td>
                  <td>₹1,800 – ₹2,500</td>
                  <td>₹3,500 – ₹6,000</td>
                  <td>₹1,200 – ₹2,500</td>
                  <td><strong>₹9,500 – ₹15,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment</th>
                  <td>₹4,500 – ₹7,000</td>
                  <td>₹2,500 – ₹3,800</td>
                  <td>₹5,500 – ₹9,500</td>
                  <td>₹2,000 – ₹3,700</td>
                  <td><strong>₹14,500 – ₹24,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Floor / Independent House</th>
                  <td>₹6,500 – ₹10,000</td>
                  <td>₹3,500 – ₹5,500</td>
                  <td>₹8,000 – ₹13,500</td>
                  <td>₹3,000 – ₹4,500</td>
                  <td><strong>₹21,000 – ₹33,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">4 BHK / Villa / Kothi</th>
                  <td>₹9,000 – ₹14,000</td>
                  <td>₹4,500 – ₹7,000</td>
                  <td>₹11,000 – ₹18,000</td>
                  <td>₹3,500 – ₹6,000</td>
                  <td><strong>₹28,000 – ₹45,000</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="svc-box" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-heading)' }}>
              Key Factors Influencing Your Chandigarh to Dehradun Shifting Charges
            </h3>
            <ul className="bullet-list">
              <li>
                <strong>Volume and Nature of Inventory:</strong> Heavy solid sheesham or teak wood furniture, double-door refrigerators, front-load washing machines, home gym equipment, and fragile bone china crockery require higher packing material volume and larger vehicle tonnage (17ft vs. 24ft container).
              </li>
              <li>
                <strong>Origin &amp; Destination Floor Levels:</strong> Shifting from an independent ground floor in Chandigarh Sector 35 to an independent villa in Vasant Vihar incurs standard handling. However, shifting to upper floors (3rd or 4th floor) without service lifts or via exterior spiral staircases requires additional porter manpower and specialized hoist ropes.
              </li>
              <li>
                <strong>Foothill Shuttle Transshipment:</strong> If your destination home in Dehradun is located on narrow residential lanes (such as Old Dalanwala, Karanpur, Paltan Bazar, or steep hillsides on Old Rajpur Road) where large commercial container trucks cannot enter, a local shuttle tempo (Tata Ace / Mahindra Bolero) is utilized for secondary transshipment (typically ₹1,500 to ₹3,000 per shuttle trip).
              </li>
              <li>
                <strong>Inter-State Taxes &amp; Tolls:</strong> Commercial transportation between Chandigarh and Dehradun traverses three states (Chandigarh UT, Haryana, Himachal Pradesh at Paonta Sahib, and Uttarakhand at Herbertpur). Applicable highway tolls and statutory Uttarakhand commercial border green tax / entry cess are itemized transparently in your written quote.
              </li>
              <li>
                <strong>Optional Value-Added Services:</strong> Professional AC uninstallation and re-installation, wall-mounted LED TV unmounting with wooden crating, specialized grand piano shifting, and modular wardrobe dismantling by master carpenters.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Car and Bike Transportation Rates */}
      <section className="section bg-light" id="vehicle-transport">
        <div className="wrap">
          <SectionHead
            id="vehicle-transport"
            eyebrow="Specialized Vehicle Carrier"
            title="Car and Bike Transportation Charges: Chandigarh to Dehradun"
            lead="Safely transport your personal car, scooter, or luxury motorcycle between Chandigarh Tricity and Dehradun with sealed carriers, hydraulic ramps, and all-risk transit protection."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="vehicle-rate-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="vehicle-rate-caption" className="sr-only">
                Chandigarh to Dehradun Car and Two-Wheeler Shipping Charges
              </caption>
              <thead>
                <tr>
                  <th scope="col">Vehicle Type / Category</th>
                  <th scope="col">Example Models</th>
                  <th scope="col">Carrier Type</th>
                  <th scope="col">Transit Time</th>
                  <th scope="col">Estimated Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Standard Hatchback</th>
                  <td>Maruti Alto, WagonR, Swift, Hyundai i10, Tata Tiago</td>
                  <td>Enclosed Hydraulic Car Carrier / Dedicated Container</td>
                  <td>Same Day to 24 Hours</td>
                  <td><strong>₹6,000 – ₹8,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">Compact &amp; Mid-Size Sedan</th>
                  <td>Maruti Dzire, Honda City, Hyundai Verna, Skoda Slavia</td>
                  <td>Enclosed Multi-Car Carrier</td>
                  <td>Same Day to 24 Hours</td>
                  <td><strong>₹7,000 – ₹10,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">Compact / Mid-Size SUV</th>
                  <td>Hyundai Creta, Kia Seltos, Maruti Brezza, Tata Nexon</td>
                  <td>Enclosed Hydraulic Car Carrier</td>
                  <td>Same Day to 24 Hours</td>
                  <td><strong>₹8,000 – ₹12,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">Large 7-Seater / Luxury SUV</th>
                  <td>Toyota Innova Hycross, Fortuner, Mahindra XUV700, Harrier</td>
                  <td>Specialized Enclosed Carrier</td>
                  <td>Same Day to 24 Hours</td>
                  <td><strong>₹9,500 – ₹14,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">Standard Commuter Motorcycle / Scooter</th>
                  <td>Hero Splendor, Honda Activa, TVS Jupiter, Bajaj Pulsar</td>
                  <td>Multi-Layer Foam Crated / Dedicated Covered Carrier</td>
                  <td>Same Day to 24 Hours</td>
                  <td><strong>₹2,500 – ₹3,800</strong></td>
                </tr>
                <tr>
                  <th scope="row">Cruiser / Sports / Adventure Bike</th>
                  <td>Royal Enfield Classic 350, Himalayan, Hunter, KTM 390</td>
                  <td>Custom Wooden Crate / Wheel-Chocked Enclosed Truck</td>
                  <td>Same Day to 24 Hours</td>
                  <td><strong>₹3,500 – ₹5,200</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="svc-box" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-heading)' }}>
              Apple Logistics Vehicle Protection Protocols
            </h3>
            <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '1rem' }}>
              <div className="card" style={{ padding: '1.25rem' }}>
                <h4 style={{ fontWeight: 600, color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                  <Icon name="check" style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} />
                  360° Digital Inspection
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                  Prior to loading in Chandigarh, our supervisor conducts a comprehensive exterior inspection, documenting preexisting scratches, fuel levels, and odometer reading on your signed Vehicle Condition Report (VCR).
                </p>
              </div>
              <div className="card" style={{ padding: '1.25rem' }}>
                <h4 style={{ fontWeight: 600, color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                  <Icon name="shield" style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} />
                  Hydraulic Ramps &amp; Wheel Chocks
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                  Vehicles are driven aboard via smooth hydraulic ramps to eliminate underbody scraping. Heavy-duty wheel chocks and 4-point pneumatic ratchet tie-downs lock wheels firmly against hill road vibrations.
                </p>
              </div>
              <div className="card" style={{ padding: '1.25rem' }}>
                <h4 style={{ fontWeight: 600, color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                  <Icon name="truck" style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} />
                  Multi-Layer Bike Crating
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                  Two-wheelers receive high-density foam padding on fuel tanks, bubble wrapping over rearview mirrors and indicators, headlight protectors, and custom wooden crating for premium cruiser bikes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Services Section */}
      <section className="section" id="services">
        <div className="wrap">
          <SectionHead
            id="services"
            eyebrow="End-to-End Shifting Solutions"
            title="Our Moving Services from Chandigarh to Dehradun"
            lead="Comprehensive relocation solutions customized for homeowners, defense officers, academic faculty, doctors, and businesses relocating between Chandigarh Tricity and Dehradun."
          />
          <div className="svc-grid">
            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="home" />
              </div>
              <h3>
                <AppLink href="/house-shifting">House Shifting Services</AppLink>
              </h3>
              <p>
                Complete residential relocation from 1 BHK studio apartments to expansive luxury villas. We provide 5-layer packing, master carpenter furniture dismantling, hydraulic bed handling, and meticulous reassembly in your new Dehradun home.
              </p>
              <AppLink href="/house-shifting" className="svc-link">
                Explore House Shifting →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="office" />
              </div>
              <h3>
                <AppLink href="/office-shifting">Office &amp; Corporate Relocation</AppLink>
              </h3>
              <p>
                Zero-downtime commercial and institutional shifting. We handle high-value server racks, office workstations, executive desks, conference setups, and archive records with antistatic wrapping, color-coded labeling, and weekend schedules.
              </p>
              <AppLink href="/office-shifting" className="svc-link">
                Explore Office Shifting →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="truck" />
              </div>
              <h3>
                <AppLink href="/car-transportation">Car Transportation</AppLink>
              </h3>
              <p>
                Doorstep pickup and enclosed car carrier transit from Chandigarh Tricity to Dehradun. Features hydraulic ramp loading, wheel chocks, live GPS updates, zero road wear, and full transit insurance coverage.
              </p>
              <AppLink href="/car-transportation" className="svc-link">
                Explore Car Transport →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="truck" />
              </div>
              <h3>
                <AppLink href="/bike-transportation">Bike &amp; Two-Wheeler Relocation</AppLink>
              </h3>
              <p>
                Damage-free two-wheeler transport for scooters, commuter bikes, and luxury cruisers. Multi-layer foam padding, mirror crating, scratch-resistant stretch film, and secure strapping in covered carriers.
              </p>
              <AppLink href="/bike-transportation" className="svc-link">
                Explore Bike Relocation →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="shield" />
              </div>
              <h3>
                <AppLink href="/warehouse-storage">Warehouse &amp; Secure Storage</AppLink>
              </h3>
              <p>
                Clean, climate-controlled, pest-managed warehousing in Chandigarh Tricity and regional hubs. Flexible short-term and long-term household storage with 24×7 CCTV surveillance, fire alarms, and palletized stacking.
              </p>
              <AppLink href="/warehouse-storage" className="svc-link">
                Explore Warehousing →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="check" />
              </div>
              <h3>
                <AppLink href="/contact-us">Defense &amp; Institutional Transfers</AppLink>
              </h3>
              <p>
                Specialized relocation for defense personnel posted to IMA, Clement Town, and Garhi Cantt, as well as scientists and faculty joining FRI, WII, or Dehradun universities. We provide GST invoices and documentation for official claims.
              </p>
              <AppLink href="/contact-us" className="svc-link">
                Book Institutional Move →
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Ground Realities & Local Logistics in Dehradun (Rich Informative Section) */}
      <section className="section bg-light" id="dehradun-ground-realities">
        <div className="wrap">
          <SectionHead
            id="dehradun-ground-realities"
            eyebrow="Local Foothill Expertise"
            title="Moving in Dehradun: Essential Ground Realities &amp; Local Logistics You Must Know"
            lead="Relocating to Dehradun is vastly different from moving across plains cities. From Shivalik foothill ascents and inter-state border checkposts to defense cantonment gate passes and monsoon cloudbursts, here is how our local knowledge prevents moving headaches."
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '1.5rem' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '0.75rem' }}>
                1. Foothill Valley Topography, Hairpin Curves &amp; Steep Residential Gradients
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                Dehradun is nestled in the Doon Valley at an elevation of approximately 2,200 feet, nestled between the Shivalik Hills and the Lesser Himalayas. As you move towards northern and eastern neighborhoods such as <strong>Rajpur Road, Malsi, Old Rajpur, Kairwaan, Mussoorie Diversion, and upper Sahastradhara Road</strong>, the road incline increases sharply with multiple narrow turns and steep residential entry ramps.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
                Large multi-axle 19-foot or 24-foot container trucks face turning radius limitations and cannot negotiate the steep inclines of private driveways or narrow hillside cul-de-sacs. Our logistics team assesses your destination layout during the pre-move survey. For steep terrain sectors, we either dispatch custom-sized 14-foot container vehicles or stage our main container truck at lower arterial points (near Pacific Mall or IT Park) and complete the final doorstep delivery via compact feeder shuttle tempos equipped with experienced hill-moving porters.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '0.75rem' }}>
                2. Inter-State Highway Formalities: Crossing Chandigarh, Haryana, Himachal &amp; Uttarakhand
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                The journey from Chandigarh to Dehradun is an inter-state transit that spans four distinct administrative jurisdictions: <strong>Chandigarh Union Territory, Haryana (Panchkula / Raipur Rani / Narayangarh), Himachal Pradesh (Paonta Sahib), and Uttarakhand (Herbertpur / Dehradun)</strong>.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
                At border points—particularly the Yamuna river bridge crossing into Paonta Sahib and the Kulhal / Herbertpur commercial border post into Uttarakhand—commercial goods vehicles are subject to physical verification of e-Way bills, driver credentials, vehicle fitness certificates, and payment of the Uttarakhand commercial green tax / entry cess. Inexperienced moving contractors who lack valid inter-state national carrier permits or delay statutory tax payments frequently get detained at border checkposts for 6 to 12 hours. Apple Logistics maintains permanent commercial fleet permits and prepares all digital e-Way documentation in advance, ensuring uninterrupted transit through border toll plazas.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '0.75rem' }}>
                3. Rajaji National Park Wildlife Corridor Regulations (Mohand Pass Route)
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                When operating via the southern corridor connecting Saharanpur to Dehradun (NH 307 via Chhutmalpur and the Dat Kali Mandir tunnel), commercial vehicles traverse the eco-sensitive buffer zone of <strong>Rajaji National Park and Tiger Reserve</strong>. This corridor has now been upgraded with an elevated wildlife expressway stretch, but strict environmental and wildlife preservation rules remain strictly enforced by the Uttarakhand Forest Department.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
                Heavy vehicles must adhere to strict 30 km/h speed limits, a total prohibition on air horn usage, and mandatory stop-checks at the Asharodi forest checkpost. Night-time movement of commercial freight is heavily regulated to protect wild elephant and leopard migration corridors. Apple Logistics drivers are specifically trained in eco-zone navigation and schedule departures from Chandigarh so that all forest transit occurs comfortably during daytime clearance windows.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '0.75rem' }}>
                4. Defense Establishments &amp; Cantonment Board Protocols (IMA, Garhi Cantt, Clement Town)
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                Dehradun is one of India&apos;s premier military and scientific hubs. A significant portion of incoming relocations from Chandigarh Tricity (particularly Chandimandir Western Command and Air Force Station Chandigarh) are bound for military installations, including the <strong>Indian Military Academy (IMA Chakrata Road / Premnagar), Clement Town Cantonment, Garhi Cantt, Birpur Military Station, Forest Research Institute (FRI), Wildlife Institute of India (WII), and ONGC Tel Bhavan</strong>.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
                Entering these defense and government campuses requires strict compliance with military police checkpoints. Commercial transport trucks are prohibited from entering residential quarters during morning training and PT parade hours (typically 06:00 AM to 09:00 AM). Our crew coordinators verify all driver Aadhaar cards, commercial insurance papers, and helper identity documents 24 hours prior to dispatch. We liaise with the relocating officer or administrative officer to issue necessary gate entry passes, ensuring zero friction at military gates.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '0.75rem' }}>
                5. Old Dehradun Narrow Lanes vs Modern Townships &amp; High-Rise Societies
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                Dehradun presents a sharp logistical contrast between its historic colonial city core and its modern sprawling residential suburbs:
              </p>
              <ul className="bullet-list" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
                <li>
                  <strong>Historic &amp; Traditional Core:</strong> Areas such as <em>Paltan Bazar, Dhamawala, Dispensary Road, Karanpur, Jhanda Mohalla, Chukkuwala, and Old Dalanwala</em> feature narrow single-lane lanes with low-hanging electrical wires, tight turns, and heavy local pedestrian and scooter traffic. Municipal regulations prohibit daytime entry of heavy commercial trucks (09:00 AM to 08:30 PM). For these deliveries, we stage the primary truck at designated perimeter lots (near Parade Ground or Rispana) and complete rapid unloading using small Tata Ace tempos.
                </li>
                <li>
                  <strong>Modern Planned Townships &amp; Societies:</strong> Localities such as <em>Vasant Vihar, Dalanwala (Circular Road), Jakhan, Pacific Golf Estate (Sahastradhara Road), Windlass River Valley (Haridwar Road), Siddharth City, Turner Road Clement Town, and GMS Road</em> have wide paved avenues. However, high-rise gated societies require security gate pre-registration, payment of society move-in security deposits, elevator wall-padding protection, and service lift booking between 10:00 AM and 05:00 PM.
                </li>
              </ul>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
                Our operations team contacts the destination society management or apartment RWA ahead of arrival to reserve service elevators and obtain unloading permits, eliminating costly unloading delays.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '0.75rem' }}>
                6. Monsoon Torrential Rains &amp; Moisture-Proof Packing Safeguards
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                The Doon Valley is notorious for its prolonged and intense monsoon seasons, with annual precipitation frequently exceeding 2,000 mm. Sudden cloudbursts and torrential foothill showers are common even during pre-monsoon and post-monsoon transition months. Open-body trucks covered with simple plastic tarpaulins—often used by amateur movers—inevitably suffer water leakage, leading to soaked mattresses, warped wooden furniture, and rusted appliances.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
                Apple Logistics enforces a strict zero-open-truck policy on the Chandigarh-Dehradun route. All goods travel in 100% all-weather, sealed, rubber-gasketed steel containers. Furthermore, our crew applies specialized 5-layer protective packing: high-grade corrugated sheets, thick bubble wrap, heavy stretch film wrapping for complete moisture sealing, and industrial silica gel desiccant pouches inside electronic cartons to prevent condensation damage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Dehradun Neighborhood Moving Guide: Zone-by-Zone Logistics */}
      <section className="section" id="dehradun-neighborhood-guide">
        <div className="wrap">
          <SectionHead
            id="dehradun-neighborhood-guide"
            eyebrow="Hyperlocal City Intelligence"
            title="Dehradun Moving Guide: Zone-by-Zone Delivery &amp; Access Logistics"
            lead="Every locality in Dehradun has unique access rules, road widths, and terrain characteristics. Here is how Apple Logistics plans seamless delivery across every major residential and commercial pocket."
          />
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Zone 1: Northern Foothills &amp; Mussoorie Ridge
              </h3>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                Rajpur Road, Old Rajpur, Jakhan, Malsi, Kairwaan, Mussoorie Diversion
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Characterized by sprawling independent estates, luxury kothis, and boutique residential societies built along rising hill slopes. While main Rajpur Road is a wide multilane avenue, internal private residential roads (such as near Sai Mandir, Old Rajpur, or Malsi Deer Park) feature sharp 25-degree gradient inclines and low telephone wires. We utilize 14-foot low-wheelbase container trucks or small shuttle pickups to eliminate risks of underbody scraping or blind-curve blockages.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Zone 2: Established Central &amp; Green Enclaves
              </h3>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                Vasant Vihar, Dalanwala, Race Course, Subhash Road, EC Road
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Dehradun&apos;s most prestigious residential sectors, known for heritage colonial bungalows, lush litchi orchards, and wide tree-lined avenues. Large 17ft and 19ft closed container trucks easily access main avenues. However, Dalanwala&apos;s internal circular lanes often have mature municipal tree canopies requiring careful container height alignment. In Vasant Vihar, independent ground-floor homes allow rapid unloading and direct room placement within 3 to 4 hours.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Zone 3: Modern High-Rise &amp; IT Hubs
              </h3>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                Sahastradhara Road, IT Park, Pacific Golf Estate, Haridwar Bypass
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Home to Dehradun&apos;s booming tech professionals and modern high-rise gated societies. Multi-story developments like Pacific Golf Estate have strict resident welfare association (RWA) moving protocols: service elevator reservation windows (10:00 AM to 05:00 PM), security deposit receipts, and mandatory lift wall padding. Our crew arrives pre-equipped with elevator foam blankets and coordinates gate permissions with estate facility managers.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Zone 4: Defense &amp; Scientific Establishments
              </h3>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                Premnagar, IMA Campus, Garhi Cantt, Birpur, Clement Town, FRI
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Encompasses military cantonments and premier central government research institutes. Commercial vehicles require formal gate passes verified against the officer&apos;s transfer order. Moving is strictly restricted during morning military physical training and parade hours (06:00 AM to 09:00 AM). Our crew supervisor carries verified Aadhaar cards, commercial vehicle insurance, and pollution certificates for effortless gate entry clearance.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Zone 5: Western Commercial &amp; Industrial Corridor
              </h3>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                Chakrata Road, Selaqui Industrial Area, Vikasnagar, Herbertpur
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                The prime entry corridor connecting Paonta Sahib into Dehradun valley. Selaqui hosts prominent pharmaceutical companies, engineering colleges, and manufacturing facilities. Wide national highway access makes large 24-foot container transport seamless. For employee relocations into university staff quarters or industrial company townships, we offer direct dock unloading and immediate modular furniture setup.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Zone 6: Historic Downtown &amp; Commercial Markets
              </h3>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                Paltan Bazar, Karanpur, Dhamawala, Chukkuwala, Dispensary Road
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Dense heritage quarters near the historic Clock Tower (Ghanta Ghar). Narrow cobblestone gullies, tight right-angle turns, and heavy daytime pedestrian and e-rickshaw traffic prevent large truck entry from 09:00 AM to 08:30 PM. We stage our primary container truck near Parade Ground or Rispana Bridge and execute swift transshipment using small Tata Ace tempos during early morning or evening clearance windows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Room-by-Room Packing Protocols */}
      <section className="section bg-light" id="packing-protocols">
        <div className="wrap">
          <SectionHead
            id="packing-protocols"
            eyebrow="Damage-Free Guarantee"
            title="Room-by-Room Packing Protocols for Foothill Transit"
            lead="Hill highways subject cargo to continuous lateral motion, gear shifting, and sudden braking. Here is how our specialized multi-layer packing shields every room in your house."
          />
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Icon name="home" style={{ color: 'var(--color-accent)', fontSize: '1.5rem' }} />
                <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', margin: 0 }}>
                  Kitchen &amp; Fragile Crockery
                </h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Every bone china plate, crystal glass, and ceramic bowl is individually wrapped in biodegradable honeycomb paper followed by bubble wrap. Items are packed vertically inside double-walled, 7-ply corrugated dish-packs with interior foam cell dividers and clearly labeled &ldquo;Fragile / This Side Up&rdquo;.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Icon name="shield" style={{ color: 'var(--color-accent)', fontSize: '1.5rem' }} />
                <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', margin: 0 }}>
                  Living Room &amp; Entertainment
                </h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Large LED/OLED televisions are unmounted and secured inside heavy custom wooden screen crates lined with thermocol corner protectors. Luxury leather or fabric sofas receive 3-layer protection: breathable soft foam underlay, bubble wrap, and waterproof plastic stretch film to guard against road grime and rain.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Icon name="box" style={{ color: 'var(--color-accent)', fontSize: '1.5rem' }} />
                <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', margin: 0 }}>
                  Bedrooms &amp; Hydraulic Furniture
                </h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                King and queen beds with hydraulic storage, modular wardrobes, and study desks are systematically disassembled by our master carpenters. Screws and brackets are sealed in numbered ziplock bags taped to the corresponding furniture frames. Premium mattresses are encased in heavy-gauge virgin polythene sleeves.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Icon name="check" style={{ color: 'var(--color-accent)', fontSize: '1.5rem' }} />
                <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', margin: 0 }}>
                  Terrace Gardens &amp; Sacred Mandirs
                </h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                Dehradun&apos;s serene valley lifestyle inspires many families to relocate extensive potted terrace gardens. Plants are watered 24 hours prior, potted in plastic drainage saucers, and secured in ventilated rear bays. Handcrafted marble or wooden home mandirs are dismantled, bubble-cushioned, and crated with utmost cultural reverence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Why Choose Apple Logistics */}
      <section className="section" id="why-choose-us">
        <div className="wrap">
          <SectionHead
            id="why-choose-us"
            eyebrow="The Apple Logistics Edge"
            title="Why Families &amp; Professionals Trust Apple Logistics for Chandigarh to Dehradun Moves"
            lead="Over three and a half decades of verified moving heritage, thousands of successful inter-state relocations, and an uncompromising commitment to customer satisfaction."
          />
          <div className="features-grid">
            <div className="card feature-card">
              <div className="feature-icon">
                <Icon name="shield" />
              </div>
              <h3>35+ Years Moving Heritage</h3>
              <p>
                Established in 1989 with head offices in Manimajra (Chandigarh Sector 13), we have managed thousands of intercity relocations across Northern India with unmatched reliability.
              </p>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Icon name="check" />
              </div>
              <h3>4.9 Google Rating (135+ Reviews)</h3>
              <p>
                Consistently ranked as the top-rated moving company in Chandigarh Tricity. Genuine testimonials from defense personnel, corporate executives, doctors, and homeowners.
              </p>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Icon name="truck" />
              </div>
              <h3>Owned Weatherproof Containers</h3>
              <p>
                We do not outsource your move to third-party brokers. We operate our own fleet of GPS-tracked, sealed, all-weather closed container trucks equipped with cargo safety belts.
              </p>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Icon name="team" />
              </div>
              <h3>Trained In-House Crew &amp; Carpenters</h3>
              <p>
                Our polite, uniform-clad moving crews are permanent company employees, background-verified, and master-trained in modular furniture dismantling, hydraulic bed handling, and careful packing.
              </p>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Icon name="phone" />
              </div>
              <h3>Guaranteed Same-Day Doorstep Delivery</h3>
              <p>
                With a manageable 170 km highway distance, our streamlined logistics guarantee that goods packed and loaded in Chandigarh in the morning reach Dehradun for afternoon unloading.
              </p>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Icon name="home" />
              </div>
              <h3>Zero Hidden Fees Guarantee</h3>
              <p>
                Every quotation provided by Apple Logistics is comprehensive, itemized, and binding. We never demand unquoted surcharges for highway tolls, driver allowances, or flight staircases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Step-by-Step Moving Process */}
      <section className="section bg-light" id="process">
        <div className="wrap">
          <SectionHead
            id="process"
            eyebrow="Smooth &amp; Systematic"
            title="How Your Chandigarh to Dehradun Move Works: Step-by-Step"
            lead="Our time-tested 5-phase relocation methodology ensures that your household belongings are protected, tracked, and delivered without a single scratched surface."
          />
          <div className="steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-accent)', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>
                1
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Pre-Move Survey &amp; Binding Quotation
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                Our field surveyor visits your home in Chandigarh, Mohali, or Panchkula (or conducts a detailed video audit) to document inventory volume, assess furniture dismantling needs, and provide a clear written quote.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-accent)', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>
                2
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                5-Layer Multi-Material Protective Packing
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                On moving morning (07:30 AM), our team arrives with premium corrugated boxes, heavy bubble film, foam corner guards, and stretch wrap. Fragile crockery, glassware, and electronics receive specialized cushioning.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-accent)', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>
                3
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Scientific Container Loading &amp; Cargo Strapping
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                Heavy goods and solid furniture are balanced along the vehicle floorboard and secured with heavy-duty ratchet lashing belts to withstand foothill braking and hairpin turns without shifting.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-accent)', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>
                4
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Express Highway Transit &amp; Border Clearance
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                The container truck departs Chandigarh via NH 7 (Panchkula-Paonta Sahib corridor) or NH 344/307. Our operations desk tracks the truck via GPS and coordinates swift e-Way bill and green cess clearance at the Herbertpur border.
              </p>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-accent)', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>
                5
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                Doorstep Delivery, Room Placement &amp; Reassembly
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                Upon reaching your new home in Dehradun, our crew unloads each item carefully, places furniture and cartons in designated rooms, reassembles double beds and dining tables, and removes empty packing debris.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Real Moving Photos & Customer Reviews */}
      <section className="section" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Verified Client Testimonials"
            title="Real Shifting Experiences: Chandigarh to Dehradun Relocations"
            lead="Read genuine feedback from families, defense officers, and faculty members who relocated between Chandigarh Tricity and Dehradun with Apple Logistics."
          />

          {/* Real Work Photos Gallery */}
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/household-goods-packed.jpg"
                alt="Household goods packed and wrapped securely for Chandigarh to Dehradun move"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Multi-Layer Household Packing
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  Heavy-duty corrugated boxes and moisture-resistant stretch film applied for safe Doon Valley transit.
                </p>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/apple-logistics-moving-truck.jpg"
                alt="Apple Logistics closed container truck ready for Chandigarh to Dehradun highway transit"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Dedicated Closed Container Truck
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  All-weather sealed steel container avoiding rain damage and dust on the NH 7 Shivalik corridor.
                </p>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/bullet-motorcycle-packing.jpg"
                alt="Royal Enfield motorcycle packed with foam padding for Chandigarh to Dehradun transport"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Specialized Two-Wheeler Shipping
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  Royal Enfield cruiser motorcycle with foam handlebar wrapping and wheel-chocked transport.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;I was transferred from Panjab University Chandigarh to an academic research institute in Dehradun. Shifting a full 3 BHK house with huge bookshelves and fragile lab reference materials seemed daunting. Apple Logistics arrived at our Sector 38 West house sharp at 7:30 AM. Their carpenters dismantled our hydraulic storage beds and study units flawlessly. By 3:30 PM, the container was outside our new home in Vasant Vihar, Dehradun. Unloading and reassembly were finished by evening. Exceptional same-day delivery!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Dr. Alok Nautiyal</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  3 BHK Relocation · Sector 38 West, Chandigarh to Vasant Vihar, Dehradun
                </span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;We relocated our 2 BHK apartment from Sector 68 Mohali to Pacific Golf Estate on Sahastradhara Road, Dehradun, along with our Hyundai Creta. I was worried about the steep climb up Sahastradhara Road and the tight security rules in our gated society. Apple Logistics handled everything smoothly. The car was transported on a dedicated hydraulic enclosed carrier without a scratch, and the household container arrived on time. The crew even coordinated with the society management to use the service lift. Top-class professionalism.&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Meenakshi Rawat</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  2 BHK Household + Car Shifting · Sector 68, Mohali to Sahastradhara Road, Dehradun
                </span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;As an army officer moving on military posting from Chandimandir Cantt to Garhi Cantt / Birpur in Dehradun, I needed a moving partner who understood defense gate pass protocols and provided valid GST documentation for claim reimbursement. Apple Logistics was outstanding. All crew members had verified identity documents, and they coordinated with military police gates outside regular parade hours. My Royal Enfield Himalayan arrived in a custom crate in mint condition. Strongly recommended for defense personnel!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Major Vikramaditya Chauhan</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  Defense Relocation + Bike · Chandimandir Cantt, Panchkula to Garhi Cantt, Dehradun
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="section bg-light" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Got Questions?"
            title="Frequently Asked Questions: Chandigarh to Dehradun Relocation"
            lead="Clear, straightforward answers about moving costs, transit timelines, highway routes, vehicle shipping, and local delivery in Dehradun."
          />
          <div className="faq-grid" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.5rem' }}>
            {FAQS.map((faq, idx) => (
              <div key={idx} className="card" style={{ padding: '1.75rem' }}>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                  {faq.q}
                </h3>
                {faq.a.map((ans, aidx) => (
                  <p key={aidx} style={{ color: 'var(--color-muted)', lineHeight: 1.65, margin: 0 }}>
                    {ans}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Route Network & Related Corridors */}
      <section className="section" id="related-corridors">
        <div className="wrap">
          <SectionHead
            id="related-corridors"
            eyebrow="Northern India Transit Network"
            title="Popular Shifting Corridors from Chandigarh Tricity"
            lead="Apple Logistics connects Chandigarh, Mohali, Panchkula, and Zirakpur to key commercial hubs and hill stations across Northern India with scheduled container departures."
          />
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/chandigarh-to-shimla-packers-and-movers">Chandigarh to Shimla</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Express hill shifting on NH 5 Himalayan Expressway via Solan and Dharampur.
              </p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/packers-and-movers-chandigarh-to-yamunanagar">Chandigarh to Yamunanagar</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Direct industrial and residential moving via NH 344 through Saha and Mullana.
              </p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/packers-and-movers-chandigarh-to-kurukshetra">Chandigarh to Kurukshetra</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Same-day GT Road relocation to Pipli, Sector 13, and University area.
              </p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/packers-and-movers-chandigarh-to-karnal">Chandigarh to Karnal</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Fast 6-lane NH 44 corridor shifting to Model Town, Sector 12, and NDRI.
              </p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/ambala">Packers &amp; Movers Ambala</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Reliable shifting services for Ambala Cantt, Ambala City, and defense quarters.
              </p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/panchkula">Packers &amp; Movers Panchkula</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Local moving and intercity departures from MDC, Sector 20, and Pinjore.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Call to Action Band */}
      <CtaBand />
    </>
  );
}
