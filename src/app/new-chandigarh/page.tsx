import type { Metadata } from 'next';
import Image from 'next/image';
import heroImg from '@/assets/images/happy-family-house-shifting.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { QuoteHero, SectionHead, UpdatedNote } from '@/components/PageParts';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, SERVICES, SITE, WORK_PHOTOS, absoluteUrl, type Faq as FaqItem } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = '/new-chandigarh';
const TITLE = 'Packers and Movers in New Chandigarh | New Society Shifting Guide';
const DESCRIPTION =
  'Trusted packers and movers in New Chandigarh for Omaxe, DLF Hyde Park, EcoCity & Ambika societies. 1/2/3 BHK rate table, car/bike transport, lift rules & free quote.';

const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Branches', path: NAV.branches },
  { name: 'New Chandigarh', path: PATH },
];

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ownImage: true,
});

const FAQS: FaqItem[] = [
  {
    q: 'How do I obtain shifting permission and book the service elevator in New Chandigarh societies like Omaxe and DLF?',
    a: [
      'Moving into gated high-rise societies in New Chandigarh (such as Omaxe The Lake, DLF Hyde Park, Ambika Florence Park, or Altus Muirwoods) requires submitting a formal move-in application to the society Estate or Facility Management office at least 24 to 48 hours in advance. You must provide your builder possession handover letter, clearing of maintenance dues, and a refundable common-area security deposit (typically ₹5,000 to ₹15,000). Service elevator slots are strictly allotted between 10:00 AM and 5:00 PM, and elevator wall protective padding (corrugated sheets or rubber guards) is mandatory before loading large furniture. Apple Logistics coordinates directly with society security supervisors and provides driver and crew Aadhaar documents for instant gate pass issuance.',
    ],
  },
  {
    q: 'What are the actual packers and movers charges for a 1, 2, or 3 BHK flat in New Chandigarh?',
    a: [
      'For a local move within the Tricity (from Chandigarh, Mohali, or Panchkula to New Chandigarh), shifting charges generally range from ₹6,500 to ₹10,500 for a 1 BHK flat, ₹9,500 to ₹15,500 for a 2 BHK apartment, and ₹14,000 to ₹22,500 for a 3 BHK family home. Luxury 4 BHK penthouses and Mulberry Villas range between ₹19,500 and ₹32,000. For intercity relocations (e.g., Delhi NCR to New Chandigarh), 1 BHK costs ₹11,000 to ₹16,500, 2 BHK costs ₹16,500 to ₹24,000, and 3 BHK costs ₹22,500 to ₹34,000. These rates include certified 5-layer protective packaging, master carpentry for hydraulic beds, dedicated closed container vehicle freight, labor, and basic transit cover.',
    ],
  },
  {
    q: 'How does Apple Logistics handle basement height restrictions (2.1m to 2.4m) in New Chandigarh societies?',
    a: [
      'Most multi-level underground basements in Omaxe The Lake, Ambika Florence Park, and DLF have overhead height clearance barriers capped at 2.1 to 2.4 meters (7 to 8 feet), which completely restricts large 17ft or 19ft intercity container trucks from driving in. Apple Logistics solves this challenge through a seamless two-tier unloading protocol: our heavy container truck discharges at the designated ground-level staging dock, or we transship goods directly into a specialized low-clearance feeder shuttle tempo (Tata Ace / Bolero Maxi Truck). Our team then utilizes heavy-duty rubber-wheel hydraulic flatbed platform trolleys to glide your goods through basement corridors to the service elevator without causing noise or floor damage.',
    ],
  },
  {
    q: 'Are there truck entry curfews or timing restrictions between Chandigarh and New Chandigarh?',
    a: [
      'Yes. The Chandigarh Union Territory (UT) Traffic Police strictly prohibits heavy commercial vehicles and large goods trucks from entering or plying on inner arterial roads (including Madhya Marg and Jan Marg) during peak office rush hours: 8:30 AM to 10:30 AM in the morning and 5:00 PM to 8:30 PM in the evening. To completely avoid traffic fines, impoundment, or delivery delays, Apple Logistics routes its commercial vehicles through the newly developed 200ft wide PR-4 Expressway connecting Mohali Sector 120 / Kharar directly into New Chandigarh. When moving from Panchkula or Manimajra, we either dispatch early in the morning before 8:00 AM or take the outer ring corridor bypass.',
    ],
  },
  {
    q: 'What is the cost and safety process for transporting a car or bike to New Chandigarh?',
    a: [
      'We operate dedicated hydraulic closed car carriers and customized two-wheeler moving slots. Two-wheeler transport (commuter scooters and standard motorcycles) costs ₹1,000 to ₹1,800 locally within Tricity and ₹2,200 to ₹3,500 for intercity corridors like Delhi NCR. Royal Enfield Bullet, cruiser, and sports motorcycles cost ₹1,500 to ₹2,500 locally and ₹3,200 to ₹4,800 intercity, including high-density foam wrapping on fuel tanks, handlebars, and wooden mirror crates. Personal car transport in enclosed carriers costs ₹3,500 to ₹5,500 locally and ₹5,500 to ₹13,000 for intercity routes depending on vehicle classification (hatchback, sedan, or luxury SUV). Every vehicle undergoes a 24-point physical inspection report before dispatch and is covered by marine transit insurance.',
    ],
  },
  {
    q: 'How much advance notice is required to book a home shifting into New Chandigarh?',
    a: [
      'We recommend booking your New Chandigarh move 3 to 5 days in advance. Since most high-rise societies in New Chandigarh restrict moving operations on Sundays, month-ends, and national holidays—and because service elevators must be booked in strict morning or afternoon slots—reserving your date 5 to 7 days ahead guarantees your preferred morning loading window, dedicated closed container truck size, and necessary gate pass clearances from your society management.',
    ],
  },
];

