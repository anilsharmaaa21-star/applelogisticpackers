import { GEO } from '@/content/locations/geo';
import type { CreditedPhoto, LocationContent } from '@/content/locations/types';
import { locationJsonLd } from '@/lib/schema';
import { pageMetadata, type Crumb } from '@/lib/seo';
import { LOCATIONS, NAV, OFFICES, SERVICES, liveLinks } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { AppLink } from '../AppLink';
import { CtaBand } from '../CtaBand';
import { Faq, Reviews } from '../home/Proof';
import { Icon, type IconName } from '../Icon';
import { JsonLd } from '../JsonLd';
import { formatDate } from '../LegalDoc';
import { QuoteHero, SectionHead, TocBar, UpdatedNote } from '../PageParts';
import { AreaMap } from './AreaMap';
import { DistanceChart } from './DistanceChart';

type GeoKey = keyof typeof GEO.locations;

export const locationMetadata = (c: LocationContent) =>
  pageMetadata({ title: c.title, description: c.description, path: c.path, ownImage: true });

export const locationCrumbs = (c: LocationContent): Crumb[] => [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: NAV.locations },
  { name: c.name, path: c.path },
];

const SERVICE_ICONS: Record<string, IconName> = {
  '/house-shifting': 'home',
  '/office-shifting': 'office',
  '/warehouse-storage': 'box',
  '/car-transportation': 'car',
  '/bike-transportation': 'route',
};

const km = (n: number) => `${Math.round(n).toLocaleString('en-IN')} km`;
const CHART_MAX_KM = 800;

