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

const PATH = '/chandigarh-to-ropar-packers-and-movers';
const TITLE = 'Packers and Movers Chandigarh to Ropar (Rupnagar) | Rates, IIT Moving & Car/Bike Transport';
const DESCRIPTION =
  'Verified packers and movers from Chandigarh to Ropar (Rupnagar). Same-day household shifting, IIT Ropar faculty & student relocations, car/bike transport, 1/2/3 BHK genuine rate table & free quote.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Branches', path: NAV.branches },
  { name: 'Chandigarh to Ropar (Rupnagar)', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'What are the packers and movers charges from Chandigarh to Ropar (Rupnagar)?',
    a: [
      'For local and suburban shifting from Chandigarh / Mohali / Panchkula to Ropar (Rupnagar) (distance ~42–48 km via NH 205), rates start at ₹5,500 to ₹7,500 for a 1 RK / student PG room, ₹8,500 to ₹11,500 for a standard 1 BHK flat, ₹13,500 to ₹18,000 for a 2 BHK apartment, and ₹18,500 to ₹25,000 for a 3 BHK family house. Premium 4 BHK kothis and independent villas range between ₹26,000 and ₹35,000. These transparent prices include heavy-duty 5-layer packaging materials, dedicated loading and unloading crews, master carpenter dismantling and reassembly, closed container vehicle freight, and Solkhian toll plaza charges with zero hidden surprises.',
    ],
  },
  {
    q: 'How much time does a shifting truck take from Chandigarh or Mohali to Ropar?',
    a: [
      'Thanks to the newly operational 6-lane Kharar elevated flyover and the Kurali bypass on NH 205, transit time between Chandigarh / Mohali and Ropar is only 45 to 60 minutes for our closed freight containers. A typical complete shifting operation—from morning packing, bubble wrapping, and loading in Chandigarh Tricity (3 to 4 hours), highway transport (1 hour), to unloading and furniture arrangement in Ropar (2 to 3 hours)—is finished on the exact same day within 6 to 8 hours from start to finish.',
    ],
  },
  {
    q: 'How do you handle relocations into the IIT Ropar (Indian Institute of Technology) campus on Bela Road?',
    a: [
      'Apple Logistics specializes in institutional and faculty relocations to the permanent IIT Ropar campus on Bela Road. We coordinate security gate pass clearances at the Main Security Gate by submitting driver Aadhaar cards, vehicle RC, pollution check, and consignment inventory lists in advance. Our team adheres strictly to the campus speed limit (20 km/h) and designated unloading bays near faculty quarters (Type V and Type IV housing blocks), Chenab, Beas, and Sutlej student hostels, and department labs. We also provide specialized anti-static bubble wrap and wooden crates for sensitive scientific instruments and desktop lab equipment.',
    ],
  },
  {
    q: 'Can big container trucks enter narrow streets in Old Ropar, Sadar Bazaar, or Fulat Bazaar?',
    a: [
      'Historic localities in Old Ropar—such as Sadar Bazaar, Main Bazaar, Fulat Bazaar, Gandhi Chowk, and Railway Road—have narrow lanes and overhead low-hanging wiring where 17ft or 19ft large container trucks cannot enter directly, especially during commercial bazaar hours (10:00 AM to 7:00 PM). For these locations, Apple Logistics docks the primary container at Giani Zail Singh Nagar or the Bypass staging yard, and deploys our compact Tata Ace (Chhota Hathi) or Mahindra Bolero Maxi shuttle vans for smooth doorstep delivery without blocking local traffic.',
    ],
  },
  {
    q: 'How are cars and two-wheelers transported from Chandigarh to Ropar?',
    a: [
      'Two-wheelers (commuter bikes, Royal Enfield Bullets, sports bikes, and scooters) are packed with 3 layers of protective bubble wrap, corrugated sheets, and stretch film to shield all chrome, paint, and mirrors. They are safely secured inside our covered trucks using industrial wheel choke clamps and ratchet lashing belts (cost ₹1,800 to ₹3,500). Cars (hatchbacks, sedans, SUVs) are transported either in dedicated closed car carrier containers with hydraulic ramps or piloted safely by certified commercial drivers with zero-scratch guarantees (cost ₹4,500 to ₹8,500).',
    ],
  },
  {
    q: 'Do you provide official GST bills and Consignment Notes (LR) for company or university reimbursement?',
    a: [
      'Yes, 100%. Apple Logistics is an ISO-certified, GST-registered logistics firm. For IIT Ropar professors, Punjab Government officers, thermal plant engineers, bank staff, and corporate transferees, we provide complete official claim packages including GST Tax Invoices (18% ITC compliant), Goods Consignment Note (Bilty / LR copy), money receipts, and itemized valuation packing lists required by audit departments for full relocation reimbursement.',
    ],
  },
];

