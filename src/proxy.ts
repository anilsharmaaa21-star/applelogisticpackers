import { NextResponse, type NextRequest } from 'next/server';
import { LEGACY_POSTS, legacyFallback } from '@/content/blog/legacy';

const UNBUILT = new Set(LEGACY_POSTS.map((p) => p.slug));

/**
 * Blog posts that have not been rebuilt yet. While LEGACY_ORIGIN is set the
 * fallback rewrite in next.config.ts serves them from the previous site.
 * Without it they would 404, so each one is temporarily redirected (307, since
 * the post will come back at the same URL) to the closest live page.
 */
export function proxy(request: NextRequest) {
  if (process.env.LEGACY_ORIGIN) return NextResponse.next();
  let slug = request.nextUrl.pathname.slice('/blog/'.length);
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // Malformed escapes: match the raw slug.
  }
  // One old slug ends in "?"; linked unencoded, that "?" starts an empty query string instead.
  if (!UNBUILT.has(slug) && UNBUILT.has(`${slug}?`)) slug += '?';
  if (!UNBUILT.has(slug)) return NextResponse.next();
  return NextResponse.redirect(new URL(legacyFallback(slug), request.url), 307);
}

export const config = {
  matcher: '/blog/:slug',
};
