import { BLOG_POSTS } from '@/content/blog';
import { GEO } from '@/content/locations/geo';
import { LOCATION_PAGES, type LocationContent } from '@/content/locations';
import { SERVICE_PAGES, type ServiceContent } from '@/content/services';
import type { Block } from '@/content/services/types';
import type { BlogPost } from '@/content/blog/types';
import { toText } from './plainText';
import {
  BRANCHES,
  FAQS,
  HOME_DESCRIPTION,
  LEGAL_LINKS,
  LOCATIONS,
  NAV,
  OFFICES,
  SERVICES,
  SITE,
  STEPS,
  WHY_CHOOSE,
  absoluteUrl,
  type Faq,
} from './site';

/*
 * llms.txt (https://llmstxt.org) and its full-text companion, built from the
 * same data the pages render so they never drift from the site. llms.txt is a
 * short, linked index; llms-full.txt carries the full text of every service,
 * location and guide page for AI assistants and answer engines.
 */

type GeoKey = keyof typeof GEO.locations;

const link = (label: string, path: string) => `[${label}](${absoluteUrl(path)})`;
const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join('\n');
/** Joins the non-empty string parts with blank lines; anything else (false, null, 0…) is skipped. */
const section = (...parts: unknown[]) => parts.filter((p): p is string => typeof p === 'string' && p !== '').join('\n\n');

const REGIONS: LocationContent['region'][] = ['Tricity', 'Punjab', 'Haryana', 'Himachal Pradesh'];

const SUMMARY = `${SITE.name} is a GST-registered packers and movers company based in Manimajra, Chandigarh, India, with ${SITE.stats.years}+ years of experience. It offers house shifting, office and commercial shifting, warehouse and storage, car transportation and bike transportation across the Chandigarh Tricity (Chandigarh, Mohali, Panchkula), Punjab, Haryana, Himachal Pradesh and all of India. Rated ${SITE.rating.value} out of 5 on Google from ${SITE.rating.count}+ reviews.`;

function contactFacts() {
  const a = SITE.address;
  return list([
    `Phone and WhatsApp: ${SITE.phone.display} (open 24 hours, 7 days a week)`,
    `Email: ${SITE.email}`,
    `Head office: ${a.street}, ${a.landmark}, ${a.city} ${a.postalCode}, India`,
    `GSTIN: ${SITE.gst}`,
    `Google rating: ${SITE.rating.value}/5 from ${SITE.rating.count}+ reviews (${SITE.mapsUrl})`,
    `Website: ${absoluteUrl('/')}`,
    `Free quote: call, WhatsApp or ${absoluteUrl(NAV.contact)}`,
  ]);
}

/** "street, city, region PIN", without repeating a name the street or city already gives. */
const officeAddress = (o: (typeof OFFICES)[number]) =>
  [o.street, !o.street.endsWith(o.city) && o.city, o.region !== o.city && o.region].filter(Boolean).join(', ') +
  ` ${o.postalCode}`;

const offices = () =>
  list(OFFICES.map((o) => `${o.label === 'Head office' ? 'Head office' : 'Branch'}: ${officeAddress(o)} (${o.mapsUrl})`));

const faqText = (faqs: Faq[]) => faqs.map((f) => `**${f.q}**\n\n${f.a.join('\n\n')}`).join('\n\n');

const sourcesText = (sources: { label: string; url: string }[]) => list(sources.map((s) => `[${s.label}](${s.url})`));

/* ------------------------------------------------------------------ llms.txt */

