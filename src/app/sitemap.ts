import type { MetadataRoute } from 'next';
import heroImg from '@/assets/images/packers-movers-hero.jpg';
import { BLOG_POSTS } from '@/content/blog';
import { LOCATION_PAGES } from '@/content/locations';
import { SERVICE_PAGES } from '@/content/services';
import { absoluteUrl, LEGAL_LINKS, LEGAL_UPDATED, LOCATIONS, NAV, SERVICES, SITE, WORK_PHOTOS } from '@/lib/site';

/** Every image a service page shows in its hero and content blocks. */
function serviceImages(page: (typeof SERVICE_PAGES)[number]) {
  const srcs = new Set<string>();
  if (page.hero) srcs.add(page.hero.image.src);
  for (const b of page.blocks) {
    if (b.kind === 'split') srcs.add(typeof b.photo.src === 'string' ? b.photo.src : b.photo.src.src);
    if (b.kind === 'gallery') for (const p of b.photos) srcs.add(typeof p.src === 'string' ? p.src : p.src.src);
  }
  return [...srcs].map(absoluteUrl);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = SITE.contentUpdated;

  return [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [absoluteUrl(heroImg.src), ...SERVICES.map((s) => absoluteUrl(s.image.src))],
    },
    {
      url: absoluteUrl(NAV.services),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...SERVICE_PAGES.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: page.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      images: serviceImages(page),
    })),
    {
      url: absoluteUrl(NAV.locations),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...LOCATIONS.map((l) => {
      const page = LOCATION_PAGES.find((p) => p.path === l.slug);
      return {
        url: absoluteUrl(l.slug),
        lastModified: page?.updated ?? lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        ...(page ? { images: [absoluteUrl(page.photo.image.src)] } : {}),
      };
    }),
    ...[NAV.about, NAV.contact].map((path) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: absoluteUrl('/chandigarh-to-shimla-packers-and-movers'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/chandigarh-to-manali-packers-and-movers'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/chandigarh-to-jammu-packers-and-movers'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/chandigarh-to-ropar-packers-and-movers'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/blog/chandigarh-to-ropar-packers-and-movers'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/packers-and-movers-chandigarh-to-amritsar'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/packers-and-movers-chandigarh-to-yamunanagar'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/packers-and-movers-chandigarh-to-kurukshetra'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/packers-and-movers-chandigarh-to-karnal'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/packers-and-movers-chandigarh-to-dehradun'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/students-and-pg-room-shifting-chandigarh-mohali'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl(NAV.branches),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: absoluteUrl(NAV.portfolio),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
      images: WORK_PHOTOS.map((p) => absoluteUrl(p.src)),
    },
    {
      url: absoluteUrl(NAV.blog),
      lastModified: BLOG_POSTS[0]?.updated ?? lastModified,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    ...BLOG_POSTS.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: p.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      images: [absoluteUrl(p.image.src)],
    })),
    ...LEGAL_LINKS.map((l) => ({
      url: absoluteUrl(l.href),
      lastModified: LEGAL_UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
