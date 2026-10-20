import { SITE } from './site';

export const DEFAULT_WA_TEXT = 'Hi Apple Logistics, I need a moving quote.';

export function whatsappUrl(text: string = DEFAULT_WA_TEXT) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
