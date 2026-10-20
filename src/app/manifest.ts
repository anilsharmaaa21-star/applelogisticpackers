import type { MetadataRoute } from 'next';
import { BRAND, SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: 'Apple Movers',
    description: 'Packers and movers in Chandigarh for house shifting, office relocation and vehicle transport.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#162B3D',
    lang: SITE.lang,
    icons: [
      { src: BRAND.icon192, sizes: '192x192', type: 'image/png' },
      { src: BRAND.icon512, sizes: '512x512', type: 'image/png' },
      { src: BRAND.iconMaskable, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