export default function ChandigarhToRoparPage() {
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
              caption: 'Packers and movers loading household goods for Chandigarh to Ropar Rupnagar move',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers from Chandigarh to Ropar (Rupnagar)',
              serviceType: 'Inter-City Relocation, Campus & Household Moving',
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
                  name: 'Rupnagar',
                  alternateName: 'Ropar',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Rupnagar',
                    addressRegion: 'Punjab',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Chandigarh to Ropar Moving Services',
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
        kicker="Punjab Highway Corridor · ~45 km via NH 205 (Kharar-Kurali 4-Lane)"
        h1={
          <>
            Packers and Movers from <span>Chandigarh to Ropar (Rupnagar)</span>
          </>
        }
        lead={
          <>
            Planning to shift from Tricity to Ropar? As verified <AppLink href="https://www.applelogisticspackers.in/">packers and movers chandigarh</AppLink>, Apple Logistics delivers seamless, insured same-day relocation across the 45 km Kharar-Kurali corridor. Whether you are an IIT Ropar professor moving to Bela Road campus faculty housing, a government officer transferring to Giani Zail Singh Nagar, a doctor or engineer relocating to Model Town, or a student moving into hostel rooms, we guarantee zero-damage shifting backed by 35+ years of verified moving excellence and a 4.9 Google rating. Ropar me Kharar elevated flyover, Solkhian toll aur Sutlej riverside moisture protection ke sath hum professional shifting anubhav pradan karte hain.
          </>
        }
        highlights={[
          'Same-day guaranteed delivery: Complete move finished in 6 to 8 hours',
          'IIT Ropar campus clearance: Dedicated gate pass & faculty housing protocols',
          'Weatherproof closed container trucks with heavy-duty internal ratchet lashing',
          'Transparent written pricing: Toll, loading, unloading, carpentry & zero hidden charges',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers loading household goods for Chandigarh to Ropar Rupnagar move',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote from Chandigarh to Ropar (Rupnagar)."
        defaultFrom="Chandigarh"
        defaultTo="Ropar (Rupnagar)"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">Quality Assured Shifting Standards</p>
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
              Same-Day Transit
            </span>
            <span className="trust-item">
              <Icon name="home" />
              Doorstep Setup
            </span>
          </div>
        </div>
      </section>

      {/* 2. Detailed Route Overview & Why Ropar is a Prime Relocation Hub */}
      <section className="section" aria-labelledby="route-intro">
        <div className="wrap">
          <SectionHead
            id="route-intro"
            eyebrow="Route Geography & Connectivity"
            title={
              <>
                Chandigarh to Ropar (Rupnagar): <span className="hl">The 45 km High-Growth Highway</span>
              </>
            }
            lead="Located just past Kharar and Kurali along National Highway 205, Ropar (Rupnagar) combines historic heritage, high-profile education with IIT Ropar, and peaceful residential colonies."
          />

          <div className="prose max-w-none text-muted-foreground mt-8 space-y-5" style={{ fontSize: '15.5px', lineHeight: 1.8 }}>
            <p>
              Ropar (officially Rupnagar) has transformed into one of the most prominent educational and administrative satellite hubs connected to the Chandigarh Tricity. Situated approximately 42 to 48 kilometers northwest of Sector 17 / Sector 43 Chandigarh and Mohali Phase 7, the journey takes only 45 to 60 minutes today thanks to the newly constructed 6-lane elevated Kharar flyover and the broad Kurali bypass on NH 205.
            </p>
            <p>
              Unlike congested metropolitan shifting corridors, the Chandigarh to Ropar route is exceptionally smooth and fast. However, successful relocations in Ropar require acute local familiarity: navigating historic narrow lanes in Old Ropar (Sadar Bazaar, Fulat Bazaar, Gandhi Chowk), adhering to security protocols and speed regulations inside the expansive Bela Road campus of the Indian Institute of Technology (IIT Ropar), crossing the Solkhian Toll Plaza with commercial e-Way compliances, and navigating around the Sirhind Canal and Rupnagar Headworks.
            </p>
            <p>
              Apple Logistics operates regular daily container trips between Chandigarh, Mohali, Panchkula, and Ropar. Our teams are equipped with customized closed containers, hydraulic ramps, air-bubble rolls, edge guards, and trained carpenters who manage dismantling, packing, transit, unloading, and reassembly in one single day without hassle.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div
            className="card mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center"
            style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '24px' }}
          >
            <div>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Total Highway Distance</p>
              <p style={{ fontSize: '26px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>42 – 48 km</p>
              <p style={{ fontSize: '12.5px', color: '#64748b' }}>via NH 205 (Kharar-Kurali 4-lane)</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Truck Transit Time</p>
              <p style={{ fontSize: '26px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>45 – 60 Mins</p>
              <p style={{ fontSize: '12.5px', color: '#64748b' }}>Kharar flyover bypasses all jams</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Shifting Completion</p>
              <p style={{ fontSize: '26px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>Same-Day Delivery</p>
              <p style={{ fontSize: '12.5px', color: '#64748b' }}>Pack in AM, unpack in PM</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Toll &amp; Border Checkpoints</p>
              <p style={{ fontSize: '26px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>1 Toll Plaza</p>
              <p style={{ fontSize: '12.5px', color: '#64748b' }}>Solkhian Toll (FASTag verified)</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 1/2/3/4 BHK Rate Table with Genuine Transparent Pricing */}
      <section className="section bg-slate-50" aria-labelledby="rates-table">
        <div className="wrap">
          <SectionHead
            id="rates-table"
            eyebrow="Transparent Rate Card · 2026 Updated"
            title={
              <>
                Chandigarh to Ropar <span className="hl">Shifting Rate Table</span>
              </>
            }
            lead="No vague estimates or surprise surcharges. Here is our genuine, itemized rate breakdown for household and institutional shifting from Chandigarh/Mohali to Ropar (Rupnagar)."
          />

          <div className="table-wrap mt-8" style={{ overflowX: 'auto' }}>
            <table className="w-full text-left border-collapse" style={{ minWidth: '780px', background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ background: '#1e293b', color: '#fff', fontSize: '14.5px' }}>
                  <th style={{ padding: '16px 20px' }}>Home Size / Move Type</th>
                  <th style={{ padding: '16px 20px' }}>Recommended Vehicle</th>
                  <th style={{ padding: '16px 20px' }}>Packing &amp; Materials</th>
                  <th style={{ padding: '16px 20px' }}>Loading &amp; Unloading</th>
                  <th style={{ padding: '16px 20px' }}>Transport &amp; Toll</th>
                  <th style={{ padding: '16px 20px', color: '#fbbf24' }}>Total Est. Cost</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '14px', color: '#334155' }}>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>
                    1 RK / Student Room / Bachelor PG
                    <span style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 400 }}>Single bed, desk, chair, 4-6 carton boxes, luggage</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>Tata Ace / Bolero Maxi</td>
                  <td style={{ padding: '16px 20px' }}>₹1,500 – ₹2,200</td>
                  <td style={{ padding: '16px 20px' }}>₹1,500 – ₹2,000 (2 Crew)</td>
                  <td style={{ padding: '16px 20px' }}>₹2,500 – ₹3,300</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹5,500 – ₹7,500</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>
                    1 BHK Apartment / Faculty Studio
                    <span style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 400 }}>Double bed, wardrobe, fridge, washing machine, TV, 10-15 boxes</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>14 Ft Closed Container</td>
                  <td style={{ padding: '16px 20px' }}>₹2,500 – ₹3,500</td>
                  <td style={{ padding: '16px 20px' }}>₹2,200 – ₹3,000 (3 Crew)</td>
                  <td style={{ padding: '16px 20px' }}>₹3,800 – ₹5,000</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹8,500 – ₹11,500</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>
                    2 BHK Family Apartment / Floor
                    <span style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 400 }}>2 Beds, 5-seater sofa, dining table, kitchen appliances, 20-30 boxes</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>17 Ft / 19 Ft Container</td>
                  <td style={{ padding: '16px 20px' }}>₹4,500 – ₹6,000</td>
                  <td style={{ padding: '16px 20px' }}>₹3,500 – ₹4,500 (4 Crew)</td>
                  <td style={{ padding: '16px 20px' }}>₹5,500 – ₹7,500</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹13,500 – ₹18,000</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>
                    3 BHK Premium Flat / Independent House
                    <span style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 400 }}>3 Beds, L-shape sofa, modular units, ACs, RO, plants, 35-50 boxes</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>19 Ft / 22 Ft Container</td>
                  <td style={{ padding: '16px 20px' }}>₹6,500 – ₹8,500</td>
                  <td style={{ padding: '16px 20px' }}>₹4,800 – ₹6,500 (5 Crew)</td>
                  <td style={{ padding: '16px 20px' }}>₹7,500 – ₹10,000</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹18,500 – ₹25,000</td>
                </tr>
                <tr>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>
                    4 BHK Kothi / Senior Faculty Villa
                    <span style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 400 }}>Full duplex home, heavy wooden furnishings, lawn set, 60+ boxes</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>24 Ft / 32 Ft Container</td>
                  <td style={{ padding: '16px 20px' }}>₹9,000 – ₹12,500</td>
                  <td style={{ padding: '16px 20px' }}>₹6,500 – ₹8,500 (6 Crew)</td>
                  <td style={{ padding: '16px 20px' }}>₹10,500 – ₹14,000</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹26,000 – ₹35,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-muted-foreground" style={{ fontSize: '12.5px', color: '#64748b', lineHeight: 1.6 }}>
            * Rates include 5-ply heavy corrugated cartons, virgin air-bubble rolls, stretch wrap film, adhesive tapes, loading labor, vehicle fuel, Solkhian toll charges, and basic transit placement. Service tax / GST (5% for standard transport or 18% with full ITC claim) and optional comprehensive transit insurance (3% declared value) are calculated transparently upon request.
          </p>
        </div>
      </section>

      {/* 4. Car & Bike Transportation Section */}
      <section className="section" aria-labelledby="vehicle-rates">
        <div className="wrap">
          <SectionHead
            id="vehicle-rates"
            eyebrow="Safe Vehicle Relocation"
            title={
              <>
                Car &amp; Bike Transport: <span className="hl">Chandigarh to Ropar Rates</span>
              </>
            }
            lead="Transport your two-wheeler or car safely to Ropar without highway odometer wear, rock-chip damage, or driving exhaustion."
          />

          <div className="table-wrap mt-8" style={{ overflowX: 'auto' }}>
            <table className="w-full text-left border-collapse" style={{ minWidth: '700px', background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ background: '#1e293b', color: '#fff', fontSize: '14.5px' }}>
                  <th style={{ padding: '16px 20px' }}>Vehicle Category</th>
                  <th style={{ padding: '16px 20px' }}>Popular Models</th>
                  <th style={{ padding: '16px 20px' }}>Packaging &amp; Protection</th>
                  <th style={{ padding: '16px 20px' }}>Carrier Mode</th>
                  <th style={{ padding: '16px 20px', color: '#fbbf24' }}>Standard Rate</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '14px', color: '#334155' }}>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>Commuter Scooter / Bike</td>
                  <td style={{ padding: '16px 20px' }}>Activa, Jupiter, Splendor, Pulsar 125/150</td>
                  <td style={{ padding: '16px 20px' }}>Double bubble wrap + corrugated fork guards</td>
                  <td style={{ padding: '16px 20px' }}>Covered Container with wheel clamps</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹1,800 – ₹2,500</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>Cruiser / Heavy Motorcycle</td>
                  <td style={{ padding: '16px 20px' }}>Royal Enfield Classic 350, Bullet, Hunter, Jawa</td>
                  <td style={{ padding: '16px 20px' }}>Triple-layer bubble, engine wrap, mirror shields</td>
                  <td style={{ padding: '16px 20px' }}>Dedicated hydraulic ratchet tie-down</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹2,400 – ₹3,200</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>Sports &amp; Superbike</td>
                  <td style={{ padding: '16px 20px' }}>KTM Duke, Kawasaki Ninja, BMW GS, Harley</td>
                  <td style={{ padding: '16px 20px' }}>Custom wooden crating &amp; scratch-proof foam</td>
                  <td style={{ padding: '16px 20px' }}>Zero-vibration hydraulic lift carrier</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹3,500 – ₹4,800</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>Hatchback Car</td>
                  <td style={{ padding: '16px 20px' }}>Alto, WagonR, Swift, i10, Tiago</td>
                  <td style={{ padding: '16px 20px' }}>Tyre chocks, bumper edge guards, interior covers</td>
                  <td style={{ padding: '16px 20px' }}>Closed hydraulic carrier / Pilot driver</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹4,500 – ₹6,500</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>Sedan / Compact SUV</td>
                  <td style={{ padding: '16px 20px' }}>Dzire, Honda City, Verna, Brezza, Creta, Nexon</td>
                  <td style={{ padding: '16px 20px' }}>Comprehensive pre-move inspection checklist</td>
                  <td style={{ padding: '16px 20px' }}>Covered car carrier / Professional pilot</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹5,500 – ₹7,500</td>
                </tr>
                <tr>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: '#0f172a' }}>Large SUV / Premium 4×4</td>
                  <td style={{ padding: '16px 20px' }}>Fortuner, Scorpio-N, XUV700, Thar, Endeavour</td>
                  <td style={{ padding: '16px 20px' }}>High-clearance ratchet lashing &amp; GPS report</td>
                  <td style={{ padding: '16px 20px' }}>Dedicated ramp loading container</td>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>₹7,000 – ₹9,500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card mt-8" style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '20px' }}>
            <h4 style={{ color: '#1e40af', fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>
              Vehicle Relocation Safety Protocols on the Chandigarh–Ropar Highway
            </h4>
            <ul style={{ fontSize: '14px', color: '#1e3a8a', lineHeight: 1.7, paddingLeft: '20px', listStyleType: 'disc' }}>
              <li><strong>Pre-Transit Inspection:</strong> Every bike and car undergoes a joint 18-point photographic inspection documenting exterior bodywork, odometer reading, and fuel levels prior to loading.</li>
              <li><strong>Fuel Level Safety Rule:</strong> For safety against highway temperature variations, we recommend keeping vehicle fuel levels at approximately 15% to 25% (dry run protocol).</li>
              <li><strong>No Dual Loading Shocks:</strong> Two-wheelers are locked on individual steel floor mounts with shock-absorbing rubber buffers, ensuring handle grips, levers, and rear view mirrors remain completely vibration-free.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Real Ground Realities & Local Regulations in Ropar / Rupnagar */}
      <section className="section bg-slate-50" aria-labelledby="ground-realities">
        <div className="wrap">
          <SectionHead
            id="ground-realities"
            eyebrow="Local Ground Expertise"
            title={
              <>
                Ropar (Rupnagar) Shifting: <span className="hl">Ground Realities &amp; Rules</span>
              </>
            }
            lead="Local knowledge separates professional movers from amateur transporters. Here is what every customer moving to Ropar must know about campus rules, narrow market lanes, and highway regulations."
          />

          <div className="grid gap-8 md:grid-cols-2 mt-10">
            {/* Box 1: IIT Ropar Protocols */}
            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '28px', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span style={{ background: '#eff6ff', color: '#2563eb', padding: '10px', borderRadius: '10px', display: 'inline-flex' }}>
                  <Icon name="shield" />
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>1. IIT Ropar (Bela Road) Campus Regulations</h3>
              </div>
              <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.7 }}>
                The permanent campus of <strong>IIT Ropar</strong> spans over 500 acres along Bela Road by the Sutlej River. Shifting faculty and students into IIT requires strict adherence to security SOPs:
              </p>
              <ul style={{ fontSize: '14px', color: '#334155', lineHeight: 1.7, marginTop: '12px', paddingLeft: '18px', listStyleType: 'disc' }}>
                <li><strong>Main Security Gate Clearance:</strong> All commercial vehicles must register at the Bela Road Security Post. Driver Aadhaar, driver's license, vehicle RC, pollution fitness, and consignment inventory list are physically checked.</li>
                <li><strong>Faculty Housing (Type IV &amp; V Blocks):</strong> Wide access roads allow direct 17ft container parking; however, unloading must happen in designated bays without obstructing emergency fire hydrants and ambulance routes.</li>
                <li><strong>Student Hostels (Chenab, Beas, Sutlej, Raavi):</strong> Heavy trucks are not permitted on inner pedestrian pathways. We use specialized heavy-duty hand trolleys to shift luggage, bicycles, and study desks right into hostel lift lobbies.</li>
                <li><strong>Speed Limit &amp; Silence Zone:</strong> A strict 20 km/h speed limit applies throughout campus roads with round-the-clock CCTV surveillance.</li>
              </ul>
            </div>

            {/* Box 2: Old Ropar vs Modern Colonies */}
            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '28px', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span style={{ background: '#fef3c7', color: '#d97706', padding: '10px', borderRadius: '10px', display: 'inline-flex' }}>
                  <Icon name="truck" />
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>2. Old Bazaar Lanes vs Modern Residential Townships</h3>
              </div>
              <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.7 }}>
                Ropar has two distinct urban layouts that dictate logistics strategy:
              </p>
              <ul style={{ fontSize: '14px', color: '#334155', lineHeight: 1.7, marginTop: '12px', paddingLeft: '18px', listStyleType: 'disc' }}>
                <li><strong>Old Ropar Bazaars (Sadar Bazaar, Fulat Bazaar, Gandhi Chowk, Railway Road):</strong> Characterized by century-old brick construction, high pedestrian footfall, and low-hanging electrical wires. Large 17ft/19ft containers cannot negotiate these turns. Apple Logistics arranges <em>Tata Ace shuttle transfers</em> to deliver directly to the doorstep.</li>
                <li><strong>Modern Colonies (Giani Zail Singh Nagar, Model Town, Dashmesh Nagar):</strong> Planned with broad 35ft to 50ft avenues, ample driveway parking, and easy heavy container docking. Delivery here proceeds quickly with direct hydraulic unloading.</li>
                <li><strong>Thermal Plant Township (GGSSTP Colony):</strong> Housing for Punjab State Power Corporation Ltd (PSPCL) engineers on the bypass road has gate-check protocols where gate passes must be stamped before entry.</li>
              </ul>
            </div>

            {/* Box 3: Kharar-Kurali Corridor & Solkhian Toll */}
            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '28px', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span style={{ background: '#dcfce7', color: '#15803d', padding: '10px', borderRadius: '10px', display: 'inline-flex' }}>
                  <Icon name="check" />
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>3. Kharar-Kurali Highway Timing &amp; Solkhian Toll</h3>
              </div>
              <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.7 }}>
                Understanding transit timing on NH 205 ensures an efficient move:
              </p>
              <ul style={{ fontSize: '14px', color: '#334155', lineHeight: 1.7, marginTop: '12px', paddingLeft: '18px', listStyleType: 'disc' }}>
                <li><strong>Kharar Elevated Corridor:</strong> Previously, Kharar and Kurali junctions caused 1.5-hour traffic blockages. The elevated highway now provides uninterrupted 60 km/h cruising right up to Ropar city outskirts.</li>
                <li><strong>Chandigarh UT Commercial Curfew:</strong> In Chandigarh city sectors, heavy commercial vehicles face rush-hour restrictions (8:30 AM – 10:30 AM and 5:30 PM – 7:30 PM). We dispatch trucks either early morning (7:00 AM) or midday (11:00 AM) to avoid delays.</li>
                <li><strong>Solkhian Toll Plaza:</strong> Located between Kurali and Ropar. All Apple Logistics vehicles carry commercial FASTag with automated clearance, preventing highway bottlenecks.</li>
              </ul>
            </div>

            {/* Box 4: Sutlej River & Canal Bridge Guidelines */}
            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '28px', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '10px', borderRadius: '10px', display: 'inline-flex' }}>
                  <Icon name="home" />
                </span>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>4. Sutlej River Climate &amp; Sirhind Canal Bridges</h3>
              </div>
              <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.7 }}>
                Ropar sits at the confluence of the Sutlej River and the historic Sirhind Canal:
              </p>
              <ul style={{ fontSize: '14px', color: '#334155', lineHeight: 1.7, marginTop: '12px', paddingLeft: '18px', listStyleType: 'disc' }}>
                <li><strong>Canal Regulator Weight Limits:</strong> The historic Sirhind Canal bridge at Rupnagar Headworks has weight and axle regulations. Apple Logistics routes all heavy container traffic via the modern National Highway bypass bridge.</li>
                <li><strong>Monsoon Moisture Safeguards:</strong> Properties located along Bela Road and riverine belts experience high atmospheric humidity during July–September. We wrap electronics, solid wood furnishings, and fabric mattresses with 5-layer waterproof stretch film and insert silica gel moisture absorbers in boxes.</li>
                <li><strong>Haveli Ropar &amp; Paprala Outskirts:</strong> Rapidly developing farmhouses and private villas along the highway require high-ground offloading ramps during monsoon rains.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Real Shifting Photos Showcase */}
      <section className="section" aria-labelledby="real-photos">
        <div className="wrap">
          <SectionHead
            id="real-photos"
            eyebrow="Genuine Work On The Ground"
            title={
              <>
                Real Shifting Photos: <span className="hl">Apple Logistics in Action</span>
              </>
            }
            lead="See how our trained crews pack, wrap, crate, and load household goods, appliances, and delicate furniture with industrial-grade care."
          />

          <div className="photo-grid mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PHOTOS.slice(0, 4).map((photo, index) => (
              <div
                key={index}
                className="card overflow-hidden"
                style={{
                  padding: 0,
                  borderRadius: '14px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.06)',
                  background: '#fff',
                }}
              >
                <div style={{ position: 'relative', width: '100%', height: '220px' }}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '16px 18px' }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', lineHeight: 1.4 }}>
                    {index === 0 && 'Multi-Layer Sofa & Fabric Wrapping with Heavy Stretch Film'}
                    {index === 1 && 'Heavy Wooden Dining Table Edge Guarding & Bubble Pack'}
                    {index === 2 && 'Fragile Glassware & Dish Pack Crating for Safe Transit'}
                    {index === 3 && 'Sealed Weatherproof Container Loading with Ratchet Straps'}
                  </p>
                  <p style={{ fontSize: '12.5px', color: '#64748b', marginTop: '6px' }}>
                    {index === 0 && 'Zero dust, zero stains, and high abrasion resistance during transit.'}
                    {index === 1 && 'Corrugated corner guards prevent edge dings and lacquer chips.'}
                    {index === 2 && 'Honeycomb paper cushion and double-wall boxes prevent transit shock.'}
                    {index === 3 && 'Tied with high-tensile lashing belts inside 100% covered container.'}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-8 text-center"
            style={{
              background: '#f8fafc',
              border: '1px dashed #cbd5e1',
              borderRadius: '12px',
              padding: '16px',
              fontSize: '13.5px',
              color: '#475569',
            }}
          >
            Looking for authentic moving footage? Follow our daily shifting updates on WhatsApp or request live packing video updates directly from our supervisor on move day.
          </div>
        </div>
      </section>

      {/* 7. Step-by-Step Shifting Process */}
      <section className="section bg-slate-50" aria-labelledby="shifting-process">
        <div className="wrap">
          <SectionHead
            id="shifting-process"
            eyebrow="Seamless 5-Step Execution"
            title={
              <>
                How We Move You from <span className="hl">Chandigarh to Ropar</span>
              </>
            }
            lead="Our standardized moving workflow ensures clear timelines, transparent documentation, and zero moving day stress."
          />

          <div className="grid gap-6 md:grid-cols-5 mt-10">
            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '22px' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: '#2563eb', display: 'block', marginBottom: '8px' }}>01</span>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Free Survey &amp; Quote</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Share your inventory via WhatsApp video call or request a home survey in Chandigarh/Mohali for an exact binding quote.
              </p>
            </div>

            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '22px' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: '#2563eb', display: 'block', marginBottom: '8px' }}>02</span>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>5-Layer Packing</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Our uniformed team arrives with 5-ply cartons, bubble wrap, edge guards, and blankets to pack every room systematically.
              </p>
            </div>

            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '22px' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: '#2563eb', display: 'block', marginBottom: '8px' }}>03</span>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Container Loading</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Items are safely stacked and anchored using ratchet belts inside our weatherproof, sealed, dedicated container trucks.
              </p>
            </div>

            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '22px' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: '#2563eb', display: 'block', marginBottom: '8px' }}>04</span>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>45-Min Highway Transit</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Direct express transit via NH 205 (Kharar flyover &amp; Kurali bypass) with FASTag clearance at Solkhian toll plaza.
              </p>
            </div>

            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '22px' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: '#2563eb', display: 'block', marginBottom: '8px' }}>05</span>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Unloading &amp; Setup</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Safe portage into your new home or IIT campus quarter, bed reassembly, appliance placement, and carton debris removal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Localities We Serve in Ropar (Rupnagar) */}
      <section className="section" aria-labelledby="localities-served">
        <div className="wrap">
          <SectionHead
            id="localities-served"
            eyebrow="Coverage Across Rupnagar District"
            title={
              <>
                Neighborhoods We Serve Across <span className="hl">Ropar &amp; Surroundings</span>
              </>
            }
            lead="Whether your new home is in an upscale colony, educational campus, or historical quarter, Apple Logistics covers every street of Rupnagar."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">
            <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>IIT Ropar (Bela Road Campus)</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Complete coverage for faculty housing (Type IV/V quarters), staff residential enclaves, research scholar suites, and student hostel clusters.
              </p>
            </div>

            <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Giani Zail Singh Nagar (GZS Nagar)</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Premier residential sector featuring wide avenues, private kothis, doctor and lawyer residences, with full container docking access.
              </p>
            </div>

            <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Model Town &amp; Dashmesh Nagar</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                High-demand family localities near College Road and Old Bus Stand with multiple multi-storey apartments and independent floors.
              </p>
            </div>

            <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Old City &amp; Sadar Bazaar</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Heritage commercial heart (Fulat Bazaar, Gandhi Chowk, Railway Road). Specialized mini-tempo shuttle delivery for narrow streets.
              </p>
            </div>

            <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>GGSSTP Colony (Thermal Plant)</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Official township for PSPCL thermal plant engineers, technical staff quarters, and nearby industrial corridors along the bypass.
              </p>
            </div>

            <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Solkhian, Haveli &amp; Paprala Highway Belt</h4>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Rapidly expanding highway developments, modern farmhouses, roadside gated enclaves, and upcoming commercial establishments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs Section with Schema */}
      <section className="section bg-slate-50" aria-labelledby="faqs-title">
        <div className="wrap">
          <SectionHead
            id="faqs-title"
            eyebrow="Common Customer Questions"
            title={
              <>
                Frequently Asked <span className="hl">Questions</span>
              </>
            }
            lead="Everything you need to know about pricing, transit timelines, packing protocols, and campus regulations for moving from Chandigarh to Ropar."
          />

          <div className="mt-8 space-y-4 max-w-4xl mx-auto">
            {FAQS.map((faq, index) => (
              <details
                key={index}
                className="card group cursor-pointer"
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '20px 24px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
                }}
              >
                <summary style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{faq.q}</span>
                  <span style={{ fontSize: '20px', color: '#2563eb', fontWeight: 700 }}>+</span>
                </summary>
                <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', fontSize: '14.5px', color: '#475569', lineHeight: 1.75 }}>
                  {faq.a.map((paragraph, pIndex) => (
                    <p key={pIndex} className={pIndex > 0 ? 'mt-3' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Moving Tips & Inventory Checklist */}
      <section className="section" aria-labelledby="moving-tips">
        <div className="wrap">
          <SectionHead
            id="moving-tips"
            eyebrow="Expert Relocation Advice"
            title={
              <>
                Smart Shifting Tips for <span className="hl">Chandigarh to Ropar Moves</span>
              </>
            }
            lead="Proven practical tips from Apple Logistics supervisors to save money, prevent breakage, and settle into your new Ropar home in record time."
          />

          <div className="grid gap-6 md:grid-cols-3 mt-8">
            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}>
              <div style={{ color: '#2563eb', marginBottom: '10px' }}>
                <Icon name="check" />
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>Reserve IIT Gate Pass Early</h4>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.7 }}>
                If moving to IIT Ropar, notify the campus estate office and security wing 24 to 48 hours before the move. Sharing vehicle registration numbers and driver identification in advance prevents gate holding delays.
              </p>
            </div>

            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}>
              <div style={{ color: '#2563eb', marginBottom: '10px' }}>
                <Icon name="shield" />
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>Opt for Closed Container Trucks</h4>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.7 }}>
                While the highway distance is only 45 km, open tarpaulin tempos expose sofas and electronics to highway soot, construction dust near Kurali, and sudden rain. Always demand dedicated closed container vehicles.
              </p>
            </div>

            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}>
              <div style={{ color: '#2563eb', marginBottom: '10px' }}>
                <Icon name="home" />
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>Schedule Mid-Morning Dispatch</h4>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.7 }}>
                Start loading around 8:00 AM or 9:00 AM in Chandigarh or Mohali. This allows our container to cross the Kharar elevated highway by 11:30 AM, reach Ropar before 1:00 PM, and complete full unpacking before evening.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Last Updated Note & Schema Notice */}
      <div className="wrap mb-12">
        <UpdatedNote date="2026-11-11" label="November 11, 2026" />
      </div>

      {/* 12. Final Call to Action Band */}
      <CtaBand
        title="Ready to Shift from Chandigarh to Ropar (Rupnagar)? Get your free quote today."
        quoteHref="#quote"
      />
    </>
  );
}
