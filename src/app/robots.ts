import type { MetadataRoute } from 'next';
import { absoluteUrl, SITE } from '@/lib/site';

const AI_SEARCH_BOTS = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // AI search engines are explicitly welcome so the business can be cited in AI answers.
      { userAgent: AI_SEARCH_BOTS, allow: '/' },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE.url,
  };
}
