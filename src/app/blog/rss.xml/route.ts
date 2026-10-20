import { BLOG_DESCRIPTION, BLOG_FEED, BLOG_POSTS, BLOG_TITLE } from '@/content/blog';
import { istTime } from '@/lib/seo';
import { NAV, SITE, absoluteUrl } from '@/lib/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (date: string) => new Date(istTime(date)).toUTCString();

/** RSS 2.0 feed of the posts rebuilt in this app, prerendered at build time. */
export function GET() {
  const items = BLOG_POSTS.map(
    (p) => `    <item>
      <title>${esc(p.h1)}</title>
      <link>${absoluteUrl(p.path)}</link>
      <guid isPermaLink="true">${absoluteUrl(p.path)}</guid>
      <description>${esc(p.excerpt)}</description>
      <category>${esc(p.category)}</category>
      <pubDate>${rfc822(p.published)}</pubDate>
    </item>`,
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${SITE.shortName}: ${BLOG_TITLE}`)}</title>
    <link>${absoluteUrl(NAV.blog)}</link>
    <description>${esc(BLOG_DESCRIPTION)}</description>
    <language>${SITE.lang}</language>
    <atom:link href="${absoluteUrl(BLOG_FEED)}" rel="self" type="application/rss+xml" />
    <lastBuildDate>${rfc822(BLOG_POSTS[0].updated)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
