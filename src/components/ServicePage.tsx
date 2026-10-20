import Image from 'next/image';
import type { Block, Photo, ServiceContent } from '@/content/services/types';
import { serviceJsonLd } from '@/lib/schema';
import { pageMetadata, type Crumb } from '@/lib/seo';
import { LOCATIONS, NAV, OFFICES } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { AppLink } from './AppLink';
import { CtaBand } from './CtaBand';
import { Faq, Reviews } from './home/Proof';
import { Icon } from './Icon';
import { JsonLd } from './JsonLd';
import { formatDate } from './LegalDoc';
import { QuoteHero, RelatedServices, SectionHead, TocBar, UpdatedNote } from './PageParts';

export const serviceMetadata = (c: ServiceContent) =>
  pageMetadata({ title: c.title, description: c.description, path: c.path, ownImage: true });

const serviceCrumbs = (c: ServiceContent): Crumb[] => [
  { name: 'Home', path: '/' },
  { name: 'Services', path: NAV.services },
  { name: c.name, path: c.path },
];

/** Shared layout for the service pages: hero with quote form, content blocks, proof, FAQ and related links. */
export function ServicePage({ content: c }: { content: ServiceContent }) {
  const crumbs = serviceCrumbs(c);
  const toc = [
    ...c.blocks.filter((b) => b.toc).map((b) => ({ id: b.id, label: b.toc as string })),
    { id: 'faq', label: 'FAQs' },
  ];
  const lowerName = c.name.toLowerCase();

  return (
    <>
      <JsonLd data={serviceJsonLd(c, crumbs)} />
      <QuoteHero
        crumbs={crumbs}
        kicker={c.kicker}
        h1={c.h1}
        lead={c.lead}
        highlights={c.highlights}
        image={c.hero && { src: c.hero.image, alt: c.hero.alt, position: c.hero.position }}
        moveType={c.moveType}
        whatsappText={`Hi Apple Logistics, I need a quote for ${lowerName}.`}
      />
      <TocBar items={toc} />

      {c.blocks.map((b, i) => (
        <BlockSection key={b.id} block={b} first={i === 0} />
      ))}

      <Reviews first={c.reviews} />
      <ServiceAreas name={c.name} />
      <Faq
        items={c.faqs}
        title={
          <>
            Frequently asked
            <br />
            {lowerName} <span className="hl">questions</span>
          </>
        }
      />
      <RelatedServices current={c.path} guides={c.guides} />
      <UpdatedNote date={c.updated} label={formatDate(c.updated)} />
      <CtaBand title={`Ready to book your ${lowerName}?`} quoteHref="#quote" />
    </>
  );
}

function Head({ block: b, center, dark }: { block: Block; center?: boolean; dark?: boolean }) {
  return <SectionHead id={b.id} eyebrow={b.eyebrow} title={b.title} lead={b.lead} center={center} dark={dark} />;
}

function PhotoImage({ photo, sizes }: { photo: Photo; sizes: string }) {
  return typeof photo.src === 'string' ? (
    <Image src={photo.src} alt={photo.alt} width={photo.width ?? 500} height={photo.height ?? 500} sizes={sizes} />
  ) : (
    <Image src={photo.src} alt={photo.alt} sizes={sizes} />
  );
}

