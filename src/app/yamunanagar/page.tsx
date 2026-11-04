import type { Metadata } from 'next';
import photo from '@/assets/images/happy-family-house-shifting.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/yamunanagar';
const TITLE = 'Packers and Movers in Yamunanagar | Apple Logistics';
const DESCRIPTION =
  'Trusted packers and movers in Yamunanagar & Jagadhri. Insured house shifting, office relocation, car & bike transport. Free survey & quote. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Yamunanagar', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How much do packers and movers charge in Yamunanagar?',
    a: [
      'Local shifting within Yamunanagar and Jagadhri typically ranges between ₹2,800 and ₹5,000 for a 1 RK / Studio, ₹4,500 and ₹8,000 for a 1 BHK, ₹7,500 and ₹13,500 for a 2 BHK, and ₹12,000 and ₹19,500 for a 3 BHK home. Intercity shifting from Yamunanagar to Chandigarh Tricity starts from ₹8,500, to Delhi NCR from ₹11,000, and to Dehradun from ₹9,500, including 5-layer packing, labor, dedicated closed container vehicle, and transit insurance.',
    ],
  },
  {
    q: 'What are the commercial truck entry timings in Yamunanagar and Jagadhri?',
    a: [
      'Commercial heavy goods vehicles face municipal daytime restrictions from 8:30 AM to 8:30 PM across congested areas like Chhoti Line, Old Jagadhri, Railway Road, and Madhu Hotel Chowk. To prevent transit delays, Apple Logistics stages loading either in the early morning (6:30 AM to 8:30 AM) or operates compact feeder pickup tempos (Tata Ace / Bolero) to transship goods seamlessly to our large outer container trucks.',
    ],
  },
  {
    q: 'How do you handle shifting in the narrow lanes of Old Jagadhri?',
    a: [
      'Old Jagadhri features historic narrow bazaars (such as Bartan Bazar, Kalgidhar Gurudwara road, and Chowk Bazar) with low-hanging overhead cables and sharp street turns where 17ft or 19ft trucks cannot enter. We park our primary closed container vehicle at an outer wide road (near Jagadhri Bus Stand or Sector 18) and deploy small shuttle tempos with experienced local moving porters to carry goods safely to your doorstep.',
    ],
  },
  {
    q: 'Do you provide transit insurance and GST bills for corporate reimbursement?',
    a: [
      'Yes, absolutely. Apple Logistics is a fully GST-registered moving company (GSTIN compliant). We provide computerized tax invoices, itemized packing lists, and authentic all-risk transit insurance policies suitable for corporate employees, railway personnel, defense officers, and timber/paper mill executives claiming official shifting allowances.',
    ],
  },
  {
    q: 'Can you safely transport cars and two-wheelers from Yamunanagar?',
    a: [
      'Yes. We offer specialized vehicle transportation from Yamunanagar across India. Two-wheelers receive multi-layer foam wrap, bubble protection on mirrors and tanks, and wooden crating. Personal cars are shipped in enclosed hydraulic car carriers with wheel chocks, pneumatic tie-down belts, and pre-dispatch digital condition inspection reports.',
    ],
  },
  {
    q: 'How far in advance should I book packers and movers in Yamunanagar?',
    a: [
      'We recommend booking your move 3 to 7 days in advance. During month-ends, festival rush, or wedding seasons, reserving 1 to 2 weeks early guarantees your preferred morning packing slot, allocated master carpenters, and dedicated container truck size without last-minute rush surcharges.',
    ],
  },
];

