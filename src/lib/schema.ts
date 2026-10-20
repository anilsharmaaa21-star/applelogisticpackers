import { GEO } from '@/content/locations/geo';
import type { LocationContent } from '@/content/locations/types';
import type { ServiceContent } from '@/content/services/types';
import type { BlogPost } from '@/content/blog/types';
import { istTime, webPageJsonLd, type Crumb } from './seo';
import { AREA_SERVED, BRAND, FAQS, HOME_DESCRIPTION, HOME_TITLE, NAV, OFFICES, SERVICES, SITE, absoluteUrl, type Faq } from './site';

const BUSINESS_ID = absoluteUrl('/#business');
/** Stable @id for a branch office, shared by the site-wide graph and that branch's location page. */
const branchId = (city: string) => absoluteUrl(`/#branch-${city.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`);
const WEBSITE_ID = absoluteUrl('/#website');
const OG_IMAGE = absoluteUrl('/opengraph-image.jpg');

/** Site-wide entities: the moving company and the website. Rendered in the root layout. */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MovingCompany',
        '@id': BUSINESS_ID,
        name: SITE.name,
        alternateName: SITE.alternateNames,
        url: absoluteUrl('/'),
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl(BRAND.logo.src),
          width: BRAND.logo.width,
          height: BRAND.logo.height,
        },
        image: OG_IMAGE,
        description:
          'Apple Logistics Packers and Movers is a Chandigarh-based relocation company offering household shifting, office relocation, commercial goods shifting, car and bike transportation, packing, loading, unloading and storage services across Tricity and all of India.',
        telephone: SITE.phone.schema,
        email: SITE.email,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: SITE.phone.schema,
          email: SITE.email,
          areaServed: 'IN',
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
        },
        knowsAbout: [
          ...SERVICES.map((s) => s.name),
          'Packing and unpacking',
          'Loading and unloading',
          'Intercity relocation',
          'Transit insurance',
        ],
        priceRange: '₹₹',
        currenciesAccepted: 'INR',
        taxID: SITE.gst,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${SITE.address.street}, ${SITE.address.landmark}`,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.region,
          postalCode: SITE.address.postalCode,
          addressCountry: SITE.address.country,
        },
        geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        hasMap: SITE.mapsUrl,
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: String(SITE.rating.value),
          ratingCount: String(SITE.rating.count),
          bestRating: '5',
        },
        areaServed: areaServed(),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Packing and Moving Services',
          itemListElement: SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.name,
              url: absoluteUrl(s.slug),
              description: s.schemaDescription,
            },
          })),
        },
        sameAs: [...Object.values(SITE.social), SITE.legacyFacebook],
        // Branch offices (the head office is the main entity above).
        department: OFFICES.slice(1).map((o) => ({
          '@type': 'MovingCompany',
          '@id': branchId(o.city),
          name: `${SITE.name} – ${o.city}`,
          telephone: SITE.phone.schema,
          address: {
            '@type': 'PostalAddress',
            streetAddress: o.street,
            addressLocality: o.city,
            addressRegion: o.region,
            postalCode: o.postalCode,
            addressCountry: 'IN',
          },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: absoluteUrl('/'),
        name: SITE.name,
        alternateName: SITE.shortName,
        inLanguage: SITE.lang,
        publisher: { '@id': BUSINESS_ID },
      },
    ],
  };
}

/** Home page entities: the web page itself and its FAQ (built from the same data the page renders). */
export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl('/#webpage'),
        url: absoluteUrl('/'),
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        inLanguage: SITE.lang,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': BUSINESS_ID },
        dateModified: SITE.contentUpdated,
        primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE, width: 1200, height: 630 },
      },
      faqJsonLd(FAQS, '/'),
    ],
  };
}

/** FAQPage built from the same questions the page renders. */
export function faqJsonLd(faqs: Faq[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': absoluteUrl(`${path}#faq`),
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') },
    })),
  };
}

const areaServed = () => [
  ...AREA_SERVED.map((name) => ({ '@type': 'City', name })),
  { '@type': 'Country', name: 'India' },
];