function BlockSection({ block: b, first }: { block: Block; first: boolean }) {
  const cls = first ? 'section svc-sec' : 'section svc-sec pt-0';
  const labelled = `${b.id}-title`;

  switch (b.kind) {
    case 'split':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className={b.reverse ? 'wrap split rev' : 'wrap split'}>
            <div className="copy">
              <Head block={b} />
              {b.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {b.points && (
                <ul className="checks">
                  {b.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <figure className="split-media">
              <PhotoImage photo={b.photo} sizes="(min-width: 900px) 45vw, 100vw" />
              {b.photo.caption && (
                <figcaption>
                  <Icon name="check-circle" />
                  {b.photo.caption}
                </figcaption>
              )}
            </figure>
          </div>
        </section>
      );

    case 'cards':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <Head block={b} center />
            <div className="feature-grid">
              {b.items.map((it) => (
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
      );

    case 'tiers':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <Head block={b} />
            <div className="tiers">
              {b.items.map((t) => (
                <article key={t.name} className="tier">
                  <span className="tier-tag">{t.tag}</span>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                  <ul>
                    {t.points.map((p) => (
                      <li key={p}>
                        <Icon name="check" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {b.note && <p className="block-note">{b.note}</p>}
          </div>
        </section>
      );

    case 'steps':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <div className="process">
              <svg className="loop" viewBox="0 0 260 260" fill="none" aria-hidden="true">
                <path
                  d="M10 250C60 170 40 90 110 60c70-30 130 30 90 90-40 60-120 10-90-60C130 40 190 10 250 10"
                  stroke="#F4C142"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
              </svg>
              <Head block={b} dark />
              <ol className={b.steps.length > 4 ? 'steps steps-3' : 'steps'}>
                {b.steps.map((s, i) => (
                  <li key={s.title} className="step">
                    <b>{i + 1}</b>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      );

    case 'table':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <Head block={b} />
            <div
              className={b.head.length > 2 ? 'table-wrap wide' : 'table-wrap'}
              role="region"
              aria-labelledby={labelled}
              tabIndex={0}
            >
              <table className="data-table">
                <caption className="sr-only">{b.caption}</caption>
                <thead>
                  <tr>
                    {b.head.map((h, i) => (
                      <th key={i} scope="col">
                        {h || <span className="sr-only">Feature</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{row[0]}</th>
                      {row.slice(1).map((cell, i) => (
                        <td key={i} data-label={b.head[i + 1] || undefined}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && <p className="block-note">{b.note}</p>}
          </div>
        </section>
      );

    case 'checklist':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <Head block={b} />
            <div className="check-grid">
              {b.groups.map((g) => (
                <div key={g.title} className={g.avoid ? 'check-card no' : 'check-card'}>
                  <h3>{g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>
                        <Icon name={g.avoid ? 'close' : 'check'} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'factors':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <Head block={b} />
            <div className="factors">
              <ol className="factor-list">
                {b.items.map((f) => (
                  <li key={f.title}>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </li>
                ))}
              </ol>
              <aside className="quote-card" aria-labelledby={`${b.id}-aside`}>
                <h3 id={`${b.id}-aside`}>{b.aside.title}</h3>
                <p>{b.aside.text}</p>
                <a className="btn btn-y" href="#quote">
                  Get a free quote
                </a>
                <a className="btn btn-wa" href={whatsappUrl()} target="_blank" rel="noopener">
                  <Icon name="chat" />
                  WhatsApp us
                </a>
              </aside>
            </div>
          </div>
        </section>
      );

    case 'gallery':
      return (
        <section className={cls} id={b.id} aria-labelledby={labelled}>
          <div className="wrap">
            <Head block={b} />
            <div className="work-grid">
              {b.photos.map((p) => (
                <figure key={p.alt} className="work">
                  <PhotoImage photo={p} sizes="(min-width: 900px) 31vw, (min-width: 600px) 46vw, 100vw" />
                  {p.caption && (
                    <figcaption>
                      <Icon name="check-circle" />
                      {p.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
  }
}

function ServiceAreas({ name }: { name: string }) {
  const branches = OFFICES.slice(1).map((o) => o.city.replace(/^Zirakpur$/, 'Dhakoli (Zirakpur)'));
  return (
    <section className="section" aria-labelledby="areas-title">
      <div className="wrap">
        <p className="eyebrow">Service area</p>
        <h2 className="title mt-14" id="areas-title">
          {name} across the <span className="hl">Tricity</span> and beyond
        </h2>
        <p className="lead mt-14">
          From our head office in Manimajra, Chandigarh, and our branches in {branches.join(' and ')}, we serve the
          whole Tricity and towns across Punjab, Haryana and Himachal Pradesh, and we move to and from cities all over
          India.
        </p>
        <nav className="area-chips" aria-label="Locations we serve">
          {LOCATIONS.map((l) => (
            <AppLink key={l.slug} href={l.slug}>
              {l.name}
            </AppLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
