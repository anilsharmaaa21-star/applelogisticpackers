import type { Metadata } from 'next';
import { NAV, SITE, absoluteUrl } from './site';

/** "2026-10-20" → "2026-10-20T00:00:00+05:30" (start of that day in India). */
export const istTime = (date: string) => `${date}T00:00:00+05:30`;

type PageMeta = {
  /** Page title; the layout template appends "| Apple Logistics" unless `absoluteTitle` is set. */
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
  /** The route has its own opengraph-image / twitter-image files. */
  ownImage?: boolean;
  /** Blog posts: shared as an Open Graph article with its dates, section and tags. */
  article?: { published: string; modified: string; section: string; tags: string[] };
  /** Link to an RSS feed in <head>. */
  feed?: string;
};

/*
 * A page's `openGraph` object replaces its parents', so without this the root
 * opengraph-image would not reach inner pages. Routes with their own
 * opengraph-image / twitter-image files pass `ownImage`, because an `images`
 * value set here would win over those files.
 */
const DEFAULT_SHARE_IMAGE = {
  url: '/opengraph-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Apple Logistics movers loading packed cartons for a house shift in Chandigarh',
};

/** Consistent per-page metadata: title, description, canonical, hreflang, Open Graph and Twitter. */
export function pageMetadata({ title, description, path, absoluteTitle, noindex, ownImage, article, feed }: PageMeta): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE.shortName}`;
  const images = ownImage ? {} : { images: [DEFAULT_SHARE_IMAGE] };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: { 'en-IN': path, 'x-default': path },
      ...(feed ? { types: { 'application/rss+xml': [{ url: feed, title: `${SITE.shortName} blog` }] } } : {}),
    },
    openGraph: {
      ...(article
        ? {
            type: 'article' as const,
            publishedTime: istTime(article.published),
            modifiedTime: istTime(article.modified),
            authors: [absoluteUrl(NAV.about)],
            section: article.section,
            tags: article.tags,
          }
        : { type: 'website' as const }),
      locale: SITE.locale,
      siteName: SITE.name,
      url: path,
      title: shareTitle,
      description,
      ...images,
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE.twitterHandle,
      title: shareTitle,
      description,
      ...images,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** WebPage (or a subtype such as AboutPage / ContactPage) linked to the site-wide business entity. */
export function webPageJsonLd({
  type = 'WebPage',
  name,
  description,
  path,
  crumbs,
  dateModified,
  mainEntityId,
  image,
  extra,
}: {
  type?: string;
  name: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  dateModified?: string;
  /** @id of the page's main entity (e.g. a Service in `extra`). */
  mainEntityId?: string;
  /** Absolute URL of the page's main image. */
  image?: string;
  extra?: Record<string, unknown>[];
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': absoluteUrl(`${path}#webpage`),
        url: absoluteUrl(path),
        name,
        description,
        inLanguage: SITE.lang,
        isPartOf: { '@id': absoluteUrl('/#website') },
        about: { '@id': absoluteUrl('/#business') },
        breadcrumb: { '@id': absoluteUrl(`${path}#breadcrumb`) },
        ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
        ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
        ...(dateModified ? { dateModified } : {}),
      },
      { '@id': absoluteUrl(`${path}#breadcrumb`), ...breadcrumbJsonLd(crumbs) },
      ...(extra ?? []),
    ],
  };
}
