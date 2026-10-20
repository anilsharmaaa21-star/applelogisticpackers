import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Crumb } from '@/lib/seo';

/** Visible breadcrumb trail (the matching BreadcrumbList JSON-LD comes from webPageJsonLd). */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.path}>
            {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Banner for inner pages, in the same style as the home hero. With an image it
 * renders the dark photo card; without one, a light card suited to long documents.
 */
export function PageHero({
  title,
  lead,
  crumbs,
  image,
  imageAlt = '',
  imagePosition,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  image?: StaticImageData;
  imageAlt?: string;
  /** CSS object-position for the photo, e.g. "50% 25%" to keep faces in frame. */
  imagePosition?: string;
  children?: ReactNode;
}) {
  return (
    <section className={image ? 'page-hero page-hero-img' : 'page-hero'} aria-labelledby="page-title">
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="page-hero-bg"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      )}
      <svg className="swoosh" viewBox="0 0 380 330" fill="none" aria-hidden="true">
        <path
          d="M-10 300C90 290 205 225 190 128 177 42 92 24 70 82 46 146 140 196 220 140 286 94 320 30 360-10"
          stroke={image ? '#DCE8F2' : '#FFFFFF'}
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>
      <Breadcrumbs crumbs={crumbs} />
      <h1 id="page-title">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
      {children && <div className="hero-actions">{children}</div>}
    </section>
  );
}
