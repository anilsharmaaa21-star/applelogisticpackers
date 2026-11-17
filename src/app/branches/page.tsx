import heroImg from '@/assets/images/all-india-moving-services.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { BRANCHES, LOCATIONS, NAV, OFFICES, SITE } from '@/lib/site';

const PATH = NAV.branches;
const TITLE = 'Branches – Packers & Movers Across India';
const DESCRIPTION =
  'Apple Logistics offices in Chandigarh, Dhakoli (Zirakpur) and Rampur Bushahr, plus packers and movers services in Mumbai, Bangalore, Chennai, Shimla and more.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Branches', path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function BranchesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH, crumbs: CRUMBS })} />
      <PageHero
        crumbs={CRUMBS}
        image={heroImg}
        imageAlt="Freight truck on a highway, representing Apple Logistics moving services across India"
        title={
          <>
            Our <span>branches</span>
          </>
        }
        lead="From our head office in Chandigarh and branches in Dhakoli and Rampur Bushahr, we move homes and businesses across North India and to cities nationwide."
      />

      <section className="section pt-24" aria-labelledby="offices-title">
        <div className="wrap">
          <h2 className="title" id="offices-title">
            Branch <span className="hl">offices</span>
          </h2>
          <ul className="offices offices-lg">
            {OFFICES.map((o) => (
              <li key={o.name} className="office-card">
                <span className="office-tag">{o.label}</span>
                <h3>{o.name.replace(/^.*– /, '')}</h3>
                <address>
                  {o.street},
                  <br />
                  {o.city}, {o.region} {o.postalCode}
                </address>
                <p className="office-meta">
                  <a href={SITE.phone.href}>
                    <Icon name="phone" />
                    {SITE.phone.display}
                  </a>
                </p>
                <a className="link-arrow" href={o.mapsUrl} target="_blank" rel="noopener">
                  Get directions <Icon name="arrow-ur" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="cities-title">
        <div className="wrap areas">
          <div>
            <p className="eyebrow">Across India</p>
            <h2 className="title mt-14" id="cities-title">
              Our packers &amp; movers services <span className="hl">across cities</span>
            </h2>
            <p className="lead mt-14">
              Apart from the Tricity, our teams handle household shifting, office relocation and vehicle transport in
              these cities, as well as moves between any two cities in India.
            </p>
            <ul className="city-grid">
              {['Chandigarh', 'Panchkula', 'Mohali', 'New Chandigarh', ...BRANCHES, 'Shimla'].filter((c, i, a) => a.indexOf(c) === i).map((c) => (
                <li key={c}>
                  <Icon name="pin" />
                  Packers &amp; Movers {c}
                </li>
              ))}
            </ul>
          </div>
          <aside className="office" aria-labelledby="near-title">
            <h3 id="near-title">Tricity &amp; Himachal locations</h3>
            <p className="office-text">Dedicated pages for the areas we serve most often:</p>
            <nav className="area-chips area-chips-dark" aria-label="Local service areas">
              {LOCATIONS.map((l) => (
                <AppLink key={l.slug} href={l.slug}>
                  {l.name}
                </AppLink>
              ))}
            </nav>
            <div style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
              <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>
                Students &amp; PG Room Shifting
              </h4>
              <p style={{ fontSize: '13.5px', color: '#B8C7D4', lineHeight: 1.5, marginBottom: '12px' }}>
                Affordable 1 RK, 1 BHK, PG room and bike shifting across Chandigarh, Mohali, and Tricity campuses.
              </p>
              <AppLink
                className="btn btn-y"
                style={{ fontSize: '13px', padding: '8px 16px', display: 'inline-block' }}
                href="/students-and-pg-room-shifting-chandigarh-mohali"
              >
                Student &amp; PG Shifting Guide →
              </AppLink>
            </div>
            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
              <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>
                Interstate &amp; Defence Relocation
              </h4>
              <p style={{ fontSize: '13.5px', color: '#B8C7D4', lineHeight: 1.5, marginBottom: '12px' }}>
                Chandigarh to Jammu route guide: Lakhanpur border clearance, cantonment rules, 1/2/3 BHK rate card &amp; vehicle transport.
              </p>
              <AppLink
                className="btn btn-y"
                style={{ fontSize: '13px', padding: '8px 16px', display: 'inline-block' }}
                href="/chandigarh-to-jammu-packers-and-movers"
              >
                Chandigarh to Jammu Moving Guide →
              </AppLink>
            </div>
            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
              <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>
                Ropar (Rupnagar) &amp; IIT Campus Shifting
              </h4>
              <p style={{ fontSize: '13.5px', color: '#B8C7D4', lineHeight: 1.5, marginBottom: '12px' }}>
                Kharar-Kurali corridor: IIT Ropar faculty housing &amp; lab shifting, 1/2/3 BHK rate table, car/bike transport &amp; same-day delivery.
              </p>
              <AppLink
                className="btn btn-y"
                style={{ fontSize: '13px', padding: '8px 16px', display: 'inline-block' }}
                href="/chandigarh-to-ropar-packers-and-movers"
              >
                Ropar Shifting Guide →
              </AppLink>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title="Moving to or from one of these cities?" />
    </>
  );
}
