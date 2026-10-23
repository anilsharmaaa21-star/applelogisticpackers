import { NextResponse, type NextRequest } from 'next/server';

/**
 * 301 Permanent Redirects for legacy URLs with non-standard characters (?, |, :, &, ,)
 * to ensure all rankings and backlinks transfer permanently to their clean canonical routes.
 */
const LEGACY_URL_REDIRECTS: Record<string, string> = {
  '1bhk-shifting-cost-in-chandigarh:-complete-price-guide':
    '/blog/1bhk-shifting-cost-in-chandigarh-complete-price-guide',
  'packers-and-movers-price-in-pinjore-|-compare-rates-from-verified-movers':
    '/blog/packers-and-movers-price-in-pinjore-compare-rates-from-verified-movers',
  'packers-and-movers-in-ambala,-safe-relocation-to-the-hills':
    '/blog/packers-and-movers-in-ambala-safe-relocation-to-the-hills',
  'packers-and-movers-in-zirakpur-complete-cost-&-process-guide':
    '/blog/packers-and-movers-in-zirakpur-complete-cost-and-process-guide',
  'bubble-wrap,-foam-sheets,-or-corrugated-boxes-–-which-packing-material-is-best?':
    '/blog/bubble-wrap-foam-sheets-or-corrugated-boxes-which-packing-material-is-best',
  'bubble-wrap,-foam-sheets,-or-corrugated-boxes-–-which-packing-material-is-best':
    '/blog/bubble-wrap-foam-sheets-or-corrugated-boxes-which-packing-material-is-best',
  'the-ultimate-guide:-how-to-pack-household-items-for-long-distance-moving-from-chandigarh':
    '/blog/the-ultimate-guide-how-to-pack-household-items-for-long-distance-moving-from-chandigarh',
  'moving-checklist:-10-things-to-do-before-the-packers-arrive':
    '/blog/moving-checklist-10-things-to-do-before-the-packers-arrive',
};

export function proxy(request: NextRequest) {
  let slug = request.nextUrl.pathname.slice('/blog/'.length);
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // Malformed escape: proceed with raw slug
  }

  if (!slug) return NextResponse.next();

  if (LEGACY_URL_REDIRECTS[slug]) {
    return NextResponse.redirect(new URL(LEGACY_URL_REDIRECTS[slug], request.url), 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/blog/:slug*',
};
