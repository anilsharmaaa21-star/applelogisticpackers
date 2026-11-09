import type { NextConfig } from 'next';

/**
 * While inner pages are still being rebuilt, set LEGACY_ORIGIN (e.g.
 * https://old.applelogisticspackers.in) to serve any route this app doesn't
 * have from the existing site, so no URL breaks during the migration.
 */
const legacyOrigin = process.env.LEGACY_ORIGIN?.replace(/\/$/, '');

/**
 * Service URLs from the previous site that no longer have their own page, each
 * sent permanently to the page that now covers that service, so links and
 * rankings carry over and nothing 404s.
 */
const RETIRED_SERVICE_URLS: [from: string, to: string][] = [
  ['/kharar', '/kharar-chandigarh'],
  ['/vehicle-transportation', '/car-transportation'],
  ['/car-transporation', '/car-transportation'],
  ['/household-shifting', '/house-shifting'],
  ['/packing-and-moving', '/house-shifting'],
  ['/domestic-relocation', '/house-shifting'],
  ['/all-india-moving', '/house-shifting'],
  ['/loading-unloading', '/house-shifting'],
  ['/office-goods-shifting', '/office-shifting'],
  ['/commercial-goods', '/office-shifting'],
  ['/machinery-shifting', '/office-shifting'],
  ['/blog/students-and-pg-room-shifting-chandigarh-mohali', '/students-and-pg-room-shifting-chandigarh-mohali'],
];

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,

  // Inlined at build time so server and client agree on whether unbuilt pages
  // (served by the fallback rewrite below) can be linked to.
  env: { LEGACY_SITE: legacyOrigin ? '1' : '' },

  images: {
    formats: ['image/avif', 'image/webp'],
  },

  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },

  async redirects() {
    return [
      // One canonical host: apex domain → www.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'applelogisticspackers.in' }],
        destination: 'https://www.applelogisticspackers.in/:path*',
        permanent: true,
      },
      ...RETIRED_SERVICE_URLS.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: legacyOrigin ? [{ source: '/:path*', destination: `${legacyOrigin}/:path*` }] : [],
    };
  },
};

export default nextConfig;
