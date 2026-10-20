import { accurateQuote } from './how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh';
import type { BlogPost } from './types';

/** Posts rebuilt in this app, newest first. Add each new one here and to BUILT_BLOG_POSTS in site.ts. */
export const BLOG_POSTS: BlogPost[] = [accurateQuote];

export const BLOG_TITLE = 'Moving Guides and Tips';
export const BLOG_DESCRIPTION =
  'Moving guides from Apple Logistics, Chandigarh: shifting costs, written quotes, packing, vehicle transport and relocation checklists for the Tricity and India.';
export const BLOG_FEED = '/blog/rss.xml';

export { LEGACY_POSTS } from './legacy';

/** Link to a post. A raw "?" would start a query string, so it is percent-encoded. */
export const blogHref = (slug: string) => `/blog/${slug.replace(/\?/g, '%3F')}`;

export type { BlogPost, BlogSection } from './types';