/** Service page entities: WebPage, BreadcrumbList, the Service (offered by the business) and its FAQ. */
export function serviceJsonLd(c: ServiceContent, crumbs: Crumb[]) {
  const url = absoluteUrl(c.path);
  const serviceId = `${url}#service`;
  const card = SERVICES.find((s) => s.slug === c.path);
  const image = card ? absoluteUrl(card.image.src) : OG_IMAGE;
  return webPageJsonLd({
    name: `${c.title} | ${SITE.shortName}`,
    description: c.description,
    path: c.path,
    crumbs,
    dateModified: c.updated,
    mainEntityId: serviceId,
    image,
    extra: [
      {
        '@type': 'Service',
        '@id': serviceId,
        name: c.name,
        serviceType: c.serviceType,
        description: c.description,
        url,
        image,
        provider: { '@id': BUSINESS_ID },
        areaServed: areaServed(),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${c.name} services`,
          itemListElement: c.offers.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      faqJsonLd(c.faqs, c.path),
    ],
  });
}

/**
 * Location page entities: WebPage (with its credited photo), BreadcrumbList, the local moving Service
 * (area served = this place, offered by the business or by the branch office there) and the FAQ.
 */
export function locationJsonLd(c: LocationContent, crumbs: Crumb[]) {
  const url = absoluteUrl(c.path);
  const serviceId = `${url}#service`;
  const geo = GEO.locations[c.path as keyof typeof GEO.locations];
  const office = c.officeIndex !== undefined ? OFFICES[c.officeIndex] : undefined;
  const photo = {
    '@type': 'ImageObject',
    url: absoluteUrl(c.photo.image.src),
    caption: c.photo.caption,
    creditText: c.photo.author,
    creator: { '@type': 'Person', name: c.photo.author },
    license: c.photo.licenseUrl,
    acquireLicensePage: c.photo.sourceUrl,
  };
  const place = {
    '@type': c.placeType,
    name: c.officialName ? `${c.name} (${c.officialName})` : c.name,
    address: { '@type': 'PostalAddress', addressLocality: c.name, addressRegion: c.state, addressCountry: 'IN' },
    ...(geo ? { geo: { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lng } } : {}),
    containedInPlace: { '@type': 'AdministrativeArea', name: `${c.district} district, ${c.state}` },
  };
  return webPageJsonLd({
    name: `${c.title} | ${SITE.shortName}`,
    description: c.description,
    path: c.path,
    crumbs,
    dateModified: c.updated,
    mainEntityId: serviceId,
    extra: [
      { ...photo, '@id': `${url}#photo` },
      {
        '@type': 'Service',
        '@id': serviceId,
        name: `Packers and movers in ${c.name}`,
        serviceType: 'Packing and moving',
        description: c.description,
        url,
        image: { '@id': `${url}#photo` },
        provider: { '@id': office ? branchId(office.city) : BUSINESS_ID },
        areaServed: place,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `Moving services in ${c.name}`,
          itemListElement: SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(s.slug) },
          })),
        },
      },
      faqJsonLd(c.faqs, c.path),
    ],
  });
}

/** The blog itself, shared by the blog page and every post (`isPartOf`). */
const BLOG_ID = absoluteUrl('/blog#blog');

const publisher = () => ({
  '@type': 'MovingCompany',
  '@id': BUSINESS_ID,
  name: SITE.name,
  url: absoluteUrl('/'),
  logo: { '@type': 'ImageObject', url: absoluteUrl(BRAND.logo.src), width: BRAND.logo.width, height: BRAND.logo.height },
});

/** Blog page entities: CollectionPage, BreadcrumbList, the Blog with its rebuilt posts, and a list of every post. */
export function blogJsonLd({
  name,
  description,
  path,
  crumbs,
  posts,
  allPosts,
}: {
  name: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  posts: BlogPost[];
  allPosts: { url: string; name: string }[];
}) {
  return webPageJsonLd({
    type: 'CollectionPage',
    name,
    description,
    path,
    crumbs,
    dateModified: posts[0]?.updated,
    mainEntityId: BLOG_ID,
    extra: [
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        url: absoluteUrl(path),
        name: `${SITE.shortName} blog: ${name}`,
        description,
        inLanguage: SITE.lang,
        publisher: { '@id': BUSINESS_ID },
        blogPost: posts.map((p) => ({ '@id': `${absoluteUrl(p.path)}#article` })),
      },
      {
        '@type': 'ItemList',
        '@id': absoluteUrl(`${path}#posts`),
        name: 'All moving guides',
        numberOfItems: allPosts.length,
        itemListElement: allPosts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: p.url, name: p.name })),
      },
    ],
  });
}

/** Blog post entities: WebPage, BreadcrumbList, the BlogPosting (by the business) and its FAQ. */
export function blogPostJsonLd(p: BlogPost, crumbs: Crumb[]) {
  const url = absoluteUrl(p.path);
  const articleId = `${url}#article`;
  const image = { '@type': 'ImageObject', url: absoluteUrl(p.image.src), width: p.image.width, height: p.image.height };
  return webPageJsonLd({
    name: `${p.title} | ${SITE.shortName}`,
    description: p.description,
    path: p.path,
    crumbs,
    dateModified: istTime(p.updated),
    mainEntityId: articleId,
    image: image.url,
    extra: [
      {
        '@type': 'BlogPosting',
        '@id': articleId,
        headline: p.h1,
        description: p.description,
        url,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        isPartOf: { '@id': BLOG_ID },
        image,
        datePublished: istTime(p.published),
        dateModified: istTime(p.updated),
        author: { ...publisher(), url: absoluteUrl(NAV.about) },
        publisher: { '@id': BUSINESS_ID },
        inLanguage: SITE.lang,
        articleSection: p.category,
        keywords: [p.primaryKeyword, ...p.keywords].join(', '),
        wordCount: p.wordCount,
        timeRequired: `PT${p.readMinutes}M`,
        about: { '@type': 'Thing', name: p.primaryKeyword },
        isAccessibleForFree: true,
        citation: p.sources.map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url })),
      },
      faqJsonLd(p.faqs, p.path),
    ],
  });
}
