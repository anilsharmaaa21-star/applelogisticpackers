import { llmsIndex } from '@/lib/llms';

/** llms.txt index (https://llmstxt.org), prerendered at build time from the site's content. */
export function GET() {
  return new Response(llmsIndex(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
