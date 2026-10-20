import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

/*
 * Every crawler may read the whole site. The only exclusion is the post-form
 * thank-you page, which has no content of its own (it is also noindex).
 * Nothing under /_next is blocked: crawlers need the CSS, JS and images to
 * render pages the way visitors see them.
 */
const DISALLOW = ['/thank-you'];

/*
 * Search engines and AI assistants named explicitly, so the business can be
 * found in search results and cited in AI answers (ChatGPT, Claude, Perplexity,
 * Gemini, Copilot, Apple Intelligence, Meta AI and others). A crawler obeys only
 * its most specific group, so each group repeats the same rules.
 */
const NAMED_BOTS = [
  // Search engines
  'Googlebot',
  'Googlebot-Image',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'YandexBot',
  // OpenAI: search index, user-requested fetches, model training
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  // Anthropic
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Google Gemini and Vertex AI grounding, Apple Intelligence
  'Google-Extended',
  'Applebot-Extended',
  // Other AI assistants and answer engines
  'DuckAssistBot',
  'Amazonbot',
  'meta-externalagent',
  'MistralAI-User',
  'cohere-ai',
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: '/', disallow: DISALLOW };
  return {
    rules: [
      { userAgent: '*', ...rule },
      { userAgent: NAMED_BOTS, ...rule },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
