import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import type { Crumb } from '@/lib/seo';
import { SERVICES, SITE, liveLinks, type MoveType } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { AppLink } from './AppLink';
import { Icon, Star } from './Icon';
import { Breadcrumbs } from './PageHero';
import { QuoteForm } from './QuoteForm';

/** Eyebrow, H2 and lead used at the top of content sections. The H2 id is `${id}-title`. */
export function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  center,
  dark,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={center ? 'sec-head sec-head-c' : 'sec-head'}>
      {eyebrow && <p className={dark ? 'eyebrow eyebrow-y' : 'eyebrow'}>{eyebrow}</p>}
      <h2 className="title" id={`${id}-title`}>
        {title}
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/** "On this page" jump links under the hero. */
export function TocBar({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className="toc-bar" aria-label="On this page">
      <p>On this page</p>
      <ol>
        {items.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`}>{t.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** "Page last updated" line shown above the closing call to action. */
export function UpdatedNote({ date, label }: { date: string; label: string }) {
  return (
    <p className="wrap svc-updated">
      Page last updated: <time dateTime={date}>{label}</time>
    </p>
  );
}

/** Dark hero with breadcrumbs, H1, highlights and calls to action, plus the quote form (beside it on desktop). */
export function QuoteHero({
  crumbs,
  kicker,
  h1,
  lead,
  highlights,
  image,
  moveType,
  whatsappText,
  defaultFrom,
  defaultTo,
}: {
  crumbs: Crumb[];
  kicker: string;
  h1: ReactNode;
  lead: ReactNode;
  highlights: string[];
  image?: { src: StaticImageData; alt: string; position?: string };
  moveType: MoveType;
  whatsappText: string;
  defaultFrom?: string;
  defaultTo?: string;
}) {
  return (
    <section className="hero svc-hero" aria-labelledby="page-title">
      <div className={image ? 'hero-media' : 'hero-media plain'}>
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 75vw, 100vw"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        )}
        <svg className="swoosh" viewBox="0 0 380 330" fill="none" aria-hidden="true">
          <path
            d="M-10 300C90 290 205 225 190 128 177 42 92 24 70 82 46 146 140 196 220 140 286 94 320 30 360-10"
            stroke="#DCE8F2"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
        <Breadcrumbs crumbs={crumbs} />
        <p className="kicker">{kicker}</p>
        <h1 id="page-title">{h1}</h1>
        <p className="hero-sub">{lead}</p>
        <ul className="svc-points">
          {highlights.map((h) => (
            <li key={h}>
              <Icon name="check" />
              {h}
            </li>
          ))}
        </ul>
        <div className="hero-actions">
          <a className="btn btn-y" href={SITE.phone.href}>
            <Icon name="phone" />
            <span className="hide-sm">Call {SITE.phone.display}</span>
            <span className="show-sm">Call Now</span>
          </a>
          <a className="btn btn-o" href={whatsappUrl(whatsappText)} target="_blank" rel="noopener">
            <Icon name="chat" />
            WhatsApp
          </a>
        </div>
        <p className="svc-rating">
          <span className="stars" role="img" aria-label={`Rated ${SITE.rating.value} out of 5`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} />
            ))}
          </span>
          {SITE.rating.value} on Google · {SITE.rating.count}+ reviews
        </p>
      </div>
      <QuoteForm defaultType={moveType} defaultFrom={defaultFrom} defaultTo={defaultTo} />
    </section>
  );
}

/** Image cards for the other services, followed by related blog guides. */
export function RelatedServices({
  current,
  guides,
  title = (
    <>
      More ways we can <span className="hl">help</span>
    </>
  ),
}: {
  current?: string;
  guides: { href: string; label: string }[];
  title?: ReactNode;
}) {
  const others = SERVICES.filter((s) => s.slug !== current);
  guides = liveLinks(guides);
  return (
    <section className="section pt-0" aria-labelledby="related-title">
      <div className="wrap">
        <h2 className="title title-c" id="related-title">
          {title}
        </h2>
        <div className={others.length === 5 ? 'related related-5' : 'related'}>
          {others.map((s) => (
            <article key={s.slug} className="icard">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 900px) 24vw, 50vw" />
              <AppLink className="arrow stretched" href={s.slug} aria-label={s.name}>
                <Icon name="arrow-ur" />
              </AppLink>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
            </article>
          ))}
        </div>
        {guides.length > 0 && (
          <div className="guides-box">
            <h3>Helpful guides from our blog</h3>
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