/** Shared layout for location pages: hero with quote form, local facts, map, services, areas, routes, cost, proof and FAQ. */
export function LocationPage({ content: c }: { content: LocationContent }) {
  const geo = GEO.locations[c.path as GeoKey];
  const crumbs = locationCrumbs(c);
  const office = c.officeIndex !== undefined ? OFFICES[c.officeIndex] : undefined;
  const toc = [
    { id: 'overview', label: 'Overview' },
    { id: 'services', label: 'Services' },
    { id: 'areas', label: 'Areas we cover' },
    { id: 'moving-here', label: `Moving in ${c.name}` },
    ...(c.extra ? [{ id: c.extra.id, label: c.extra.toc }] : []),
    { id: 'routes', label: 'Routes & distances' },
    { id: 'cost', label: 'Cost' },
    { id: 'faq', label: 'FAQs' },
  ];

  return (
    <>
      <JsonLd data={locationJsonLd(c, crumbs)} />
      <QuoteHero
        crumbs={crumbs}
        kicker={c.kicker}
        h1={c.h1}
        lead={c.lead}
        highlights={c.highlights}
        image={{ src: c.photo.image, alt: c.photo.alt, position: c.photo.position }}
        moveType="House shifting"
        whatsappText={`Hi Apple Logistics, I need a moving quote in ${c.name}.`}
      />
      <PhotoCredit photo={c.photo} />
      <TocBar items={toc} />

      <section className="loc-facts-sec" aria-label={`${c.name} at a glance`}>
        <dl className="wrap loc-facts">
          {office ? (
            <div className="loc-fact loc-fact-hi">
              <dt>Our office here</dt>
              <dd>
                <b>{office.label}</b>
                <span>
                  {office.street}, {office.city} {office.postalCode}
                </span>
              </dd>
            </div>
          ) : (
            <div className="loc-fact loc-fact-hi">
              <dt>From our head office</dt>
              <dd>
                <b>{km(geo.kmFromHeadOffice)}</b>
                <span>by road from Manimajra, Chandigarh</span>
              </dd>
            </div>
          )}
          {c.facts.map((f) => (
            <div key={f.label} className="loc-fact">
              <dt>{f.label}</dt>
              <dd>
                <b>{f.value}</b>
                {f.note && <span>{f.note}</span>}
                {f.source && (
                  <a className="loc-src" href={f.source.url} target="_blank" rel="noopener">
                    {f.source.label}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section svc-sec" id="overview" aria-labelledby="overview-title">
        <div className="wrap split">
          <div className="copy">
            <SectionHead id="overview" eyebrow={`Packers and movers in ${c.name}`} title={c.intro.title} />
            {c.intro.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <figure className="map-fig">
            <AreaMap slug={c.path as GeoKey} name={c.name} />
            <figcaption>
              {office
                ? `${c.name} and nearby areas we serve. Our ${c.name} office is ${km(geo.kmFromHeadOffice)} by road from the Manimajra head office.`
                : `${c.name} and nearby areas we serve, drawn to scale from OpenStreetMap data.`}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section svc-sec pt-0" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <SectionHead
            id="services"
            eyebrow="What we do here"
            title={
              <>
                Moving services in <span className="hl">{c.name}</span>
              </>
            }
            lead={`Every service is available in ${c.name}, from a single-room shift to a full office move.`}
            center
          />
          <div className="feature-grid loc-services">
            {SERVICES.map((s) => (
              <article key={s.slug} className="why">
                <i>
                  <Icon name={SERVICE_ICONS[s.slug] ?? 'truck'} />
                </i>
                <div>
                  <h3>
                    <AppLink href={s.slug}>
                      {s.name} in {c.name}
                    </AppLink>
                  </h3>
                  <p>{c.services[s.slug]}</p>
                </div>
              </article>
            ))}
            <div className="cta-mini">
              <p>Need more than one? Combine them under one written quote.</p>
              <a className="btn btn-n" href="#quote">
                Get a free quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section svc-sec pt-0" id="areas" aria-labelledby="areas-title">
        <div className="wrap">
          <SectionHead id="areas" eyebrow="Areas we cover" title={c.localities.title} lead={c.localities.lead} />
          <ul className="loc-chips">
            {c.localities.items.map((name) => {
              const page = LOCATIONS.find((l) => l.name === name);
              return <li key={name}>{page ? <AppLink href={page.slug}>{name}</AppLink> : name}</li>;
            })}
          </ul>
          {c.localities.source && (
            <p className="loc-note">
              Locality names: <a href={c.localities.source.url} target="_blank" rel="noopener">{c.localities.source.label}</a>
            </p>
          )}
          {c.pins && c.pins.length > 0 && (
            <div className="table-wrap" role="region" aria-labelledby="pins-caption" tabIndex={0}>
              <table className="data-table">
                <caption id="pins-caption" className="sr-only">
                  PIN codes and post offices in {c.name}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">PIN code</th>
                    <th scope="col">Post offices (India Post)</th>
                  </tr>
                </thead>
                <tbody>
                  {c.pins.map((p) => (
                    <tr key={p.pin}>
                      <th scope="row">{p.pin}</th>
                      <td>{p.offices.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <section className="section svc-sec pt-0" id="moving-here" aria-labelledby="moving-here-title">
        <div className="wrap">
          <SectionHead id="moving-here" eyebrow="Local know-how" title={c.conditions.title} lead={c.conditions.lead} center />
          <div className="feature-grid">
            {c.conditions.items.map((it) => (
              <article key={it.title} className="why">
                <i>
                  <Icon name={it.icon} />
                </i>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {c.extra && (
        <section className="section svc-sec pt-0" id={c.extra.id} aria-labelledby={`${c.extra.id}-title`}>
          <div className="wrap copy copy-wide">
            <SectionHead id={c.extra.id} eyebrow={c.extra.eyebrow} title={c.extra.title} />
            {c.extra.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {c.extra.points && (
              <ul className="checks">
                {c.extra.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <Routes c={c} />

      <section className="section svc-sec pt-0" id="cost" aria-labelledby="cost-title">
        <div className="wrap">
          <SectionHead id="cost" eyebrow="Pricing" title={c.cost.title} lead={c.cost.lead} />
          <div className="factors">
            <ol className="factor-list">
              {c.cost.items.map((f) => (
                <li key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ol>
            <aside className="quote-card" aria-labelledby="cost-aside">
              <h3 id="cost-aside">Get an exact price for {c.name}</h3>
              <p>Book a free survey, or send a list or a short video of your goods on WhatsApp, and we will send a written quote.</p>
              <a className="btn btn-y" href="#quote">
                Get a free quote
              </a>
              <a
                className="btn btn-wa"
                href={whatsappUrl(`Hi Apple Logistics, I need a moving quote in ${c.name}.`)}
                target="_blank"
                rel="noopener"
              >
                <Icon name="chat" />
                WhatsApp us
              </a>
            </aside>
          </div>
        </div>
      </section>

      <Reviews first={c.reviews} />
      <Faq
        items={c.faqs}
        title={
          <>
            Packers and movers in {c.name}:
            <br />
            your <span className="hl">questions</span>
          </>
        }
      />
      <Nearby c={c} />
      <Sources c={c} />
      <UpdatedNote date={c.updated} label={formatDate(c.updated)} />
      <CtaBand title={`Moving in or from ${c.name}? Get a free quote`} quoteHref="#quote" />
    </>
  );
}

function PhotoCredit({ photo }: { photo: CreditedPhoto }) {
  return (
    <p className="wrap photo-credit">
      Photo: {photo.caption} by {photo.author},{' '}
      <a href={photo.licenseUrl} target="_blank" rel="noopener license">
        {photo.license}
      </a>
      , via{' '}
      <a href={photo.sourceUrl} target="_blank" rel="noopener">
        Wikimedia Commons
      </a>
    </p>
  );
}

function Routes({ c }: { c: LocationContent }) {
  const geo = GEO.locations[c.path as GeoKey];
  const rows = c.routes.destinations
    .map((d) => ({ label: d, km: geo.kmTo[d] as number }))
    .filter((r) => typeof r.km === 'number' && r.km > 0)
    .sort((a, b) => a.km - b.km);
  // Very long routes would flatten the chart, so it shows the regional ones and the table lists all.
  const chartRows = rows.filter((r) => r.km <= CHART_MAX_KM).length >= 4 ? rows.filter((r) => r.km <= CHART_MAX_KM) : rows;
  const trimmed = chartRows.length < rows.length;
  return (
    <section className="section svc-sec pt-0" id="routes" aria-labelledby="routes-title">
      <div className="wrap">
        <SectionHead id="routes" eyebrow="Intercity moves" title={c.routes.title} lead={c.routes.lead} />
        <div className="routes">
          <figure className="chart-fig">
            <DistanceChart from={c.name} rows={chartRows} />
            <figcaption>
              Road distance from {c.name}, calculated with OSRM on OpenStreetMap data.
              {trimmed && ` The chart shows routes up to ${CHART_MAX_KM} km; the table lists all of them.`}
            </figcaption>
          </figure>
          <div className="table-wrap" role="region" aria-labelledby="routes-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="routes-caption" className="sr-only">
                Road distances from {c.name} to popular destinations
              </caption>
              <thead>
                <tr>
                  <th scope="col">Route</th>
                  <th scope="col">Road distance</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">
                      {c.name} to {r.label}
                    </th>
                    <td>{km(r.km)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="block-note">
          {c.routes.note ??
            'Distances are by road on the usual route. Actual time on the road depends on traffic, weather, city truck-entry hours and the size of the vehicle, so we confirm the delivery date in your quote.'}
        </p>
      </div>
    </section>
  );
}

function Nearby({ c }: { c: LocationContent }) {
  const geo = GEO.locations[c.path as GeoKey];
  const guides = liveLinks(c.guides);
  const near = Object.entries(geo.kmToLocation)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 8)
    .map(([slug, d]) => ({ slug, d, name: LOCATIONS.find((l) => l.slug === slug)?.name ?? slug }));
  return (
    <section className="section pt-0" aria-labelledby="nearby-title">
      <div className="wrap">
        <SectionHead
          id="nearby"
          eyebrow="Nearby"
          title={
            <>
              Packers and movers <span className="hl">near {c.name}</span>
            </>
          }
          lead="We also have local pages for these nearby areas, listed by road distance from here."
        />
        <ul className="near-grid">
          {near.map((n) => (
            <li key={n.slug}>
              <AppLink href={n.slug}>
                <span>{n.name}</span>
                <small>{km(n.d)}</small>
                <Icon name="arrow-r" />
              </AppLink>
            </li>
          ))}
        </ul>
        {guides.length > 0 && (
          <div className="guides-box">
            <h3>Guides for moving in and around {c.name}</h3>
            <ul className="guides">
              {guides.map((g) => (
                <li key={g.href}>
                  <AppLink href={g.href}>
                    {g.label}
                    <Icon name="arrow-r" />
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function Sources({ c }: { c: LocationContent }) {
  return (
    <section className="section pt-0" aria-labelledby="sources-title">
      <div className="wrap sources">
        <h2 id="sources-title">Sources for the facts on this page</h2>
        <ul>
          {c.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            Road distances: OSRM routing on{' '}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
              OpenStreetMap
            </a>{' '}
            data, retrieved {formatDate(GEO.retrieved)}
          </li>
          {c.pins && c.pins.length > 0 && (
            <li>
              PIN codes:{' '}
              <a href="https://www.indiapost.gov.in/" target="_blank" rel="noopener">
                India Post
              </a>{' '}
              post office directory
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
