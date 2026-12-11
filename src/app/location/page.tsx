import Image from 'next/image';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Faq } from '@/components/home/Proof';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { DistanceChart } from '@/components/location/DistanceChart';
import { PageHero } from '@/components/PageHero';
import { SectionHead } from '@/components/PageParts';
import { LOCATION_PAGES } from '@/content/locations';
import { GEO } from '@/content/locations/geo';
import heroImg from '@/assets/images/intercity-relocation-himachal.jpg';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { BRANCHES, NAV, OFFICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';

const PATH = NAV.locations;
const TITLE = 'Packers and Movers Locations We Serve';
const DESCRIPTION =
  'Packers and movers in 20 locations across the Tricity, Punjab, Haryana and Himachal Pradesh. See each area, its road distance and a local moving guide.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const REGIONS = ['Tricity', 'Punjab', 'Haryana', 'Himachal Pradesh'] as const;
const REGION_TEXT: Record<(typeof REGIONS)[number], string> = {
  Tricity: 'Mohali, Panchkula and the towns around Chandigarh, all within a short drive of our Manimajra head office.',
  Punjab: 'Towns and cities in Punjab beyond the Tricity, from Banur and Rajpura to Patiala and Jalandhar.',
  Haryana: 'Pinjore on the road to the hills, and Ambala, the junction city on the way to Delhi.',
  'Himachal Pradesh': 'Hill towns and districts on NH 5 and in the Kangra valley, served with our Rampur Bushahr branch.',
};

const km = (n: number) => `${Math.round(n).toLocaleString('en-IN')} km`;

const FAQS: FaqItem[] = [
  {
    q: 'Which areas do your packers and movers cover?',
    a: [
      'We move homes and offices across the Tricity (Chandigarh, Mohali, Panchkula and Zirakpur), towns in Punjab and Haryana such as Kharar, Dera Bassi, Rajpura, Patiala, Ambala and Pinjore, and hill towns in Himachal Pradesh including Shimla, Dharamshala, Palampur, Rampur Bushahr and Kinnaur. We also relocate families from any of these places to cities across India.',
    ],
  },
  {
    q: 'Where are your offices?',
    a: [
      `Our head office is at ${OFFICES[0].street}, ${OFFICES[0].city} ${OFFICES[0].postalCode}. We also have branch offices in Dhakoli, Zirakpur (${OFFICES[1].street}) and in Rampur Bushahr, Himachal Pradesh.`,
    ],
  },
  {
    q: 'Do you charge more for moves outside Chandigarh?',
    a: [
      'Every move is priced on its own volume, distance, access and packing, so a move in a town 40 km away is quoted on the same basis as one in Chandigarh, with the extra distance added. Each local page lists the factors that matter there. The quote is always in writing, with no hidden charges.',
    ],
  },
  {
    q: 'My town is not on this list. Can you still move me?',
    a: [
      `Yes. These pages cover the places our customers ask about most, but we move to and from any city in India. Call ${SITE.phone.display} or send your details on WhatsApp for a quote.`,
    ],
  },
];

export default function LocationsPage() {
  const pages = [...LOCATION_PAGES].sort(
    (a, b) => GEO.locations[a.path as keyof typeof GEO.locations].kmFromHeadOffice - GEO.locations[b.path as keyof typeof GEO.locations].kmFromHeadOffice,
  );
  const dist = (p: (typeof pages)[number]) => GEO.locations[p.path as keyof typeof GEO.locations].kmFromHeadOffice;
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: 'CollectionPage',
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          crumbs: CRUMBS,
          mainEntityId: absoluteUrl(`${PATH}#locations`),
          extra: [
            {
              '@type': 'ItemList',
              '@id': absoluteUrl(`${PATH}#locations`),
              name: 'Locations served by Apple Logistics Packers and Movers',
              itemListElement: pages.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `Packers and movers in ${p.name}`,
                url: absoluteUrl(p.path),
              })),
            },
            {
              '@type': 'FAQPage',
              '@id': absoluteUrl(`${PATH}#faq`),
              mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') },
              })),
            },
          ],
        })}
      />
      <PageHero
        crumbs={CRUMBS}
        image={heroImg}
        imageAlt="Moving truck on a mountain highway in Himachal Pradesh"
        title={
          <>
            Locations we <span>serve</span>
          </>
        }
        lead={`Packers and movers for ${pages.length} places across the Tricity, Punjab, Haryana and Himachal Pradesh, from our head office in Manimajra and branches in Dhakoli and Rampur Bushahr. Each page has local facts, road distances and the things that matter when you move there.`}
      >
        <AppLink className="btn btn-y" href="/contact-us#quote">
          Get a Free Quote
        </AppLink>
        <a className="btn btn-o" href={SITE.phone.href}>
          <Icon name="phone" />
          {SITE.phone.display}
        </a>
      </PageHero>

      {REGIONS.map((region, ri) => {
        const list = pages.filter((p) => p.region === region);
        if (!list.length) return null;
        const id = `region-${ri}`;
        return (
          <section key={region} className={ri === 0 ? 'section' : 'section pt-0'} aria-labelledby={`${id}-title`}>
            <div className="wrap">
              <SectionHead
                id={id}
                eyebrow={`${list.length} ${list.length === 1 ? 'location' : 'locations'}`}
                title={
                  <>
                    Packers and movers in <span className="hl">{region === 'Tricity' ? 'the Tricity' : region}</span>
                  </>
                }
                lead={REGION_TEXT[region]}
              />
              <ul className="loc-cards">
                {list.map((p) => (
                  <li key={p.path} className="icard">
                    <Image src={p.photo.image} alt={p.photo.alt} fill sizes="(min-width: 900px) 24vw, 50vw" />
                    <span className="tag">{p.officeIndex !== undefined ? 'Branch office' : km(dist(p))}</span>
                    <span className="arrow" aria-hidden="true">
                      <Icon name="arrow-ur" />
                    </span>
                    <h3>
                      <AppLink href={p.path}>{p.name}</AppLink>
                    </h3>
                    <p>
                      {p.district === p.name ? p.state : `${p.district}, ${p.state}`}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="section pt-0" aria-labelledby="distances-title">
        <div className="wrap">
          <SectionHead
            id="distances"
            eyebrow="Real road distances"
            title={
              <>
                How far each area is from <span className="hl">our head office</span>
              </>
            }
            lead="Road distance from our office in Manimajra, Chandigarh, on the usual route, calculated with OSRM on OpenStreetMap data."
          />
          <div className="routes">
            <figure className="chart-fig">
              <DistanceChart
                from="our Manimajra head office"
                rows={pages.filter((p) => dist(p) <= 60).map((p) => ({ label: p.name, km: Math.round(dist(p)) }))}
              />
              <figcaption>Areas within 60 km of our head office. The table lists every location.</figcaption>
            </figure>
            <div className="table-wrap" role="region" aria-labelledby="dist-caption" tabIndex={0}>
              <table className="data-table">
                <caption id="dist-caption" className="sr-only">
                  Road distance from our Manimajra head office to every location we serve
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Location</th>
                    <th scope="col">Road distance</th>
                  </tr>
                </thead>
                <tbody>
                  {pages.map((p) => (
                    <tr key={p.path}>
                      <th scope="row">
                        <AppLink href={p.path}>{p.name}</AppLink>
                      </th>
                      <td>{km(dist(p))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="block-note">
            Beyond these areas, our branch network covers {BRANCHES.join(', ')}. See all{' '}
            <AppLink href={NAV.branches}>branches</AppLink>, or read our detailed{' '}
            <AppLink href="/blog/packers-and-movers-in-dharamshala-rates-and-guide">
              Packers and Movers in Dharamshala: Rates and Guide
            </AppLink>
            .
          </p>
        </div>
      </section>

      <Faq
        items={FAQS}
        title={
          <>
            Questions about
            <br />
            the areas we <span className="hl">serve</span>
          </>
        }
      />
      <CtaBand />
    </>
  );
}