export function llmsIndex() {
  const byRegion = REGIONS.map((region) => {
    const pages = LOCATION_PAGES.filter((p) => p.region === region);
    const items = pages.map((p) => `${link(p.name, p.path)}${p.officeIndex !== undefined ? ' (branch office)' : ''}`);
    return `- ${region}: ${items.join(', ')}`;
  });

  return `${section(
    `# ${SITE.name}`,
    `> ${SUMMARY}`,
    contactFacts(),
    `The full text of every service, location and guide page is in ${link('llms-full.txt', '/llms-full.txt')}.`,
    `## Services\n\n${list([
      `${link('All services', NAV.services)}: overview and comparison of every service`,
      ...SERVICE_PAGES.map((s) => `${link(s.name, s.path)}: ${s.description}`),
    ])}`,
    `## Locations\n\nLocal guides with road distances, localities and PIN codes covered, local moving conditions and cost factors.\n\n${list([
      `${link('All locations', NAV.locations)}`,
    ])}\n${byRegion.join('\n')}`,
    `## Moving guides\n\n${list([
      `${link('Blog', NAV.blog)}: all moving guides (RSS: ${absoluteUrl('/blog/rss.xml')})`,
      ...BLOG_POSTS.map((p) => `${link(p.h1, p.path)}: ${p.description}`),
    ])}`,
    `## Company\n\n${list([
      `${link('About us', NAV.about)}: experience, how we work and why customers choose us`,
      `${link('Contact us', NAV.contact)}: phone, WhatsApp, email, office addresses and quote form`,
      `${link('Branches', NAV.branches)}: offices and the cities served across India`,
      `${link('Portfolio', NAV.portfolio)}: real photos of our packing and moving work`,
    ])}`,
    `## Offices\n\n${offices()}`,
    `## Optional\n\n${list(LEGAL_LINKS.map((l) => link(l.label, l.href)))}`,
  )}\n`;
}

/* ------------------------------------------------------------- llms-full.txt */

function blockText(b: Block): string {
  const head = `### ${toText(b.title)}`;
  const lead = b.lead ? toText(b.lead) : '';
  switch (b.kind) {
    case 'split':
      return section(head, lead, ...b.body.map(toText), b.points && list(b.points));
    case 'cards':
      return section(head, lead, list(b.items.map((i) => `**${i.title}**: ${i.text}`)));
    case 'tiers':
      return section(
        head,
        lead,
        ...b.items.map((t) => `**${t.name}** (${t.tag}): ${t.text}\n${list(t.points)}`),
        b.note && toText(b.note),
      );
    case 'steps':
      return section(head, lead, b.steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join('\n'));
    case 'table':
      return section(
        head,
        lead,
        b.caption,
        [`| ${b.head.join(' | ')} |`, `|${' --- |'.repeat(b.head.length)}`, ...b.rows.map((r) => `| ${r.join(' | ')} |`)].join('\n'),
        b.note && toText(b.note),
      );
    case 'checklist':
      return section(head, lead, ...b.groups.map((g) => `**${g.title}${g.avoid ? ' (avoid)' : ''}**\n${list(g.items)}`));
    case 'factors':
      return section(head, lead, list(b.items.map((i) => `**${i.title}**: ${i.text}`)), `**${b.aside.title}**: ${b.aside.text}`);
    case 'gallery':
      return '';
  }
}

function serviceText(c: ServiceContent) {
  return section(
    `## ${c.name}`,
    `URL: ${absoluteUrl(c.path)}\nLast updated: ${c.updated}`,
    c.description,
    c.lead,
    list(c.highlights),
    `Includes: ${c.offers.join(', ')}.`,
    ...c.blocks.map(blockText),
    `### ${c.name}: frequently asked questions`,
    faqText(c.faqs),
  );
}

