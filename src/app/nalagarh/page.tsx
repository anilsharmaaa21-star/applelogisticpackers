import type { Metadata } from 'next';
import heroPhoto from '@/assets/images/commercial-goods-shifting.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/nalagarh';
const TITLE = 'Packers and Movers in Nalagarh | Apple Logistics';
const DESCRIPTION =
  'Trusted packers and movers in Nalagarh & BBN industrial corridor. Insured house shifting, machinery relocation, car & bike transport. Free survey & quote. Call +91 88727 73000.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: 'Nalagarh', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How much do packers and movers charge in Nalagarh?',
    a: [
      'Local shifting within Nalagarh and the Baddi-Barotiwala industrial corridor ranges from ₹2,500 to ₹4,500 for a 1 RK / studio, ₹4,000 to ₹7,500 for a 1 BHK, ₹7,000 to ₹12,500 for a 2 BHK, and ₹11,500 to ₹18,500 for a 3 BHK home. Intercity relocations from Nalagarh to Chandigarh Tricity start at ₹7,500 for 1 BHK and ₹11,500 for 2 BHK, including 5-layer packing, master carpentry, closed container transport, and transit insurance.',
    ],
  },
  {
    q: 'How do you handle heavy industrial machinery and pharmaceutical plant shifting in Nalagarh?',
    a: [
      'Nalagarh is a cornerstone of Asia’s largest pharmaceutical and packaging hub. Apple Logistics operates specialized industrial relocation equipment including hydraulic mobile cranes (12-ton to 50-ton capacity), heavy machinery roller skates, hydraulic jacks, and vacuum VCI anti-corrosion barrier packing. We coordinate rigging, sling balancing, trailer leveling, and e-Way bill compliance with a dedicated on-site mechanical supervisor.',
    ],
  },
  {
    q: 'How do you deal with the road conditions and traffic on the Baddi-Nalagarh NH 105 stretch?',
    a: [
      'The 17.37 km Baddi-Nalagarh stretch on NH 105 experiences heavy container trailer congestion and ongoing highway widening diversions. To ensure zero delays, Apple Logistics dispatches moves early in the morning (6:30 AM to 8:30 AM). For Tricity-bound shipments, our drivers also utilize the bypass route via Siswan-Kurali or the Ropar-Ghanauli-Nalagarh highway to circumvent Baddi choke points entirely.',
    ],
  },
  {
    q: 'Do you provide GST invoices and transit insurance for corporate and pharma company transfers?',
    a: [
      'Yes. Apple Logistics is 100% GST compliant (GSTIN verified). We provide official computerized tax invoices, comprehensive consignment notes (bilty), detailed packing inventories, and authentic all-risk marine transit insurance policies recognized by multinational pharma, packaging, and FMCG corporate employers for full relocation allowance claims.',
    ],
  },
  {
    q: 'How do you manage household moves in narrow streets near Nalagarh Fort and old town?',
    a: [
      'While modern enclaves like New Nalagarh and Housing Board Colony feature broad avenues, historic residential quarters around Nalagarh Fort and Chowkiwala have narrow lanes and steep hillside approaches. We stage our primary closed container vehicle on the outer arterial road and deploy compact feeder pickup tempos (Tata Ace / Mahindra Bolero) with experienced hill moving porters to transfer items safely to your doorstep.',
    ],
  },
  {
    q: 'Can you safely transport personal cars and motorcycles from Nalagarh to other states?',
    a: [
      'Yes. We provide specialized vehicle transportation from Nalagarh across India. Two-wheelers receive multi-layer foam padding, mirror crating, scratch-resistant wrap, and covered carrier transit. Personal cars (hatchbacks, sedans, and SUVs) are transported aboard enclosed hydraulic carriers equipped with wheel chocks, pneumatic tie-down belts, and pre-loading 360° vehicle condition reports.',
    ],
  },
];

