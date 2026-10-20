import { llmsFull } from '@/lib/llms';

/** Full text of every service, location and guide page, prerendered at build time. */
export function GET() {
  return new Response(llmsFull(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