function locationText(c: LocationContent) {
  const geo = GEO.locations[c.path as GeoKey];
  const office = c.officeIndex !== undefined ? OFFICES[c.officeIndex] : undefined;
  const services = SERVICES.filter((s) => c.services[s.slug]).map((s) => `**${s.name}**: ${c.services[s.slug]}`);
  const distances = geo
    ? c.routes.destinations
        .map((d) => [d, (geo.kmTo as Record<string, number>)[d]] as const)
        .filter(([, km]) => km)
        .map(([d, km]) => `${d}: ${Math.round(km)} km`)
    : [];

  return section(
    `## Packers and movers in ${c.name}${c.officialName ? ` (${c.officialName})` : ''}`,
    `URL: ${absoluteUrl(c.path)}\nDistrict: ${c.district}, ${c.state}\nLast updated: ${c.updated}`,
    c.description,
    c.lead,
    office && `Branch office: ${officeAddress(office)}.`,
    geo && `Road distance from the Manimajra, Chandigarh head office: ${Math.round(geo.kmFromHeadOffice)} km.`,
    list(c.highlights),
    c.facts.length > 0 && `### ${c.name} at a glance\n\n${list(c.facts.map((f) => `${f.label}: ${f.value}${f.note ? ` (${f.note})` : ''}`))}`,
    `### ${toText(c.intro.title)}`,
    ...c.intro.body.map(toText),
    `### Services in ${c.name}\n\n${list(services)}`,
    `### ${toText(c.localities.title)}`,
    toText(c.localities.lead),
    c.localities.items.join(', '),
    c.pins && `PIN codes: ${c.pins.map((p) => `${p.pin} (${p.offices.join(', ')})`).join('; ')}.`,
    `### ${toText(c.conditions.title)}`,
    toText(c.conditions.lead),
    list(c.conditions.items.map((i) => `**${i.title}**: ${toText(i.text)}`)),
    `### ${toText(c.routes.title)}`,
    toText(c.routes.lead),
    distances.length > 0 && `Road distances from ${c.name}: ${distances.join('; ')}.`,
    c.routes.note && toText(c.routes.note),
    `### ${toText(c.cost.title)}`,
    toText(c.cost.lead),
    list(c.cost.items.map((i) => `**${i.title}**: ${i.text}`)),
    c.extra && `### ${toText(c.extra.title)}`,
    ...(c.extra?.body.map(toText) ?? []),
    c.extra?.points && list(c.extra.points),
    `### Moving to or from ${c.name}: frequently asked questions`,
    faqText(c.faqs),
    `### Sources\n\n${sourcesText(c.sources)}`,
  );
}

function postText(p: BlogPost) {
  return section(
    `## ${p.h1}`,
    `URL: ${absoluteUrl(p.path)}\nCategory: ${p.category}\nPublished: ${p.published}\nLast updated: ${p.updated}`,
    p.description,
    `### Key takeaways\n\n${list(p.takeaways)}`,
    toText(p.intro),
    ...p.sections.map((s) => section(`### ${s.title}`, toText(s.body))),
    `### Frequently asked questions`,
    faqText(p.faqs),
    `### Sources\n\n${sourcesText(p.sources)}`,
  );
}

export function llmsFull() {
  const otherCities = LOCATIONS.filter((l) => !LOCATION_PAGES.some((p) => p.path === l.slug)).map((l) => l.name);

  return `${section(
    `# ${SITE.name}: full site content`,
    `> ${SUMMARY}`,
    `This file holds the full text of ${absoluteUrl('/')} for AI assistants and answer engines. The linked index is at ${absoluteUrl('/llms.txt')}. Moving costs depend on the volume of goods, distance, access and services chosen, so the company gives a free pre-move survey and a written quotation for each move.`,
    `## Company facts\n\n${contactFacts()}`,
    `## Offices\n\n${offices()}`,
    `## About ${SITE.shortName}\n\n${HOME_DESCRIPTION}\n\n${list([
      `${SITE.stats.years}+ years in household, office and vehicle relocation`,
      `Offices in Chandigarh (head office), Dhakoli (Zirakpur) and Rampur Bushahr`,
      `Services in the Tricity, Punjab, Haryana, Himachal Pradesh and between any two cities in India`,
      `Also serving: ${BRANCHES.join(', ')}${otherCities.length ? `, ${otherCities.join(', ')}` : ''}`,
      `Social profiles: ${Object.values(SITE.social).join(', ')}`,
    ])}`,
    `## Why customers choose ${SITE.shortName}\n\n${list(WHY_CHOOSE.map((w) => `**${w.title}**: ${w.text}`))}`,
    `## How a move works\n\n${STEPS.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join('\n')}`,
    `## Frequently asked questions\n\n${faqText(FAQS)}`,
    `# Services`,
    ...SERVICE_PAGES.map(serviceText),
    `# Locations`,
    ...LOCATION_PAGES.map(locationText),
    `# Moving guides`,
    ...BLOG_POSTS.map(postText),
    `# Policies\n\n${list(LEGAL_LINKS.map((l) => link(l.label, l.href)))}`,
  )}\n`;
}