export default function NalagarhPage() {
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
              url: absoluteUrl(heroPhoto.src),
              caption: 'Packers and movers in Nalagarh loading household goods and industrial machinery',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers in Nalagarh',
              serviceType: 'Moving and Relocation Services',
              description: DESCRIPTION,
              url,
              image: { '@id': `${url}#photo` },
              provider: { '@id': absoluteUrl('/#business') },
              areaServed: [
                {
                  '@type': 'City',
                  name: 'Nalagarh',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Nalagarh',
                    addressRegion: 'Himachal Pradesh',
                    postalCode: '174101',
                    addressCountry: 'IN',
                  },
                },
                {
                  '@type': 'City',
                  name: 'Baddi',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Baddi',
                    addressRegion: 'Himachal Pradesh',
                    postalCode: '173205',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Nalagarh Moving Services',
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
        kicker="BBN Industrial Corridor · Nalagarh, Solan District, Himachal Pradesh"
        h1={
          <>
            Packers and Movers in <span>Nalagarh</span>
          </>
        }
        lead="Looking for dependable, verified packers and movers in Nalagarh or the Baddi-Barotiwala industrial belt? Apple Logistics delivers 35+ years of relocation excellence, a 4.9 Google rating across 135+ customer reviews, and fully insured doorstep shifting. From plant managers in New Nalagarh and Housing Board Colony to industrial machinery shifting across Manjholi, Lodhimajra, and Dhang, we provide multi-layer packing, trained carpenters, hydraulic cranes, weatherproof container trucks, and transparent written quotes with zero hidden charges."
        highlights={[
          'Free on-site or WhatsApp video pre-move survey across Nalagarh & Baddi',
          'All-weather closed container fleet & master furniture carpenters',
          'Heavy industrial machinery moving with hydraulic cranes & VCI barrier packing',
          'All-risk transit insurance, GST compliant billing & binding written quotations',
        ]}
        image={{
          src: heroPhoto,
          alt: 'Packers and movers in Nalagarh loading household goods and industrial machinery',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote in Nalagarh."
        defaultFrom="Nalagarh"
      />

      {/* 2. Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Himachal &amp; Industrial Standards</p>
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
              <Icon name="team" />
              Trained In-House Crew
            </span>
          </div>
        </div>
      </section>

      {/* 3. Branch & Regional Operations Details Box */}
      <section className="section bg-light" id="branch-details">
        <div className="wrap">
          <SectionHead
            id="branch-details"
            eyebrow="Local Operations Hub"
            title="Apple Logistics Nalagarh &amp; BBN Service Hub"
            lead="Serving Nalagarh, Baddi, Barotiwala, and surrounding industrial belts directly through our dedicated regional network and Manimajra head office."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginTop: '1.5rem', alignItems: 'start' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', marginBottom: '1rem' }}>
                Nalagarh Operations Desk
              </h3>
              <div style={{ display: 'grid', gap: '1rem', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                <p>
                  <strong style={{ color: 'var(--color-heading)', display: 'block', marginBottom: '0.2rem' }}>
                    <Icon name="pin" style={{ color: 'var(--color-accent)', marginRight: '0.5rem' }} />
                    Operations Desk &amp; Service Coverage:
                  </strong>
                  Apple Logistics Packers and Movers, Main Nalagarh-Baddi Highway, Near Chowkiwala / Bus Stand Road, Nalagarh, District Solan, Himachal Pradesh 174101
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
                    href={whatsappUrl('Hi Apple Logistics, I need a moving quote in Nalagarh.')}
                    target="_blank"
                    rel="noopener"
                    style={{ color: '#25D366', fontWeight: 600 }}
                  >
                    +91 88727 73000 (Instant Quote &amp; Survey Coordination)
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
                    Operating Hours:
                  </strong>
                  Monday to Sunday: <strong>8:00 AM – 9:00 PM</strong> (24×7 real-time shipment assistance)
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a className="btn btn-y" href={SITE.phone.href}>
                  <Icon name="phone" />
                  Call Us Now
                </a>
                <a
                  className="btn btn-wa"
                  href={whatsappUrl('Hi Apple Logistics, I need a moving quote in Nalagarh.')}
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
                Nalagarh Location &amp; Regional Corridor
              </h3>
              <div style={{ position: 'relative', width: '100%', height: '340px', borderRadius: '8px', overflow: 'hidden' }}>
                <iframe
                  title="Apple Logistics Packers and Movers Nalagarh Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54756.92004518386!2d76.6853757!3d31.0427321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39055d7f6cb9d85b%3A0xc3ce17f1a30a103c!2sNalagarh%2C%20Himachal%20Pradesh%20174101!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)', marginTop: '0.75rem', paddingLeft: '0.5rem' }}>
                Serving all industrial estates across Nalagarh, Baddi, Barotiwala, Lodhimajra, Manjholi, Dhang, and Pinjore.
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
              eyebrow="Industrial & Residential Specialists"
              title="Trusted Packers and Movers Serving Nalagarh &amp; Baddi Industrial Belt"
            />
            <p>
              Looking for dependable and experienced <strong>packers and movers in Nalagarh</strong>? Apple Logistics brings
              over 35 years of relocation heritage across Himachal Pradesh and the northern plains. Situated in the fertile Sirsa
              river valley in Solan district, Nalagarh represents the northern anchor of the historic Baddi-Barotiwala-Nalagarh (BBN)
              special economic zone—India&apos;s leading pharmaceutical and manufacturing powerhouse.
            </p>
            <p>
              Our moving division in Nalagarh operates with a unique dual capability:
            </p>
            <ul>
              <li>
                <strong>Executive &amp; Residential Relocations:</strong> Shifting homes for pharmaceutical plant heads, production
                managers, quality control scientists, and engineering staff residing in <em>New Nalagarh, Housing Board Colony,
                Chowkiwala, Mittian, Reru, and the heritage Nalagarh Fort area</em>.
              </li>
              <li>
                <strong>Industrial Machinery &amp; Plant Shifting:</strong> Relocating clean-room equipment, blister packaging machines,
                granulators, laboratory analyzers, electrical panels, and factory inventory across industrial parks in <em>Lodhimajra,
                Manjholi, Navanagar, Plassra, and Katha</em>.
              </li>
            </ul>
            <p>
              We operate strictly with owned, GPS-monitored, all-weather closed container trucks and certified mechanical rigging teams.
              Every move is backed by valid transit insurance, computerized GST billing, and binding written agreements with zero moving-day
              surprises.
            </p>
          </div>
          <div className="svc-box" style={{ alignSelf: 'center' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-heading)' }}>
              The Apple Logistics Industrial Edge
            </h3>
            <ul className="checks">
              <li>
                <Icon name="check" /> 100% company-owned closed container fleet (no open tarpaulin trucks)
              </li>
              <li>
                <Icon name="check" /> Mobile hydraulic cranes (12–50 tons) and machine moving skates
              </li>
              <li>
                <Icon name="check" /> In-house master carpenters for modular home and office furniture
              </li>
              <li>
                <Icon name="check" /> All-risk marine transit insurance with fast claim settlement
              </li>
              <li>
                <Icon name="check" /> Dedicated move coordinator handling gate passes and e-Way bills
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
            title="Our Moving Services in Nalagarh &amp; BBN Industrial Belt"
            lead="Comprehensive relocation solutions designed for manufacturing enterprises, corporate executives, and local families."
          />
          <div className="svc-grid">
            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="home" />
              </div>
              <h3>
                <AppLink href="/house-shifting">House Shifting in Nalagarh</AppLink>
              </h3>
              <p>
                Complete domestic relocation for 1 RK, 1 BHK, 2 BHK, 3 BHK, and executive kothis. We deploy 5-layer protective packing,
                dismantle hydraulic double beds, pack fragile glassware in honeycomb paper, and reassemble everything at your destination.
              </p>
              <AppLink href="/house-shifting" className="svc-link">
                Explore House Shifting →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="truck" />
              </div>
              <h3>
                <AppLink href="/blog/baddi-nalagarh-industrial-relocation-machinery-packing-crane-loading-insurance">
                  Industrial Machinery Shifting
                </AppLink>
              </h3>
              <p>
                Heavy machinery relocation for pharmaceutical, packaging, and engineering units. Vacuum VCI barrier packing, customized
                hardwood skidding, crane rigging, and low-bed trailer transport across the BBN corridor.
              </p>
              <AppLink href="/blog/baddi-nalagarh-industrial-relocation-machinery-packing-crane-loading-insurance" className="svc-link">
                Explore Industrial Moving →
              </AppLink>
            </div>

            <div className="card svc-card">
              <div className="svc-icon">
                <Icon name="office" />
              </div>
              <h3>
                <AppLink href="/office-shifting">Plant Office &amp; Lab Relocation</AppLink>
              </h3>
              <p>
                Zero-downtime commercial moving for factory administrative blocks, QC laboratories, and corporate offices. Anti-static
                packing for server racks, document filing indexing, and weekend overnight execution.
              </p>
              <AppLink href="/office-shifting" className="svc-link">
                Explore Office Shifting →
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
                Safe doorstep car shipping from Nalagarh to any state across India aboard enclosed hydraulic car carriers. Features wheel
                chocks, pneumatic tie-down belts, digital pre-loading condition reports, and full transit insurance.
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
                Damage-free transport for scooters, commuter bikes, and cruiser motorcycles (Royal Enfield, Jawa). Multi-layer foam wrapping,
                bubble cushioning on fuel tanks, mirror crating, and dedicated container carriage.
              </p>
              <AppLink href="/bike-transportation" className="svc-link">
                Explore Bike Relocation →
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
                Sanitized, fire-safe, 24×7 CCTV-monitored warehouse storage near the Baddi-Nalagarh highway. Ideal for temporary residential
                transit gaps, renovation holding, or commercial inventory buffer storage.
              </p>
              <AppLink href="/warehouse-storage" className="svc-link">
                Explore Warehousing →
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Informative Section: Ground Realities */}
      <section className="section" id="ground-realities">
        <div className="wrap copy copy-wide">
          <SectionHead
            id="ground-realities"
            eyebrow="Local Foothill Know-How"
            title="Moving in Nalagarh: Ground Realities &amp; Local Logistics You Must Know"
            lead="Operating successfully across the Baddi-Barotiwala-Nalagarh industrial belt requires navigating heavy transport corridors, monsoon road conditions, and factory docking parameters."
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginTop: '1.5rem' }}>
            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                1. NH 105 Pinjore-Baddi-Nalagarh Highway Bottlenecks &amp; Strategic Bypass Routes
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                The 17.37 km highway section between Baddi and Nalagarh on NH 105 has been under four-laning expansion with multiple
                active diversions, unpaved gravel stretches, and dense queues of multi-axle industrial container trailers. Heavy traffic
                jams near Marrawala barrier, Sandholi, and Baddi Light Point can cause hours of gridlock during peak shift changeover hours.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                Apple Logistics drivers plan around these choke points. For residential and commercial shipments headed to Chandigarh,
                Mohali, or Panchkula, our logistics coordinators utilize the <strong>Siswan-Kurali-Baddi corridor</strong>, or route
                northward via the <strong>Ropar-Ghanauli-Nalagarh state highway (NH 205)</strong>, completely bypassing Baddi traffic
                and shaving 45 to 90 minutes off highway transit time.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                2. Sirsa River Seasonal Khads &amp; Monsoon Slush Protection
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                Nalagarh is crisscrossed by the Sirsa river and multiple seasonal mountain torrents (including Chikni Khad and Mahadev Khad).
                During the July-to-September monsoon season, heavy rainfall in the surrounding Shivalik hills creates sudden flash flows,
                turning unpaved highway diversions into deep mud and slush.
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                We enforce a strict <strong>100% closed-container policy</strong>. Open-body trucks covered only with plastic tarpaulins
                consistently leak under torrential rain, destroying expensive sofa fabrics, modular wooden wardrobes, and electronic circuitry.
                Every piece of furniture and equipment moving with Apple Logistics is wrapped in puncture-resistant waterproof stretch film
                and transported inside sealed, rubber-gasketed steel containers.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                3. Factory Loading Bay Clearances vs. Residential Colony Accessibility
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                Moving within Nalagarh requires addressing two completely different structural environments:
              </p>
              <ul className="bullet-list" style={{ marginBottom: '0.75rem' }}>
                <li>
                  <strong>Industrial Plants (Lodhimajra, Manjholi, Navanagar, Dhang):</strong> Many manufacturing plants lack raised loading
                  docks or have low interior ceiling clearances (under 12 feet). We deploy low-profile steel machinery skates, hydraulic pallet
                  trucks, and portable gantry cranes to extract and load heavy machines without structural damage.
                </li>
                <li>
                  <strong>Residential Areas (New Nalagarh, Housing Board Colony, Fort Area):</strong> While New Nalagarh and Housing Board
                  feature wide avenues, traditional neighborhoods near Nalagarh Fort have narrow residential streets with low telephone lines.
                  We utilize compact 14ft container trucks or deploy small feeder pickup shuttles (Tata Ace) to navigate tight residential corners.
                </li>
              </ul>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-heading)', marginBottom: '0.5rem' }}>
                4. Himachal Border Commercial Checkposts, e-Way Bills &amp; Plant Security Passes
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                Because Nalagarh borders Punjab and Haryana, all commercial goods movement across the state line is monitored by the
                Himachal Pradesh State Taxes and Excise Department at commercial border checkposts (such as Dhang barrier and Baddi barrier).
              </p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                Inexperienced moving contractors often get detained at border barriers due to missing e-Way bills or unregistered carrier
                permits. Apple Logistics maintains permanent Himachal commercial permits and prepares pre-verified electronic e-Way bill
                declarations for both household goods and industrial consignments, ensuring seamless passage through state barriers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Comprehensive 2026 Rate Card */}
      <section className="section bg-light" id="rates">
        <div className="wrap">
          <SectionHead
            id="rates"
            eyebrow="Transparent 2026 Pricing"
            title="Packers and Movers Charges in Nalagarh: Local &amp; Intercity Rate Card"
            lead="Realistic, itemized cost estimates for domestic shifting, vehicle transport, and industrial machinery relocation in Nalagarh. Every quote includes professional packing, skilled labor, dedicated transport, and transit insurance."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="rate-table-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-table-caption" className="sr-only">
                Nalagarh Packers and Movers Rate Card for Local and Intercity Relocations
              </caption>
              <thead>
                <tr>
                  <th scope="col">Apartment / Move Size</th>
                  <th scope="col">Crew &amp; Vehicle Allocation</th>
                  <th scope="col">Local Nalagarh / Baddi Move</th>
                  <th scope="col">Nalagarh to Chandigarh / Tricity</th>
                  <th scope="col">Nalagarh to Delhi NCR / Ludhiana</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 RK / Studio Apartment</th>
                  <td>2 loaders, Tata Ace / Bolero Camper</td>
                  <td><strong>₹2,500 – ₹4,500</strong></td>
                  <td><strong>₹5,500 – ₹8,500</strong></td>
                  <td><strong>₹7,500 – ₹11,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">1 BHK Flat / Staff Quarter</th>
                  <td>2–3 movers, 1 carpenter, 10ft container</td>
                  <td><strong>₹4,000 – ₹7,500</strong></td>
                  <td><strong>₹7,500 – ₹12,000</strong></td>
                  <td><strong>₹10,000 – ₹15,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Family Apartment</th>
                  <td>3–4 movers, 1 master carpenter, 14ft truck</td>
                  <td><strong>₹7,000 – ₹12,500</strong></td>
                  <td><strong>₹11,500 – ₹17,000</strong></td>
                  <td><strong>₹14,500 – ₹21,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Family Kothi / Bungalow</th>
                  <td>5–6 movers, 2 carpenters, 17ft container</td>
                  <td><strong>₹11,500 – ₹18,500</strong></td>
                  <td><strong>₹16,000 – ₹24,000</strong></td>
                  <td><strong>₹20,000 – ₹29,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Executive Villa</th>
                  <td>6–8 movers, 2 master carpenters, 19ft/24ft truck</td>
                  <td><strong>₹16,500 – ₹26,000</strong></td>
                  <td><strong>₹22,000 – ₹33,000</strong></td>
                  <td><strong>₹27,000 – ₹39,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">Two-Wheeler Transport</th>
                  <td>Foam wrap, bubble sheet, covered carrier</td>
                  <td><strong>₹1,200 – ₹1,800</strong></td>
                  <td><strong>₹1,800 – ₹2,800</strong></td>
                  <td><strong>₹2,500 – ₹3,800</strong></td>
                </tr>
                <tr>
                  <th scope="row">Car Carrier (Enclosed)</th>
                  <td>Hydraulic carrier with wheel chocks</td>
                  <td>Not Applicable</td>
                  <td><strong>₹4,500 – ₹7,500</strong></td>
                  <td><strong>₹6,500 – ₹10,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">Industrial Machinery (Per Unit)</th>
                  <td>Hydraulic crane, skids, VCI barrier wrap</td>
                  <td><strong>₹15,000 – ₹35,000</strong></td>
                  <td><strong>₹25,000 – ₹55,000</strong></td>
                  <td><strong>₹45,000 – ₹95,000+</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="svc-box" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-heading)' }}>
              Key Shifting Cost Factors Explained
            </h3>
            <ul className="bullet-list">
              <li>
                <strong>Volume &amp; Heavy Cargo:</strong> Moving modular furniture, hydraulic double beds, and heavy home appliances
                determines container truck sizing (14ft vs. 17ft vs. 19ft) and crew manpower allocation.
              </li>
              <li>
                <strong>Floor Levels &amp; Elevation:</strong> Ground floor and elevator-equipped properties carry baseline pricing.
                Carrying heavy furniture up 2nd or 3rd floor stairs without a service elevator requires dedicated manual porter labor.
              </li>
              <li>
                <strong>Industrial Rigging &amp; Machinery Tonnage:</strong> Shifting industrial machinery requires evaluating machine weight,
                floor anchor bolting, overhead gantry access, and specialized crane tonnage (12-ton vs. 25-ton vs. 50-ton hydraulic cranes).
              </li>
              <li>
                <strong>Interstate Tolls &amp; Green Taxes:</strong> Relocations crossing into Punjab, Haryana, or Delhi NCR factor in
                highway toll clearances and statutory state entry permits, all itemized transparently in your written quote.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Vehicle Transportation Table */}
      <section className="section" id="vehicle-transport">
        <div className="wrap">
          <SectionHead
            id="vehicle-transport"
            eyebrow="Specialized Vehicle Carrier"
            title="Car and Bike Transportation Charges from Nalagarh"
            lead="Safely relocate your personal car, scooter, or premium motorcycle from Nalagarh across India with sealed carriers, hydraulic ramps, and all-risk transit protection."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="vehicle-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="vehicle-caption" className="sr-only">
                Nalagarh Car and Two-Wheeler Shipping Charges
              </caption>
              <thead>
                <tr>
                  <th scope="col">Vehicle Category</th>
                  <th scope="col">Example Models</th>
                  <th scope="col">Carrier Type</th>
                  <th scope="col">Nalagarh to Tricity</th>
                  <th scope="col">Nalagarh to Delhi NCR</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Standard Hatchback</th>
                  <td>Maruti Alto, Swift, WagonR, Hyundai i10</td>
                  <td>Enclosed Hydraulic Carrier</td>
                  <td><strong>₹4,500 – ₹7,000</strong></td>
                  <td><strong>₹6,500 – ₹9,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">Sedan / Compact SUV</th>
                  <td>Maruti Dzire, Honda City, Hyundai Creta, Brezza</td>
                  <td>Enclosed Multi-Car Carrier</td>
                  <td><strong>₹5,500 – ₹8,500</strong></td>
                  <td><strong>₹7,500 – ₹11,000</strong></td>
                </tr>
                <tr>
                  <th scope="row">Large SUV / Premium</th>
                  <td>Toyota Innova, Fortuner, Mahindra XUV700</td>
                  <td>Dedicated Hydraulic Carrier</td>
                  <td><strong>₹7,000 – ₹10,500</strong></td>
                  <td><strong>₹9,000 – ₹13,500</strong></td>
                </tr>
                <tr>
                  <th scope="row">Commuter Motorcycle / Scooter</th>
                  <td>Hero Splendor, Honda Activa, TVS Jupiter</td>
                  <td>Multi-Layer Foam Crated Carrier</td>
                  <td><strong>₹1,800 – ₹2,800</strong></td>
                  <td><strong>₹2,500 – ₹3,800</strong></td>
                </tr>
                <tr>
                  <th scope="row">Cruiser / Adventure Bike</th>
                  <td>Royal Enfield Classic 350, Himalayan, KTM</td>
                  <td>Custom Wooden Crate Enclosed Truck</td>
                  <td><strong>₹2,500 – ₹3,800</strong></td>
                  <td><strong>₹3,500 – ₹5,000</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. Popular Moving Routes from Nalagarh */}
      <section className="section bg-light" id="popular-routes">
        <div className="wrap">
          <SectionHead
            id="popular-routes"
            eyebrow="Key Transport Corridors"
            title="Most Frequent Moving Routes from Nalagarh"
            lead="Apple Logistics operates scheduled daily moving corridors connecting Nalagarh and the BBN industrial belt with the Tricity, Punjab, and national trade centers."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="routes-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="routes-caption" className="sr-only">
                Most Frequent Moving Routes and Road Distances from Nalagarh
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
                  <th scope="row">Nalagarh to Chandigarh / Panchkula / Mohali</th>
                  <td>Via Siswan-Kurali Highway or Pinjore Bypass</td>
                  <td>~50–60 km</td>
                  <td>1.5 – 2.5 hours (Guaranteed Same-Day Delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Nalagarh to Baddi &amp; Barotiwala</th>
                  <td>NH 105 BBN Industrial Expressway</td>
                  <td>~17 km (Baddi) / ~25 km (Barotiwala)</td>
                  <td>45 mins – 1.5 hours (Local Express Shifting)</td>
                </tr>
                <tr>
                  <th scope="row">Nalagarh to Delhi NCR (Gurgaon / Noida)</th>
                  <td>Via Pinjore, Ambala &amp; NH 44 GT Road</td>
                  <td>~290 km</td>
                  <td>6 – 8 hours (Same-Day or Next-Day Morning)</td>
                </tr>
                <tr>
                  <th scope="row">Nalagarh to Ludhiana &amp; Jalandhar</th>
                  <td>Via Ropar, Machhiwara &amp; NH 5</td>
                  <td>~110 km (Ludhiana) / ~155 km (Jalandhar)</td>
                  <td>2.5 – 4 hours (Same-Day Delivery)</td>
                </tr>
                <tr>
                  <th scope="row">Nalagarh to Solan &amp; Shimla</th>
                  <td>Via Kumarhatti or Kunihar State Highway</td>
                  <td>~85 km (Solan) / ~110 km (Shimla)</td>
                  <td>3 – 4.5 hours (Mountain Route Shifting)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="block-note" style={{ marginTop: '1.25rem' }}>
            Need to coordinate factory machinery or specialized household shifting in the southern BBN hub? Explore our dedicated{' '}
            <AppLink href="/baddi">Packers and Movers in Baddi</AppLink> service page.
          </p>
        </div>
      </section>

      {/* 10. Real Work Photos & Verified Customer Reviews */}
      <section className="section" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Customer Proof"
            title="Real Customer Reviews &amp; Shifting Work in Nalagarh"
            lead="Read genuine testimonials from pharmaceutical plant heads, corporate executives, and homeowners who relocated with Apple Logistics."
          />

          {/* Work Photos Gallery */}
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/household-goods-packed.jpg"
                alt="Multi-layer packed household goods for Nalagarh residential relocation"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Multi-Layer Furniture Protection
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  Heavy-density bubble wrap and waterproof stretch film applied in New Nalagarh executive quarters.
                </p>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/apple-logistics-moving-truck.jpg"
                alt="Apple Logistics closed container truck loading in Nalagarh industrial area"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Dedicated Closed Container Truck
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  All-weather sealed steel container loading outside Lodhimajra industrial park for express highway transit.
                </p>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
              <img
                src="/brand/work/house-items-packed-for-shifting.jpg"
                alt="Complete household and office items packed and stacked by Apple Logistics in Nalagarh"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-heading)' }}>
                  Organized Box Numbering &amp; Handling
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                  Heavy-duty 5-ply cartons labeled room-wise for systematic unpacking and instant setup.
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
                  &ldquo;As a plant operations head at a leading pharma unit in Nalagarh, I was transferred to our regional headquarters in Panchkula. Shifting a full 3 BHK kothi in New Nalagarh with delicate crockery and heavy solid wood furniture seemed stressful. Apple Logistics arrived punctually at 7:30 AM with a polite, uniform-clad crew. Their carpenters dismantled our hydraulic storage beds effortlessly. By afternoon, the container reached our new home in Panchkula Sector 6. Zero damage, zero hidden fees!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Dr. Rajeshwar Sharma</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  Pharma Plant Head · New Nalagarh to Sector 6, Panchkula
                </span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;I booked Apple Logistics for shifting my 2 BHK apartment from Housing Board Colony, Nalagarh to Mohali Sector 70, along with our Maruti Brezza car. The car was shipped in an enclosed carrier with wheel chocks and arrived without a single scratch. The packing crew used 5-layer materials for our appliances and sofa. They also provided a proper GST invoice which was fully reimbursed by my company. Truly professional movers!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Sunil Mehta</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  Senior QC Manager · Housing Board Colony, Nalagarh to Mohali
                </span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#f59e0b', fontSize: '1.15rem', marginBottom: '0.5rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  &ldquo;We relocated two industrial blister packaging machines and our corporate administrative office from Lodhimajra industrial area to Baddi. Apple Logistics managed the entire heavy machinery rigging with hydraulic cranes and machinery skates. The machines were wrapped in vacuum barrier foil to prevent moisture. Outstanding industrial logistics coordination!&rdquo;
                </p>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-heading)' }}>Manish Singhania</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  Industrial Packaging Unit Director · Lodhimajra, Nalagarh to Baddi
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
            eyebrow="Help &amp; Clarity"
            title="Frequently Asked Questions: Shifting in Nalagarh &amp; BBN Corridor"
            lead="Straightforward answers about moving costs, heavy machinery handling, NH 105 transit times, and vehicle carriage."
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

      {/* 12. Nearby Locations & Network Links */}
      <section className="section" id="nearby-locations">
        <div className="wrap">
          <SectionHead
            id="nearby-locations"
            eyebrow="Regional Network"
            title="Packers and Movers in Neighboring Towns &amp; Corridors"
            lead="Apple Logistics connects Nalagarh and the BBN industrial belt with nearby commercial hubs across Himachal, Haryana, and the Tricity."
          />
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/baddi">Packers &amp; Movers Baddi</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Direct NH 105 corridor (17 km). Complete industrial, plant office, and residential shifting across the BBN belt.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/pinjore">Packers &amp; Movers Pinjore</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Gateway to Himachal highways (35 km). Residential and commercial moves across Pinjore, Kalka, and HMT township.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/panchkula">Packers &amp; Movers Panchkula</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Express transit via Siswan/Pinjore (48 km). Executive house shifting and corporate moves across all Panchkula sectors.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/zirakpur">Packers &amp; Movers Zirakpur</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                High-rise apartment shifting specialists covering VIP Road, Dhakoli, Baltana, and PR7 airport road.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-heading)' }}>
                <AppLink href="/chandigarh-to-manali-packers-and-movers">Manali Route Movers</AppLink>
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', margin: 0 }}>
                Connecting industrial freight and residential moves along the Swarghat-Bilaspur-Mandi Himalayan corridor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Final CTA Band */}
      <CtaBand title="Moving in or from Nalagarh? Get a Free Written Quote" quoteHref="#quote" />
    </>
  );
}
