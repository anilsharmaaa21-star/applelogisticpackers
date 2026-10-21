import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { AppBar } from '@/components/AppBar';
import { Footer, Marquee } from '@/components/Footer';
import { Header } from '@/components/Header';
import { IconSprite } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { siteJsonLd } from '@/lib/schema';
import { HOME_DESCRIPTION, HOME_TITLE, SITE } from '@/lib/site';
import './globals.css';

// Self-hosted variable fonts (latin subset). next/font preloads them and
// generates size-adjusted fallbacks, so text never shifts when they load.
const display = localFont({
  src: '../fonts/antonio-latin.woff2',
  weight: '100 700',
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: '../fonts/inter-latin.woff2',
  weight: '100 900',
  variable: '--font-body',
  display: 'swap',
});

// Poppins is not variable: one static file per weight used by headings.
const heading = localFont({
  src: [
    { path: '../fonts/poppins-latin-600.woff2', weight: '600' },
    { path: '../fonts/poppins-latin-700.woff2', weight: '700' },
  ],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: HOME_TITLE, template: `%s | ${SITE.shortName}` },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'Moving company',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: { type: 'website', locale: SITE.locale, siteName: SITE.name },
  twitter: { card: 'summary_large_image', site: SITE.twitterHandle },
  other: {
    'geo.region': 'IN-CH',
    'geo.placename': SITE.address.city,
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#162B3D',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={SITE.lang} className={`${display.variable} ${body.variable} ${heading.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <IconSprite />
        <JsonLd data={siteJsonLd()} />
        <Header />
        <main id="main">{children}</main>
        <Marquee />
        <Footer />
        <AppBar />
      </body>
    </html>
  );
}