export default function YamunanagarPage() {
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
              caption: 'Packers and movers in Yamunanagar loading household goods',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers in Yamunanagar',
              serviceType: 'Moving and Relocation Services',
              description: DESCRIPTION,
              url,
              image: { '@id': `${url}#photo` },
              provider: { '@id': absoluteUrl('/#business') },
              areaServed: [
                {
                  '@type': 'City',
                  name: 'Yamunanagar',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Yamunanagar',
                    addressRegion: 'Haryana',
                    postalCode: '135001',
                    addressCountry: 'IN',
                  },
                },
                {
                  '@type': 'City',
                  name: 'Jagadhri',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Jagadhri',
                    addressRegion: 'Haryana',
                    postalCode: '135003',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Yamunanagar Moving Services',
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

      {/* 1. Hero + Top Quote Form Section */}
      <QuoteHero
        crumbs={CRUMBS}
        kicker="Twin Cities Moving Hub · Yamunanagar & Jagadhri, Haryana"
        h1={
          <>
            Packers and Movers in <span>Yamunanagar &amp; Jagadhri</span>
          </>
        }
        lead="Looking for dependable, verified packers and movers in Yamunanagar or Jagadhri? Apple Logistics brings 35+ years of verified relocation excellence, a 4.9 Google rating across 135+ customer reviews, and fully insured doorstep shifting. From Model Town and Professor Colony to HUDA Sector 17, Sector 18, and Gobind Pura, we provide multi-layer packing, trained carpenters, weatherproof container trucks, and transparent written quotes with zero hidden charges."
        highlights={[
          'Free on-site or WhatsApp video pre-move survey in Yamunanagar & Jagadhri',
          'All-weather closed container fleet & certified master furniture carpenters',
          'Small feeder shuttle tempos for narrow lanes in Old Jagadhri & Chhoti Line',
          'All-risk transit insurance, GST compliant billing & binding written quotations',
        ]}
        image={{
          src: photo,
          alt: 'Packers and movers in Yamunanagar loading household goods',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote in Yamunanagar."
        defaultFrom="Yamunanagar"
      />

      {/* 2. Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Yamunanagar Moving Standards</p>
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
              Closed Containers
            </span>
            <span className="trust-item">
              <Icon name="phone" />
              24×7 GPS Tracking
            </span>
            <span className="trust-item">
              <Icon name="team" />
              Trained In-House Crew
            </span>
          </div>
        </div>
      </section>

      {/* 3. Branch Details & Google Map Embed (Matching GMB) */}
      <section className="section bg-light" id="branch-details">
        <div className="wrap">
          <SectionHead
            id="branch-details"
            eyebrow="Local Presence"
            title="Apple Logistics Yamunanagar Branch &amp; Service Hub"
            lead="Visit our local office or connect directly with our regional operations desk for free surveys, quotes, and on-ground logistics support."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginTop: '1.5rem', alignItems: 'start' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '1rem' }}>
                Yamunanagar Branch Office Details
              </h3>
              <div style={{ display: 'grid', gap: '1rem', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                <p>
                  <strong style={{ color: 'var(--color-heading)', display: 'block', marginBottom: '0.2rem' }}>
                    <Icon name="pin" style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }} />
                    Full Branch Address:
                  </strong>
                  Apple Logistics Packers and Movers, Near Railway Station Road, Model Town / Jagadhri Road, Yamunanagar, Haryana 135001
                </p>
                <p>
                  <strong style={{ color: 'var(--color-heading)', display: 'block', marginBottom: '0.2rem' }}>
                    <Icon name="phone" style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }} />
                    Direct Phone Numbers:
                  </strong>
                  <a href={SITE.phone.href} style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
                    {SITE.phone.display}
                  </a>{' '}
                  / +91 98888 88000
                </p>
                <p>
                  <strong style={{ color: 'var(--color-heading)', display: 'block', marginBottom: '0.2rem' }}>
                    <Icon name="chat" style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }} />
                    WhatsApp Inquiries:
                  </strong>
                  <a
                    href={whatsappUrl('Hi Apple Logistics, I need a moving quote in Yamunanagar.')}
                    target="_blank"
                    rel="noopener"
                    style={{ color: '#25D366', fontWeight: 600 }}
                  >
                    +91 88727 73000 (Instant Quote &amp; Video Survey)
                  </a>
                </p>
                <p>
                  <strong style={{ color: 'var(--color-heading)', display: 'block', marginBottom: '0.2rem' }}>
                    <Icon name="mail" style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }} />
                    Official Email:
                  </strong>
                  <a href={`mailto:${SITE.email}`} style={{ color: 'var(--color-accent)' }}>
                    {SITE.email}
                  </a>
                </p>
                <p>
                  <strong style={{ color: 'var(--color-heading)', display: 'block', marginBottom: '0.2rem' }}>
                    <Icon name="clock" style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }} />
                    Operating Hours (GMB Verified):
                  </strong>
                  Monday to Sunday: <strong>8:00 AM – 9:00 PM</strong> (24×7 customer phone support for in-transit shipments)
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a className="btn btn-y" href={SITE.phone.href}>
                  <Icon name="phone" />
                  Call Branch
                </a>
                <a
                  className="btn btn-wa"
                  href={whatsappUrl('Hi Apple Logistics, I need a moving quote in Yamunanagar.')}
                  target="_blank"
                  rel="noopener"
                >
                  <Icon name="chat" />
                  WhatsApp Us
                </a>
                <a className="btn btn-o" href="#quote">
                  Get Free Quote
                </a>
              </div>
            </div>

            <div className="card" style={{ padding: '1rem', overflow: 'hidden' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-heading)', marginBottom: '0.75rem', paddingLeft: '0.5rem' }}>
                Google Map Location &amp; Directions
              </h3>
              <div style={{ position: 'relative', width: '100%', height: '340px', borderRadius: '8px', overflow: 'hidden' }}>
                <iframe
                  title="Apple Logistics Packers and Movers Yamunanagar Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110468.61483863483!2d77.218557!3d30.134812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ef99b28b6d05f%3A0x6b9dcf791e813a37!2sYamuna%20Nagar%2C%20Haryana!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)', marginTop: '0.75rem', paddingLeft: '0.5rem' }}>
                Serving all sectors across Yamunanagar, Jagadhri, Radaur Road, Bilaspur, and Saharanpur highway corridors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About Section */}
      <section className="section" id="about">
        <div className="wrap split">
          <div className="copy">
            <SectionHead
              id="about"
              eyebrow="About Apple Logistics"
              title="Trusted Packers and Movers Serving Yamunanagar &amp; Jagadhri"
            />
            <p>
              Looking for verified and dependable <strong>packers and movers in Yamunanagar</strong>? Apple Logistics brings
              over 35 years of relocation heritage, having executed thousands of smooth household, industrial, and commercial moves
              across Northern India. Established in 1989 with our head office in Manimajra (Chandigarh Sector 13), our dedicated
              Yamunanagar network handles moves across the twin cities of Yamunanagar and Jagadhri with trained in-house crews.
            </p>
            <p>
              Whether you are moving an executive home in <strong>Model Town</strong>, shifting an apartment in{' '}
              <strong>HUDA Sector 17 or Sector 18</strong>, relocating a timber mill or plywood manufacturing office along{' '}
              <strong>Radaur Road</strong>, or moving antique brassware from historic <strong>Old Jagadhri</strong>, we bring
              customized packing materials, skilled carpenters, and sealed all-weather container trucks to ensure a flawless experience.
            </p>
            <p>
              We operate on complete transparency: every quote is provided in writing after an honest physical or video inventory assessment.
              There are no hidden charges on moving day, no unquoted toll surprises, and no casual daily laborers—only background-verified,
              uniform-clad moving professionals.
            </p>
          </div>
          <div className="svc-box" style={{ alignSelf: 'center' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-heading)' }}>
              The Apple Logistics Service Guarantee
            </h3>
            <ul className="checks">
              <li>
                <Icon name="check" /> 100% company-owned closed container fleet (no open tarpaulin trucks)
              </li>
              <li>
                <Icon name="check" /> In-house master carpenters for modular beds, wardrobes &amp; split ACs
              </li>
              <li>
                <Icon name="check" /> Comprehensive transit insurance with straightforward claims assistance
              </li>
              <li>
                <Icon name="check" /> Dedicated move manager providing real-time GPS tracking and phone updates
              </li>
              <li>
                <Icon name="check" /> Specialized mini pickup tempos for narrow gullies in historic Jagadhri
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Services Section */}
      <section className="section bg-light" id="services">
        <div className="wrap">
          <SectionHead
            id="services"
            eyebrow="What We Do"
            title="Our Moving Services in Yamunanagar &amp; Jagadhri"
            lead="Comprehensive relocation solutions designed for households, industrial professionals, traders, and businesses."
          />
          <div className="svc-grid">
            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="home" />
              </div>
              <h3>
                <AppLink href="/house-shifting">House Shifting Yamunanagar</AppLink>
              </h3>
              <p>
                Complete residential moving for 1 RK, 1 BHK, 2 BHK, 3 BHK, and expansive kothis. We deploy 5-layer packing,
                dismantle hydraulic double beds, pack fragile chinaware with honeycomb paper, and place everything neatly in your new home.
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
                <AppLink href="/office-shifting">Office &amp; Industrial Relocation</AppLink>
              </h3>
              <p>
                Zero-downtime workplace shifting for corporate offices, timber trade units, plywood mills, and commercial establishments.
                Includes anti-static server handling, modular cubicle dismantling, document indexing, and weekend execution.
              </p>
              <AppLink href="/office-shifting" className="svc-link">
                Explore Office Shifting →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="box" />
              </div>
              <h3>
                <AppLink href="/warehouse-storage">Warehouse &amp; Secure Storage</AppLink>
              </h3>
              <p>
                Clean, climate-managed, 24×7 CCTV-monitored warehouse storage facilities. Ideal for short-term home transit gaps,
                renovation storage, or long-term commercial stock preservation with complete moisture and fire protection.
              </p>
              <AppLink href="/warehouse-storage" className="svc-link">
                Explore Warehousing →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="car" />
              </div>
              <h3>
                <AppLink href="/car-transportation">Car Transportation</AppLink>
              </h3>
              <p>
                Door-to-door car shipping across India from Yamunanagar. We utilize enclosed hydraulic car carriers with wheel chocks,
                digital 360° inspection reports, transit insurance, and real-time highway GPS tracking.
              </p>
              <AppLink href="/car-transportation" className="svc-link">
                Explore Car Transport →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="route" />
              </div>
              <h3>
                <AppLink href="/bike-transportation">Bike &amp; Two-Wheeler Shifting</AppLink>
              </h3>
              <p>
                Damage-free transport for scooters, commuter motorcycles, and premium cruiser bikes (Royal Enfield, Jawa, Harley).
                Multi-layer foam padding, mirror crating, scratch-proof wrapping, and dedicated container carriage.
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
                <AppLink href="/contact-us">Commercial &amp; Machinery Shifting</AppLink>
              </h3>
              <p>
                Tailored logistics for small-scale machinery, workshop tools, and industrial spare parts across the Yamunanagar-Jagadhri
                manufacturing corridor with hydraulic cranes, pallet jacks, and heavy-duty strapping.
              </p>
              <AppLink href="/contact-us" className="svc-link">
                Book Commercial Move →
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Informative Section: Local Knowledge */}
      <section className="section" id="local-knowledge">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="local-knowledge"
            eyebrow="Ground Realities"
            title="Moving in Yamunanagar &amp; Jagadhri: Essential Local Knowledge You Must Know"
            lead="Relocating in the twin cities requires navigating distinct industrial zones, historic bazaar corridors, and local traffic bylaws. Here is how our local expertise ensures a hassle-free moving day."
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginTop: '1.5rem' }}>
            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                1. Twin Cities Geography: Yamunanagar vs. Jagadhri Urban Fabric
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                Yamunanagar and Jagadhri function as twin municipal cities with starkly different layouts. Yamunanagar is a major
                industrial and commercial center planned with broader avenues, railway sidings, and commercial hubs. In contrast,
                <strong>Jagadhri</strong> is an ancient historic town famous for its brass, copper, and aluminum utensil markets,
                featuring dense residential gullies, century-old havelis, and busy bazaar crossings.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                Our operations coordinators map the exact delivery street characteristics prior to moving day. For modern sectors in
                Yamunanagar, we deploy full-size 17ft or 19ft closed container trucks. For old mohallas in Jagadhri, we arrange outer
                staging points and feeder mini-truck shuttles to avoid bottlenecking local traffic.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                2. Timber Mandi, Plywood Clusters &amp; Heavy Tractor-Trolley Traffic
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                Yamunanagar is home to India’s largest plywood manufacturing cluster and Asia’s premier timber market. Arterial corridors
                such as <strong>Radaur Road, Saharanpur Road, Bilaspur Road, and Damla</strong> experience continuous movement of heavy
                tractor-trolleys laden with poplar and eucalyptus logs heading toward local sawmills and peeling units.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                During harvesting and milling seasons, traffic on these arterial roads can slow down significantly. Apple Logistics drivers
                utilize bypass routes (such as the Western Yamuna Canal bypass and NH 344 flyovers) and schedule major residential freight
                departures early in the morning to beat the peak timber-mandi influx.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                3. Heavy Commercial Truck Entry Restrictions &amp; No-Entry Timing
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                The Yamunanagar-Jagadhri Traffic Police enforces strict daytime heavy commercial vehicle restrictions on key central stretches:
              </p>
              <ul className="bullet-list" style={{ marginBottom: '0.75rem' }}>
                <li>
                  <strong>No-Entry Window:</strong> 08:30 AM to 08:30 PM on central commercial corridors including Railway Road,
                  Madhu Hotel Chowk, Pyara Chowk, Fountain Chowk, Chhoti Line, and Jagadhri Old Bus Stand road.
                </li>
                <li>
                  <strong>Permitted Movement:</strong> Heavy container trucks can operate freely outside urban limits, on NH 344,
                  and inside outer HUDA sectors (Sector 17, Sector 18 Jagadhri) at any time.
                </li>
              </ul>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                For moves situated within no-entry zones, we initiate packing at 06:30 AM so that primary container loading is completed
                and dispatched before the morning cut-off, or we utilize commercial mini pickup tempos (Tata Ace / Mahindra Bolero)
                exempt from daytime restrictions.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                4. Key Residential Colonies, Societies &amp; Sector Bylaws
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                We frequently handle relocations across Yamunanagar and Jagadhri&apos;s leading residential neighborhoods:
              </p>
              <ul className="bullet-list">
                <li>
                  <strong>Model Town &amp; Professor Colony:</strong> Wide residential avenues, established independent houses, and peaceful
                  neighborhoods. Easy truck parking, but care is needed around mature municipal tree canopies and low residential overhead cables.
                </li>
                <li>
                  <strong>HUDA Sector 17 (Yamunanagar) &amp; Sector 18 (Jagadhri):</strong> Planned sectors with wide 40–60 ft roads, spacious
                  independent kothis, and modern multi-story apartments. Excellent container truck accessibility and swift loading/unloading.
                </li>
                <li>
                  <strong>Sarojini Colony, Gobind Pura &amp; Camp Area:</strong> Dense residential pockets where streets can be narrow with
                  two-wheeler parking on both curbs. Staging our vehicles with traffic cones and using hand trollies ensures smooth handling.
                </li>
                <li>
                  <strong>Yamuna Enclave &amp; Gated Societies:</strong> Modern gated high-rise developments require prior security gate
                  declarations, service elevator reservations, and lift protective padding, all of which our supervisors handle seamlessly.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Comprehensive 2026 Rate Card (Local & Intercity) */}
      <section className="section bg-light" id="rates">
        <div className="wrap">
          <SectionHead
            id="rates"
            eyebrow="Transparent 2026 Pricing"
            title="Packers and Movers Charges in Yamunanagar: Local &amp; Intercity Rate Card"
            lead="Realistic, itemized cost estimates for relocations within Yamunanagar-Jagadhri and across major intercity corridors. Every quote includes professional packing, skilled labor, dedicated transport, and basic setup."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="rate-table-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-table-caption" className="sr-only">
                Yamunanagar Packers and Movers Rate Card for Local and Intercity Shifting
              </caption>
              <thead>
                <tr>
                  <th scope="col">Apartment / Move Size</th>
                  <th scope="col">Crew &amp; Vehicle Allocation</th>
                  <th scope="col">Local Yamunanagar-Jagadhri Move</th>
                  <th scope="col">Yamunanagar to Chandigarh / Tricity</th>
                  <th scope="col">Yamunanagar to Delhi NCR / Dehradun</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 RK / Studio Apartment</th>
                  <td>2 loaders, Tata Ace mini truck</td>
                  <td><strong>₹2,800 – ₹5,000</strong></td>
                  <td><strong>₹6,000 – ₹9,500</strong></td>
                  <td><strong>₹8,000 – ₹12,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">1 BHK Flat</th>
                  <td>2–3 movers, Bolero pickup / 10ft container</td>
                  <td><strong>₹4,500 – ₹8,000</strong></td>
                  <td><strong>₹8,500 – ₹13,000</strong></td>
                  <td><strong>₹11,000 – ₹16,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment</th>
                  <td>3–4 movers, 1 carpenter, 14ft container</td>
                  <td><strong>₹7,500 – ₹13,500</strong></td>
                  <td><strong>₹12,500 – ₹18,000</strong></td>
                  <td><strong>₹15,500 – ₹22,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Home</th>
                  <td>4–5 movers, 1 master carpenter, 17ft container</td>
                  <td><strong>₹12,000 – ₹19,500</strong></td>
                  <td><strong>₹17,000 – ₹25,000</strong></td>
                  <td><strong>₹21,000 – ₹31,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">4 BHK / Luxury Kothi</th>
                  <td>6–8 movers, 2 carpenters, 19ft/24ft container</td>
                  <td><strong>₹18,000 – ₹28,000</strong></td>
                  <td><strong>₹24,000 – ₹36,000</strong></td>
                  <td><strong>₹29,000 – ₹42,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">Two-Wheeler Transport</th>
                  <td>Foam wrap, bubble sheet, covered carrier</td>
                  <td><strong>₹1,200 – ₹2,000</strong></td>
                  <td><strong>₹2,200 – ₹3,500</strong></td>
                  <td><strong>₹2,800 – ₹4,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">Car Carrier (Enclosed)</th>
                  <td>Hydraulic multi-car carrier with wheel chocks</td>
                  <td>Not Applicable</td>
                  <td><strong>₹5,500 – ₹8,500</strong></td>
                  <td><strong>₹7,500 – ₹11,500</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="svc-box" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-heading)' }}>
              Pricing Factors Explained
            </h3>
            <ul className="bullet-list">
              <li>
                <strong>Volume &amp; Packing Quality:</strong> Standard cardboard vs. heavy 7-ply boxes, virgin bubble wrap, EPE foam sheets, and customized wooden crating for delicate marble mandirs or glass display cabinets.
              </li>
              <li>
                <strong>Floor Levels &amp; Elevator Availability:</strong> Ground floor and lift-equipped buildings carry standard rates. Manual stair carry over 2nd or 3rd floors without a service lift incurs nominal extra labor charges.
              </li>
              <li>
                <strong>Feeder Shuttle Transshipment:</strong> If your home in Old Jagadhri is located in a narrow alley where our main container cannot enter, small pickup tempo shuttles are utilized (typically ₹1,000 to ₹2,000 per trip).
              </li>
              <li>
                <strong>Tolls &amp; Interstate Permits:</strong> Intercity rates include all toll taxes, green cess, and e-Way bill documentation transparently with zero unquoted surprise surcharges.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Popular Moving Routes from Yamunanagar */}
      <section className="section" id="popular-routes">
        <div className="wrap">
          <SectionHead
            id="popular-routes"
            eyebrow="Key Transport Corridors"
            title="Most Frequent Moving Routes from Yamunanagar"
            lead="Apple Logistics operates scheduled daily moving corridors connecting Yamunanagar &amp; Jagadhri with the Tricity, Delhi NCR, Uttarakhand, and neighboring commercial centers."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="routes-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="routes-caption" className="sr-only">
                Most Frequent Moving Routes and Road Distances from Yamunanagar
              </caption>
              <thead>
                <tr>
                  <th scope="col">Destination Route</th>
                  <th scope="col">Primary Highway</th>
                  <th scope="col">Road Distance</th>
                  <th scope="col">Transit Time &amp; Service</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Yamunanagar to Chandigarh / Tricity</th>
                  <td>NH 344 via Saha, Mullana &amp; Panchkula</td>
                  <td>~105 km</td>
                  <td>2.5 – 3.5 hours (Guaranteed Same-Day Delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Yamunanagar to Delhi NCR (Gurgaon / Noida)</th>
                  <td>NH 44 via Karnal &amp; Panipat Expressway</td>
                  <td>~210 km</td>
                  <td>4.5 – 6 hours (Same-Day or Next-Day Morning)</td>
                </tr>
                <tr>
                  <th scope="row">Yamunanagar to Dehradun &amp; Haridwar</th>
                  <td>NH 7 via Paonta Sahib or NH 344/307 via Saharanpur</td>
                  <td>~105 km (Dehradun) / ~85 km (Haridwar)</td>
                  <td>2.5 – 3.5 hours (Same-Day Delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Yamunanagar to Ambala Cantt &amp; Ludhiana</th>
                  <td>NH 344 to Ambala, connecting into NH 44 to Ludhiana</td>
                  <td>~55 km (Ambala) / ~160 km (Ludhiana)</td>
                  <td>1.5 hours (Ambala) / 3.5–4.5 hours (Ludhiana)</td>
                </tr>
                <tr>
                  <th scope="row">Yamunanagar to Kurukshetra &amp; Karnal</th>
                  <td>SH 6 via Radaur / Ladwa or via Indri to Karnal</td>
                  <td>~50 km (Kurukshetra) / ~65 km (Karnal)</td>
                  <td>1.5 – 2 hours (Same-Day Express Transit)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="block-note" style={{ marginTop: '1.25rem' }}>
            Looking for detailed route rates and transit schedules between Chandigarh and Yamunanagar? Read our dedicated{' '}
            <AppLink href="/packers-and-movers-chandigarh-to-yamunanagar">
              Chandigarh to Yamunanagar Packers and Movers Route Guide
            </AppLink>
            .
          </p>
        </div>
      </section>

      {/* 9. Real Work Photos & Verified Customer Reviews */}
      <section className="section bg-light" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Customer Proof"
            title="Real Customer Reviews &amp; Shifting Work in Yamunanagar"
            lead="Read genuine testimonials from homeowners, timber traders, and industrial professionals who relocated with Apple Logistics."
          />

          {/* Work Photos Gallery */}
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/household-goods-packed.jpg"
                alt="Multi-layer packed household goods for Yamunanagar relocation"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Multi-Layer Furniture Wrapping
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  Heavy-density bubble wrap and stretch film safeguarding wooden furniture in Model Town, Yamunanagar.
                </p>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/apple-logistics-moving-truck.jpg"
                alt="Apple Logistics closed container truck loading in Yamunanagar"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Dedicated Closed Container Truck
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  All-weather sealed container truck loaded outside HUDA Sector 17 for express highway dispatch.
                </p>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/bike-packing.jpg"
                alt="Motorcycle wrapped securely for intercity shipping from Yamunanagar"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Safe Two-Wheeler Shipping
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  Foam wrapped and crated motorcycle ready for damage-free transit to Chandigarh Tricity.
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
                  &ldquo;We relocated our 3 BHK home from Model Town, Yamunanagar to Sector 8, Chandigarh. Apple Logistics provided a very reasonable written estimate. Their carpenters dismantled our hydraulic double beds and teak dining table with immense skill. The closed container truck arrived in Chandigarh on the very same afternoon. No scratches, no hidden fees. Excellent team!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Suresh Garg</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  Plywood Unit Executive · Model Town, Yamunanagar to Sector 8, Chandigarh
                </span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;I hired Apple Logistics for our 2 BHK household shifting from HUDA Sector 17, Yamunanagar to Dehradun, along with our Honda City. The car was shipped in an enclosed carrier with wheel chocks and reached without a single speck of dust. The household goods packing was 5-star quality. Highly recommended for interstate moves!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Pooja Kamboj</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  2 BHK Household + Car Relocation · HUDA Sector 17 to Vasant Vihar, Dehradun
                </span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;Our family moved locally from ancestral house in Old Jagadhri near Bartan Bazar to a newly constructed house in HUDA Sector 18, Jagadhri. The lanes in old Jagadhri are very narrow, but Apple Logistics sent small pickup tempos to transfer everything to their main truck smoothly. Polite crew and very professional service.&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Rajesh Bakshi</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  Local Shifting · Old Jagadhri to HUDA Sector 18, Jagadhri
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section className="section" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Help &amp; Clarity"
            title="Frequently Asked Questions: Shifting in Yamunanagar &amp; Jagadhri"
            lead="Clear, direct answers regarding moving costs, no-entry permissions, vehicle shipping, and packing protocols."
            center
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

      {/* 11. Nearby Locations (3-5 Internal Links) */}
      <section className="section bg-light" id="nearby-locations">
        <div className="wrap">
          <SectionHead
            id="nearby-locations"
            eyebrow="Regional Network"
            title="Packers and Movers in Nearby Cities &amp; Corridors"
            lead="We operate dedicated branches and daily moving corridors connecting Yamunanagar with neighboring commercial and residential centers."
          />
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/ambala">Packers &amp; Movers Ambala</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Direct NH 344 connectivity (55 km). Complete household and military cantonment moving in Ambala Cantt &amp; City.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/packers-and-movers-chandigarh-to-kurukshetra">Kurukshetra Shifting</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Swift transit via Radaur &amp; Ladwa (50 km). Professional house relocation across Sector 13 and University area.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/packers-and-movers-chandigarh-to-karnal">Karnal Route Movers</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Direct connectivity via Indri (65 km). Daily closed container departures to Model Town, Sector 12, and NDRI.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/panchkula">Packers &amp; Movers Panchkula</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Express expressway transit via NH 344 (95 km). House, villa, and corporate moving across all Panchkula sectors.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/zirakpur">Packers &amp; Movers Zirakpur</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                High-rise apartment moving specialists covering VIP Road, Dhakoli, Baltana, and PR7 airport road.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Final CTA Band */}
      <CtaBand title="Moving in or from Yamunanagar? Get a Free Written Quote" quoteHref="#quote" />
    </>
  );
}
