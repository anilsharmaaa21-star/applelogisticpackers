/*
 * Blog posts from the previous site that have not been rebuilt here yet.
 * Plain data with no React imports, so src/proxy.ts can read it too.
 * Remove a post from this list when its page is rebuilt (see BLOG_POSTS).
 */

/** Unbuilt posts. All 49 legacy blog posts have now been rebuilt in this app. */
export const LEGACY_POSTS: { slug: string; title: string }[] = [];

/** The rebuilt guide on getting an accurate quote, which covers costs, charges and choosing a mover. */
const QUOTE_GUIDE = '/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh';

/**
 * Closest live page for an unbuilt post, matched on the words in its slug (first match wins).
 * Used for a temporary redirect while the post is not served, so visitors and crawlers land on
 * related content instead of a 404.
 */
const FALLBACKS: [pattern: RegExp, path: string][] = [
  [/localities/, '/location'],
  [/mohali/, '/mohali'],
  [/panchkula/, '/panchkula'],
  [/dhakoli/, '/dhakoli-zirakpur'],
  [/zirakpur/, '/zirakpur'],
  [/pinjore/, '/pinjore'],
  [/ambala/, '/ambala'],
  [/shimla/, '/shimla'],
  [/car|vehicle/, '/car-transportation'],
  [/bike/, '/bike-transportation'],
  [/office/, '/office-shifting'],
  [/cost|charges|price|quote|expenses|estimate|choose|mistakes|errors|genuine/, QUOTE_GUIDE],
];

export const legacyFallback = (slug: string) => FALLBACKS.find(([re]) => re.test(slug))?.[1] ?? '/house-shifting';