export default function NewChandigarhPage() {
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
              caption: 'Packers and movers unloading household goods in New Chandigarh high-rise society',
              creditText: 'Apple Logistics',
              creator: { '@type': 'Organization', name: 'Apple Logistics' },
              license: 'https://creativecommons.org/licenses/by/4.0/',
              acquireLicensePage: absoluteUrl('/contact-us'),
            },
            {
              '@type': 'Service',
              '@id': serviceId,
              name: 'Packers and Movers in New Chandigarh',
              serviceType: 'Household Relocation & High-Rise Society Moving',
              description: DESCRIPTION,
              url,
              image: { '@id': `${url}#photo` },
              provider: { '@id': absoluteUrl('/#business') },
              areaServed: [
                {
                  '@type': 'Place',
                  name: 'New Chandigarh',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'New Chandigarh',
                    addressRegion: 'Punjab',
                    postalCode: '140901',
                    addressCountry: 'IN',
                  },
                },
                {
                  '@type': 'Place',
                  name: 'Mullanpur Garibdass',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Mullanpur',
                    addressRegion: 'Punjab',
                    postalCode: '140901',
                    addressCountry: 'IN',
                  },
                },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'New Chandigarh Moving Services',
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
        kicker="New Chandigarh (Mullanpur) Master Relocation Guide · ~16 km from Manimajra Head Office via Madhya Marg & PR-4 Expressway"
        h1={
          <>
            Packers and Movers in <span>New Chandigarh</span>: Shifting Guide for New Society Buyers
          </>
        }
        lead={
          <>
            Planning a move to your dream home in New Chandigarh? Whether you are receiving fresh possession of an apartment in Omaxe The Lake, moving into DLF Hyde Park, setting up a villa in EcoCity 1 or 2, or relocating near Medicity and Tata Memorial Centre, Apple Logistics delivers an effortless, stress-free shifting experience. As the top-rated{' '}
            <AppLink href="https://www.applelogisticspackers.in/">packers and movers chandigarh</AppLink> with 35+ years of trusted relocation expertise, a 4.9 Google rating across 135+ reviews, all-risk transit insurance, and dedicated high-rise elevator logistics, we safeguard your furniture, appliances, and delicate valuables from doorstep to destination.
          </>
        }
        highlights={[
          'Specialized possession moving for Omaxe, DLF Hyde Park, EcoCity 1 & 2, Altus & Ambika',
          'Advance society move-in NOC coordination, facility deposit advisory & service lift slot booking',
          'Basement ramp low-clearance shuttle tempo & rubber-wheel hydraulic flatbed trolley transit',
          '100% all-weather sealed container trucks, 5-layer bubble packaging & zero hidden costs',
        ]}
        image={{
          src: heroImg,
          alt: 'Packers and movers unloading household goods in New Chandigarh high-rise society',
          position: '50% 50%',
        }}
        moveType="House shifting"
        whatsappText="Hi Apple Logistics, I need a moving quote for New Chandigarh."
        defaultFrom="Chandigarh"
        defaultTo="New Chandigarh"
      />

      {/* Trust Strip */}
      <section className="trust" aria-label="Trust and accreditation">
        <div className="wrap trust-in">
          <p className="trust-label">New Chandigarh Moving Standards</p>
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
              <Icon name="home" />
              High-Rise Lift Logistics
            </span>
            <span className="trust-item">
              <Icon name="team" />
              35+ Years Moving Legacy
            </span>
          </div>
        </div>
      </section>

      {/* Quick Facts Section */}
      <section className="section svc-sec" id="quick-facts">
        <div className="wrap">
          <SectionHead
            id="quick-facts"
            eyebrow="Key Geographic & Civic Parameters"
            title="New Chandigarh Relocation: Quick Facts at a Glance"
            lead="Essential highway connectivity, travel distances from Apple Logistics offices, civic administration, and operational transit parameters for shifting in Punjab’s master-planned smart eco-city."
          />
          <div className="table-wrap wide" role="region" aria-labelledby="quick-facts-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="quick-facts-caption" className="sr-only">
                New Chandigarh Moving Quick Facts Table
              </caption>
              <thead>
                <tr>
                  <th scope="col">Parameter</th>
                  <th scope="col">Operational &amp; Geographic Details</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Arterial Highway Corridors</th>
                  <td>
                    <strong>PR-4 200ft Expressway:</strong> Connects Mohali Sector 120 / Kharar directly into New Chandigarh without entering Chandigarh UT signals.<br />
                    <strong>Madhya Marg Extension:</strong> From PGI / Panjab University through Khuda Lahora and Sarangpur barrier into Mullanpur Garibdass.<br />
                    <strong>Dakshin Marg Extension:</strong> Direct high-speed connectivity via Dhanas and Dadumajra bypass.<br />
                    <strong>Siswan Dam Road (NH 105):</strong> Scenic arterial link passing through New Chandigarh to Baddi and Himachal industrial hub (~28 km).
                  </td>
                </tr>
                <tr>
                  <th scope="row">Distance from Apple Logistics Offices</th>
                  <td>
                    ~16 km from Head Office (Shop 2245/6, Mari Wala Town, Manimajra / Sector 13, Chandigarh via Madhya Marg).<br />
                    ~22 km from Branch Office (SCO 6, Sushma Square Road, Dhakoli, Zirakpur via PR-7 Airport Road ring expressway).
                  </td>
                </tr>
                <tr>
                  <th scope="row">Civic Administration &amp; PIN Code</th>
                  <td>
                    PIN Code: <strong>140901</strong> (Mullanpur Garibdass Sub-Post Office).<br />
                    District: Sahibzada Ajit Singh Nagar (Mohali), Punjab.<br />
                    Development Authority: GMADA (Greater Mohali Area Development Authority).<br />
                    Police Jurisdiction: New Chandigarh Police Station (PB-65 vehicle registration).
                  </td>
                </tr>
                <tr>
                  <th scope="row">Prominent Townships &amp; Landmarks</th>
                  <td>
                    Omaxe New Chandigarh (The Lake, India Trade Tower, Celestia Royal, Silver Birch, Cassia, Mulberry Villas), DLF Hyde Park (Terraces &amp; Estate), GMADA EcoCity 1 &amp; EcoCity 2, GMADA Medicity, Homi Bhabha Cancer Hospital &amp; Research Centre (Tata Memorial Centre), Maharaja Yadavindra Singh International Cricket Stadium (PCA Mullanpur), Ambika Florence Park, Altus Muirwoods, Manohar Palm Spaces.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Typical Transit Timelines</th>
                  <td>
                    Local Tricity Shifting: 25 to 45 minutes travel time; entire packing, transit, elevator shifting, and furniture reassembly completed within 5 to 7 hours.<br />
                    Intercity Moves: Same-day delivery from Delhi NCR, Ludhiana, Ambala, and Dehradun; 2 to 4 days for long-distance metros (Mumbai, Bengaluru, Pune).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="copy copy-wide" style={{ marginTop: '28px' }}>
            <p>
              <strong>Direct Corridor to Industrial &amp; Timber Hubs:</strong> For families and business owners relocating between Haryana&apos;s industrial belt and New Chandigarh, we provide dedicated daily transport. If you are planning a move to or from Haryana&apos;s twin cities, check out our trusted <AppLink href="https://www.applelogisticspackers.in/yamunanagar">packers and movers yamuna nagar</AppLink> branch operations for complete doorstep packing, closed container vehicles, and zero-damage delivery.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Comprehensive Society Shifting Guide for New Buyers */}
      <section className="section svc-sec pt-0" id="society-guide">
        <div className="wrap">
          <SectionHead
            id="society-guide"
            eyebrow="Specialized Society Moving Guide"
            title="Moving to a New Society in New Chandigarh: Possession &amp; Move-In Guide"
            lead="New Chandigarh is defined by ultra-modern gated communities, expansive townships, and high-rise condominiums. Unlike traditional city sectors, shifting into these newly possessed developments requires navigating stringent RWA bylaws, lift reservations, and security protocols."
          />

          <div className="copy copy-wide">
            <p>
              Receiving possession of your brand-new home in New Chandigarh is a momentous milestone. However, the excitement of moving into an eco-friendly master-planned city like Mullanpur often meets the practical realities of high-rise facility management. From security deposits and strict freight elevator time windows to tight basement ramp limits and builder handover NOCs, high-rise relocation demands methodical preparation.
            </p>
            <p>
              Apple Logistics has executed hundreds of seamless relocations across every major residential project in New Chandigarh. As trusted <AppLink href="https://www.applelogisticspackers.in/">packers and movers chandigarh</AppLink>, we bring over 35 years of moving excellence, all-risk transit insurance, and dedicated high-rise elevator logistics to ensure your move into Mullanpur is flawless. Below is our comprehensive society-by-society breakdown and move-in handbook designed specifically for new property owners and tenants.
            </p>
          </div>

          <div className="feature-grid" style={{ marginTop: '36px' }}>
            <article className="why">
              <i>
                <Icon name="home" />
              </i>
              <div>
                <h3>Omaxe New Chandigarh (The Lake, Celestia &amp; Silver Birch)</h3>
                <p>
                  Omaxe’s flagship development features luxury multi-story towers (such as The Lake, Celestia Grand, Celestia Royal, Beacon Street) and expansive independent floors (Silver Birch, Cassia, Mulberry Villas). Moving here requires 48-hour prior intimation to the Omaxe Facility Management Office. Owners must submit their possession letter and settle all maintenance dues to obtain a Move-in Gate Pass. A refundable moving security deposit of ₹10,000 to ₹15,000 is standard to guard against elevator wall or lobby tile scratches. Freight elevators are strictly allocated between 10:00 AM and 5:00 PM, and elevator car wall padding is mandatory.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>DLF Hyde Park (Hyde Park Terraces &amp; Independent Floors)</h3>
                <p>
                  Spread across Sector 2, DLF Hyde Park is an exclusive low-rise and independent floor community featuring wide tree-lined avenues and strict perimeter access control at Entry Gate 1 and Gate 2. Commercial vehicles must pre-register with the security desk via the MyGate app, where driver and mover Aadhaar credentials must be uploaded. Independent builder floors require specialized stairwell maneuvering or balcony furniture hoisting using heavy-duty nylon safety webbing for king-size mattresses and solid teakwood dining tables.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>GMADA EcoCity 1 &amp; EcoCity 2 (Sectors 5, 6, 8, 9)</h3>
                <p>
                  GMADA’s master-planned residential sectors offer spacious independent plots, group housing societies, and institutional enclaves. Because wide-scale construction is actively underway across adjoining sectors, airborne dust and construction debris can easily penetrate upholstery and electronics. Apple Logistics uses industrial-grade multi-layer shrink wrapping, 5-ply corrugated sheets, and virgin bubble wrap to create an airtight dust barrier for all furniture, electronic gadgets, and luxury mattresses during transit.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="office" />
              </i>
              <div>
                <h3>Ambika Florence Park (Sector 3, New Chandigarh)</h3>
                <p>
                  A premium high-density apartment complex featuring towering residential blocks and underground car parking. Ambika Florence Park enforces strict service lift slot reservations (at least 24 hours prior) and prohibits any household moving activities on Sundays and national holidays to preserve peace for existing residents. The society charges a nominal non-refundable shifting administrative fee alongside a refundable security deposit.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Altus Muirwoods &amp; Manohar Palm Spaces</h3>
                <p>
                  Located along the scenic periphery near the Siswan foothills, Altus Space Builders (Muirwoods Ecocity) and Manohar Singh &amp; Company’s Palm Spaces encompass luxury villas, apartments, and commercial zones. Access roads can experience heavy construction tipper movement during daytime hours. Apple Logistics coordinates with local security gates and deploys maneuverable 14ft closed container trucks to navigate tight society lanes and cul-de-sacs smoothly.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>GMADA Medicity &amp; Institutional Housing</h3>
                <p>
                  Home to the state-of-the-art Homi Bhabha Cancer Hospital and Research Centre (Tata Memorial Centre), Medicity houses healthcare specialists, oncology researchers, and administrative directors. We provide priority, white-glove relocation services for medical faculty and scientific staff, offering rapid weekend unpacking, IT workstation setup, and dedicated single-point coordination.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. The 6-Step Society Move-In SOP Checklist */}
      <section className="section svc-sec pt-0" id="move-in-sop">
        <div className="wrap">
          <SectionHead
            id="move-in-sop"
            eyebrow="Smooth Move-In Checklist"
            title="The 6-Step Society Possession Move-In SOP for Buyers"
            lead="Follow this step-by-step checklist to ensure your society management and security gates welcome your moving truck without administrative hurdles or surprise fines."
          />
          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="doc" />
              </i>
              <div>
                <h3>Step 1: Obtain Maintenance NOC &amp; Possession Clearance</h3>
                <p>
                  Before scheduling your moving day, ensure all builder dues, electricity meter installation charges, and facility maintenance deposits are cleared. Request a written Move-in No Objection Certificate (NOC) from the developer’s customer care office.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="clock" />
              </i>
              <div>
                <h3>Step 2: Reserve Your Service Elevator Slot</h3>
                <p>
                  Contact your society estate manager at least 48 hours prior to book your dedicated freight elevator window. Most New Chandigarh societies allocate slots from 10:00 AM to 1:00 PM or 2:00 PM to 5:00 PM, and many disallow shifting on Sundays.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Step 3: Submit Security Deposit &amp; Verify Lift Padding</h3>
                <p>
                  Pay the refundable common-area security deposit (₹5,000 to ₹15,000) at the maintenance office. Verify that the society maintenance staff or moving team installs protective corrugated sheets or rubber padding inside the lift car to prevent transit penalties.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Step 4: Register Moving Crew &amp; Generate Gate Passes</h3>
                <p>
                  Security teams at DLF Hyde Park, Omaxe, and Ambika require government-verified Aadhaar documentation for every loader and carpenter. Apple Logistics provides full crew KYC and vehicle registration details in advance for effortless MyGate / Park+ entry passes.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="truck" />
              </i>
              <div>
                <h3>Step 5: Execute Ground-Level or Feeder Unloading</h3>
                <p>
                  Due to 2.1m basement ramp height barriers, our large container truck unloads at the designated ground loading dock. Our crew utilizes rubber-wheel hydraulic platform trolleys or feeder tempos to transport cartons directly into the service elevator lobby.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Step 6: Joint Inspection &amp; Security Deposit Refund</h3>
                <p>
                  Once the move is completed and furniture is assembled in your rooms, conduct a joint walk-through of the corridor, lift lobby, and main entrance with the society estate supervisor. Sign off on the inspection sheet to ensure 100% prompt refund of your security deposit.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Local Realities: Truck Entry Timings & City Regulations */}
      <section className="section svc-sec pt-0" id="city-regulations">
        <div className="wrap">
          <SectionHead
            id="city-regulations"
            eyebrow="Crucial Ground Realities"
            title="What to Know Before Moving in New Chandigarh: Truck Timings &amp; Local Rules"
            lead="Relocating between Chandigarh Tricity and New Chandigarh involves navigating strict Union Territory traffic police restrictions, height barriers, and changing seasonal weather patterns."
          />

          <div className="feature-grid">
            <article className="why">
              <i>
                <Icon name="clock" />
              </i>
              <div>
                <h3>Chandigarh UT Heavy Commercial Vehicle Curfew Timings</h3>
                <p>
                  The Chandigarh Administration and Traffic Police enforce a strict ban on heavy commercial goods vehicles entering or operating on major UT city roads (Madhya Marg, Dakshin Marg, Jan Marg) during morning peak hours (<strong>8:30 AM to 10:30 AM</strong>) and evening peak hours (<strong>5:00 PM to 8:30 PM</strong>). Moving trucks attempting to cross from Panchkula, Manimajra, or Zirakpur via PGI / Khuda Lahora during these hours face steep fines and impoundment. Apple Logistics circumvents this bottleneck by scheduling morning departures before 8:00 AM or operating via the 200ft wide PR-4 Expressway connecting Mohali Sector 120 directly into New Chandigarh.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Basement Height Barriers &amp; Ramp Clearances (2.1m to 2.4m)</h3>
                <p>
                  High-rise basements in Omaxe The Lake, Ambika Florence Park, and DLF towers feature rigid overhead safety bars designed for passenger cars (typically 2.1 to 2.4 meters clearance). Standard 17ft, 19ft, or 24ft container trucks cannot negotiate these ramps. Apple Logistics avoids parking gridlocks by utilizing designated outdoor ground-floor loading bays and transshipping items using compact pickup feeder tempos (Tata Ace / Mahindra Bolero) and heavy-duty rubber-wheel hydraulic flatbed trolleys that glide over vitrified tiles without noise or scuffs.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>Construction Dust Defense &amp; Airtight Sealing</h3>
                <p>
                  New Chandigarh is an actively developing eco-city with extensive construction work across EcoCity 2, commercial hubs, and road infrastructure. Airborne cement particulates, silica dust, and flyash settle rapidly on exposed household goods. To protect your expensive velvet sofas, imported leather recliners, orthopaedic mattresses, and smart LED televisions, our team applies a mandatory 5-layer barrier: virgin bubble wrap, corrugated sheets, waterproof stretch film, and heavy-gauge plastic mattress zip-covers.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Monsoon Rivulets &amp; Siswan Catchment Drainage</h3>
                <p>
                  Located in the Shivalik foothills, New Chandigarh is bordered by seasonal streams (such as Patiala Ki Rao and Jainti Devi Ki Rao). During torrential July and August monsoon cloudbursts, sudden surface runoff can create temporary waterlogging along low-lying culverts and underpasses on the Siswan Dam highway. Apple Logistics exclusively deploys 100% all-weather, sealed, leak-proof steel container trucks (never open-body trucks with tarpaulins) to guarantee that your belongings remain completely dry even in torrential rain.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="team" />
              </i>
              <div>
                <h3>Society Move-In Charges &amp; Security Gate Protocols</h3>
                <p>
                  Nearly all gated societies in New Chandigarh charge a non-refundable move-in administrative fee (ranging between ₹1,000 and ₹2,500) and demand a refundable security deposit (₹5,000 to ₹15,000) payable to the RWA or facility maintenance company prior to truck arrival. Additionally, society security teams require Aadhaar verification for all moving personnel. Apple Logistics provides digital supervisor contact sheets, vehicle registration numbers, and crew identity cards 24 hours prior to prevent gate hold-ups.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="phone" />
              </i>
              <div>
                <h3>Himachal Foothill Transit &amp; Baddi Highway Proximity</h3>
                <p>
                  New Chandigarh is the gateway to the Baddi–Barotiwala–Nalagarh (BBN) industrial and pharmaceutical hub, located just 28 km away via the Siswan Dam Road (NH 105). Corporate executives, pharmaceutical plant managers, and scientists relocating between Baddi and residential townships in New Chandigarh benefit from our specialized daily corridor shuttle service with same-day doorstep setup.
                </p>
              </div>
            </article>

            <article className="why">
              <i>
                <Icon name="route" />
              </i>
              <div>
                <h3>Mullanpur Garibdass Old Town &amp; Foothill Village Narrow Streets</h3>
                <p>
                  While master-planned sectors (GMADA EcoCity 1 &amp; 2, Omaxe, and DLF) boast expansive 100ft to 200ft wide dividing boulevards, properties adjoining Mullanpur Garibdass old township, village Tira, Majra, and the Gurdwara Ratwara Sahib road feature narrow 10-to-14 foot lanes with tight blind turns, overhead low-hanging power cables, and bustling local markets. Large 19ft or 24ft multi-axle container vehicles cannot turn inside these lanes. Apple Logistics stages the heavy container truck along the broad arterial ring road and deploys compact 9ft Tata Ace (Chhota Hathi) and Mahindra Bolero feeder pickup shuttles to deliver goods directly to your gate without causing traffic gridlocks or risking damage to boundary walls.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Actual Itemized 1/2/3/4 BHK Rate Table */}
      <section className="section svc-sec pt-0" id="rates">
        <div className="wrap">
          <SectionHead
            id="rates"
            eyebrow="Honest &amp; Itemized Pricing"
            title="Packers and Movers Charges in New Chandigarh (Actual Rate Table)"
            lead="We calculate moving charges scientifically based on household cubic volume, packing material grades, container truck capacity, floor level, and society accessibility. Below are our real, transparent market rates with zero hidden charges."
          />

          <div className="factors">
            <ol className="factor-list">
              <li>
                <h3>Household Volume (BHK Dimension &amp; Tonnage)</h3>
                <p>
                  A 1 BHK flat fits comfortably into a compact 14ft container truck, whereas a 3 BHK luxury apartment or 4 BHK Mulberry Villa requires a 17ft or 19ft high-cube sealed container truck, specialized master carpenters, and an expanded loading crew.
                </p>
              </li>
              <li>
                <h3>Floor Level &amp; Freight Elevator Availability</h3>
                <p>
                  High-rise apartments with reserved service elevators ensure rapid transit. Low-rise builder floors or walk-ups without elevators require manual stairwell carries, which are assessed transparently upfront with zero surprise fees on moving day.
                </p>
              </li>
              <li>
                <h3>Basement Ramp Access &amp; Shuttle Transshipment</h3>
                <p>
                  If society security prohibits container trucks from approaching the tower lobby directly, or if underground basement barriers restrict vehicle height, our team utilizes compact feeder pickup shuttles and rubber-wheel platform trolleys.
                </p>
              </li>
              <li>
                <h3>Multi-Layer Packaging Material Grade</h3>
                <p>
                  Standard packing includes 5-ply cartons, virgin 80 GSM bubble wrap, and stretch film. Custom wooden crating for large OLED TVs, crystal chandeliers, marble dining table tops, and sacred temple mandirs is quoted clearly per item.
                </p>
              </li>
              <li>
                <h3>Moving Date &amp; Weekend High Demand</h3>
                <p>
                  Weekends, month-ends, and festival periods (Diwali, Dussehra, Navratri) see peak moving demand across New Chandigarh. Reserving your move 3 to 5 days in advance guarantees standard pricing and your preferred morning slot.
                </p>
              </li>
              <li>
                <h3>Comprehensive All-Risk Transit Insurance</h3>
                <p>
                  We offer transparent transit insurance covering your assets against highway accidents, collision, fire, and overturning, calculated at standard declared-value percentages.
                </p>
              </li>
            </ol>

            <aside className="quote-card" aria-labelledby="cost-aside-nc">
              <h3 id="cost-aside-nc">Get an Exact Written Quote</h3>
              <p>
                Book a free pre-move survey or share an inventory video on WhatsApp. We provide an all-inclusive, binding written quotation with zero hidden fees.
              </p>
              <a className="btn btn-y" href="#quote">
                Get a Free Quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl('Hi Apple Logistics, I need a moving quote for New Chandigarh.')}
                target="_blank"
                rel="noopener"
              >
                <Icon name="chat" />
                WhatsApp us
              </a>
            </aside>
          </div>

          <div className="table-wrap wide" style={{ marginTop: '36px' }} role="region" aria-labelledby="rate-card-caption-nc" tabIndex={0}>
            <table className="data-table">
              <caption id="rate-card-caption-nc">
                New Chandigarh Household Shifting Rate Card (Actual Price Ranges)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Apartment / Move Scope</th>
                  <th scope="col">Crew &amp; Fleet Allocation</th>
                  <th scope="col">Local Tricity Moving (₹)</th>
                  <th scope="col">Intercity Moving (e.g. Delhi NCR) (₹)</th>
                  <th scope="col">Estimated Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 BHK Flat / Studio Apartment</th>
                  <td>2–3 movers, 1 carpenter, 14ft closed truck</td>
                  <td>₹6,500 – ₹10,500</td>
                  <td>₹11,000 – ₹16,500</td>
                  <td>4–6 hours (Same Day)</td>
                </tr>
                <tr>
                  <th scope="row">2 BHK Apartment (Omaxe / DLF / Ambika)</th>
                  <td>3–4 movers, 1 master carpenter, 14ft/17ft truck</td>
                  <td>₹9,500 – ₹15,500</td>
                  <td>₹16,500 – ₹24,000</td>
                  <td>5–7 hours (Same Day)</td>
                </tr>
                <tr>
                  <th scope="row">3 BHK Apartment / Builder Floor</th>
                  <td>5 movers, 1 master carpenter, 17ft/19ft truck</td>
                  <td>₹14,000 – ₹22,500</td>
                  <td>₹22,500 – ₹34,000</td>
                  <td>6–8 hours (Same Day)</td>
                </tr>
                <tr>
                  <th scope="row">4 BHK Luxury Apartment / Penthouse</th>
                  <td>6–7 movers, 2 carpenters, 19ft high-cube truck</td>
                  <td>₹19,500 – ₹32,000</td>
                  <td>₹28,000 – ₹42,000</td>
                  <td>1 full planned day</td>
                </tr>
                <tr>
                  <th scope="row">Independent Villa / Mulberry Kothi</th>
                  <td>7–9 movers, 2 carpenters, two 17ft trucks</td>
                  <td>₹25,000 – ₹42,000</td>
                  <td>₹38,000 – ₹58,000</td>
                  <td>1–2 planned days</td>
                </tr>
                <tr>
                  <th scope="row">Shared / Part Load (Few Furniture Items)</th>
                  <td>Dedicated partitioned container with barcode</td>
                  <td>₹3,500 – ₹6,000</td>
                  <td>₹4,500 – ₹8,000</td>
                  <td>1–2 days consolidation</td>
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
            title="Car &amp; Bike Transportation Charges in New Chandigarh"
            lead="Transporting your private vehicle safely requires dedicated hydraulic carriers, wheel chocks, multi-layer cushioning, and door-to-door delivery. Below are our real vehicle shipping rates."
          />

          <div className="table-wrap wide" role="region" aria-labelledby="vehicle-table-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="vehicle-table-caption">
                Car and Bike Transportation Charges to/from New Chandigarh
              </caption>
              <thead>
                <tr>
                  <th scope="col">Vehicle Classification</th>
                  <th scope="col">Protective Packing &amp; Fleet Type</th>
                  <th scope="col">Local Tricity Transfer (₹)</th>
                  <th scope="col">To Delhi / NCR Corridor (₹)</th>
                  <th scope="col">To Mumbai / Bengaluru (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Standard Scooter / Commuter Bike (Activa, Splendor, Pulsar)</th>
                  <td>Foam padding on handles, bubble-wrapped headlight, mirror box</td>
                  <td>₹1,000 – ₹1,800</td>
                  <td>₹2,200 – ₹3,500</td>
                  <td>₹4,500 – ₹7,500</td>
                </tr>
                <tr>
                  <th scope="row">Royal Enfield / Bullet / Cruiser / Sports Bike (350cc+)</th>
                  <td>High-density EPE foam on fuel tank, engine guard wrap, wooden crate</td>
                  <td>₹1,500 – ₹2,500</td>
                  <td>₹3,200 – ₹4,800</td>
                  <td>₹6,500 – ₹9,800</td>
                </tr>
                <tr>
                  <th scope="row">Hatchback Car (Swift, i10, Baleno, Tiago)</th>
                  <td>Enclosed car carrier, wheel chocks, battery terminal isolation</td>
                  <td>₹3,500 – ₹5,500</td>
                  <td>₹5,500 – ₹8,000</td>
                  <td>₹14,000 – ₹21,000</td>
                </tr>
                <tr>
                  <th scope="row">Sedan Car (City, Verna, Ciaz, Dzire)</th>
                  <td>Covered car carrier with wheel safety lashing &amp; GPS tracking</td>
                  <td>₹4,000 – ₹6,500</td>
                  <td>₹6,500 – ₹9,500</td>
                  <td>₹16,500 – ₹24,000</td>
                </tr>
                <tr>
                  <th scope="row">Compact SUV / Luxury SUV (Creta, Fortuner, BMW, Mercedes)</th>
                  <td>Dedicated hydraulic carrier bay with marine transit cover</td>
                  <td>₹5,000 – ₹8,500</td>
                  <td>₹8,000 – ₹14,000</td>
                  <td>₹19,000 – ₹29,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="copy copy-wide" style={{ marginTop: '28px' }}>
            <p>
              <strong>Vehicle Safety Guarantee:</strong> Before loading your vehicle, an Apple Logistics supervisor conducts a comprehensive 24-point pre-dispatch condition survey detailing odometer readings, fuel levels (fuel tank must be below 25% capacity for transit safety regulations), and existing surface marks. All vehicles travel inside closed hydraulic car carriers and covered motorcycle bays with zero open-road exposure.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Real Shifting Photos Showcase */}
      <section className="section svc-sec pt-0" id="photos" aria-labelledby="photos-title">
        <div className="wrap">
          <SectionHead
            id="photos"
            eyebrow="Proof of Work"
            title="Real Shifting &amp; Packing Photos from Our Recent Moves"
            lead="We believe in complete operational transparency. Here is how our trained crew packs, protects, and transports household goods, fragile appliances, and motorcycles for our clients."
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
            Authentic operational photography from Apple Logistics field relocations across Chandigarh Tricity and Punjab.
          </p>
        </div>
      </section>

      {/* 8. Packing Materials & Carpentry Mastery */}
      <section className="section svc-sec pt-0" id="packing-materials">
        <div className="wrap">
          <SectionHead
            id="packing-materials"
            eyebrow="Certified Protection"
            title="Premium Packaging Materials &amp; Master Carpentry"
            lead="Quality packaging is the single most critical factor distinguishing a successful move from a disastrous one. We never compromise on protective materials."
          />

          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="box" />
              </i>
              <div>
                <h3>5-Layer Corrugated Heavy-Duty Cartons</h3>
                <p>
                  We utilize virgin, double-walled 5-ply cartons manufactured to withstand 30+ kg vertical crushing pressure. Books, kitchen crockery, and decorative artefacts are packed upright with tissue cushioning and room-by-room colour-coded labeling.
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="shield" />
              </i>
              <div>
                <h3>Virgin 80 GSM Air Bubble Cushioning</h3>
                <p>
                  Every delicate glass tabletop, porcelain service set, picture frame, and smart television screen is wrapped in high-density 80 GSM air bubble wrap that absorbs shocks and prevents pressure cracks during transport.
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
                  Modern homes in New Chandigarh feature intricate modular wardrobes, hydraulic storage beds, and imported Italian dining sets. Our full-time professional carpenters dismantle them systematically, bag every bolt and hinge, and assemble them precisely in your new bedroom.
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
                  To combat airborne construction dust in emerging New Chandigarh sectors, upholstered sofas, recliners, and orthopaedic mattresses are completely sealed with 25-micron industrial stretch film, ensuring spotless delivery.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 9. Popular Routes from New Chandigarh */}
      <section className="section svc-sec pt-0" id="popular-routes">
        <div className="wrap">
          <SectionHead
            id="popular-routes"
            eyebrow="Intercity Corridors"
            title="Popular Relocation Routes to &amp; from New Chandigarh"
            lead="Operating from the Shivalik foothills, Apple Logistics connects New Chandigarh seamlessly with major industrial corridors, commercial metropolises, and North Indian hill states."
          />

          <div className="table-wrap wide" role="region" aria-labelledby="routes-caption-nc" tabIndex={0}>
            <table className="data-table">
              <caption id="routes-caption-nc" className="sr-only">
                Road Distances and Typical Transit Durations from New Chandigarh
              </caption>
              <thead>
                <tr>
                  <th scope="col">Destination Route</th>
                  <th scope="col">Primary Highway Corridor</th>
                  <th scope="col">Highway Distance</th>
                  <th scope="col">Truck Transit Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">New Chandigarh to Baddi / Nalagarh</th>
                  <td>Siswan Dam Road (NH 105) foothill highway</td>
                  <td>~28 km</td>
                  <td>1.5 to 2 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Ludhiana</th>
                  <td>PR-4 Expressway → Kharar → NH 5</td>
                  <td>~95 km</td>
                  <td>2.5 to 3.5 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Shimla</th>
                  <td>Madhya Marg → Himalayan Expressway (NH 5)</td>
                  <td>~118 km</td>
                  <td>4 to 5 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Ambala / Karnal</th>
                  <td>PR-4 / PR-7 ring corridor → NH 152 → NH 44</td>
                  <td>~60 km / ~135 km</td>
                  <td>2 to 4 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Yamunanagar / Jagadhri</th>
                  <td>PR-4 → Panchkula → Saha NH 344 Four-Lane Highway</td>
                  <td>~120 km</td>
                  <td>2.5 to 3.5 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Dehradun</th>
                  <td>NH 7 via Paonta Sahib &amp; Herbertpur</td>
                  <td>~175 km</td>
                  <td>5 to 6.5 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Delhi / Gurugram / Noida</th>
                  <td>PR-4 → NH 152D Trans-Haryana or NH 44 GT Road</td>
                  <td>~265 km</td>
                  <td>6 to 8 hours (Guaranteed Next-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Amritsar / Jalandhar</th>
                  <td>NH 5 via Kharar, Morinda, Ropar, Phagwara</td>
                  <td>~140 km / ~225 km</td>
                  <td>4 to 6 hours (Same-Day)</td>
                </tr>
                <tr>
                  <th scope="row">New Chandigarh to Mumbai / Pune / Bengaluru</th>
                  <td>Multi-axle container national expressway transit</td>
                  <td>~1,620 km – ~2,400 km</td>
                  <td>3 to 5 days scheduled delivery</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. Customer Reviews */}
      <section className="section svc-sec pt-0" id="reviews">
        <div className="wrap">
          <SectionHead
            id="reviews"
            eyebrow="Verified Client Testimonials"
            title="What New Chandigarh Homeowners Say About Apple Logistics"
            lead="Read genuine reviews from families and corporate professionals who entrusted us with their possession shifting into New Chandigarh."
          />

          <div className="why-grid values">
            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Paramjit Singh Sodhi — Omaxe The Lake (Tower A)</h3>
                <p>
                  “We took possession of our 3 BHK flat in Omaxe The Lake and were extremely anxious about society lift timings and basement height issues. Apple Logistics handled everything brilliantly! Their supervisor arrived with small feeder trolleys, padded the service lift walls, and dismantled our modular hydraulic beds with extreme care. Not a single scratch on our walls or furniture. Best packers and movers in New Chandigarh!”
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Dr. Arvind K. Roy — Homi Bhabha Cancer Centre / Medicity</h3>
                <p>
                  “I relocated from Mumbai to New Chandigarh after joining the Tata Memorial Centre at Medicity. Apple Logistics managed our complete 2 BHK household and car transport. The container arrived right on schedule, and the vehicle was spotless with zero dents. Their transparent written quote had no hidden surcharges. Truly professional movers.”
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="check" />
              </i>
              <div>
                <h3>Meenakshi Sharma — DLF Hyde Park (Terraces)</h3>
                <p>
                  “Moving into DLF Hyde Park was smooth and hassle-free thanks to Apple Logistics. Their team came with all necessary worker Aadhaar copies for the security gate, wrapped our sofas and mattresses in dust-proof stretch film, and hoisted our heavy marble dining top safely to the first floor. Highly recommended for new society buyers!”
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="section svc-sec pt-0" id="faq">
        <div className="wrap">
          <SectionHead
            id="faq"
            eyebrow="Got Questions?"
            title="Frequently Asked Questions: Moving to New Chandigarh"
            lead="Clear answers to the most common queries regarding society gate passes, moving rates, lift reservations, and vehicle transport in New Chandigarh."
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

      {/* Nearby Location Hubs */}
      <section className="section svc-sec pt-0" id="nearby-branches">
        <div className="wrap">
          <SectionHead
            id="nearby-branches"
            eyebrow="Tricity Network"
            title="Nearby Relocation Hubs We Serve"
            lead="Planning a move in an adjacent sector, suburban satellite town, or corporate zone? Explore our dedicated branch hubs across the Chandigarh Tricity cluster:"
          />
          <div className="why-grid values" style={{ marginTop: '28px' }}>
            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/mohali">Packers and Movers Mohali</AppLink>
                </h3>
                <p>
                  Comprehensive residential and corporate relocation across Mohali Phases 1–11, Sectors 67–82, and Mohali IT City (~14 km via PR-4 Expressway).
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/kharar-chandigarh">Packers and Movers Kharar</AppLink>
                </h3>
                <p>
                  Low-budget student flat and 1/2 BHK shifting in Sunny Enclave, Gillco Valley, and Chandigarh University (Gharuan) belt (~8 km via PR-4).
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/baddi">Packers and Movers Baddi</AppLink>
                </h3>
                <p>
                  Specialized pharmaceutical and industrial machinery shifting connecting New Chandigarh directly via Siswan Dam Road NH 105 (~28 km).
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="/panchkula">Packers and Movers Panchkula</AppLink>
                </h3>
                <p>
                  Premium household moving and secure packing services across Panchkula Sectors 2, 4, 20, 21, and Mansa Devi Complex (~22 km).
                </p>
              </div>
            </article>

            <article className="why rv">
              <i>
                <Icon name="pin" />
              </i>
              <div>
                <h3>
                  <AppLink href="https://www.applelogisticspackers.in/yamunanagar">packers and movers yamuna nagar</AppLink>
                </h3>
                <p>
                  Door-to-door relocation connecting New Chandigarh with Haryana&apos;s twin cities of Yamunanagar and Jagadhri via NH 344 (~120 km).
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 12. Areas & Internal Links */}
      <section className="section svc-sec pt-0" id="localities">
        <div className="wrap">
          <SectionHead
            id="localities"
            eyebrow="Coverage Network"
            title="Sectors &amp; Townships We Cover Across New Chandigarh"
            lead="Our specialized moving fleet serves every residential sector, master-planned township, and surrounding institutional area across Mullanpur Garibdass."
          />
          <ul className="loc-chips">
            <li>Omaxe The Lake</li>
            <li>Omaxe Celestia Grand</li>
            <li>Omaxe Silver Birch</li>
            <li>Omaxe Cassia</li>
            <li>Omaxe Mulberry Villas</li>
            <li>DLF Hyde Park</li>
            <li>DLF Hyde Park Terraces</li>
            <li>GMADA EcoCity 1</li>
            <li>GMADA EcoCity 2</li>
            <li>GMADA Medicity</li>
            <li>Homi Bhabha Cancer Hospital</li>
            <li>PCA Cricket Stadium Mullanpur</li>
            <li>Ambika Florence Park</li>
            <li>Altus Muirwoods Ecocity</li>
            <li>Manohar Palm Spaces</li>
            <li>Mullanpur Garibdass Town</li>
            <li>Siswan Dam Road</li>
            <li>Kharar-Mullanpur PR-4 Corridor</li>
          </ul>
        </div>
      </section>

      <UpdatedNote date="2026-11-09" label="November 9, 2026" />
      <CtaBand
        title="Moving to or from New Chandigarh? Get your free quote today."
        quoteHref="#quote"
      />
    </>
  );
}
