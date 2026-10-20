import type { Metadata } from 'next';
import { Hero, Stats } from '@/components/home/Hero';
import { Areas, Faq, Gallery, Reviews } from '@/components/home/Proof';
import { About, FullService, Process, Services, TrustStrip, WhyChoose } from '@/components/home/Sections';
import { JsonLd } from '@/components/JsonLd';
import { homeJsonLd } from '@/lib/schema';
import { HOME_DESCRIPTION, HOME_TITLE, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
    languages: { 'en-IN': '/', 'x-default': '/' },
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.name,
    url: '/',
    title: HOME_TITLE,
    description:
      'Insured house shifting, office relocation and car & bike transport across Chandigarh, Mohali, Panchkula and all of India. Get a free quote today.',
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE.twitterHandle,
    title: HOME_TITLE,
    description: `Insured house shifting, office relocation and vehicle transport across Tricity and India. Free quote: ${SITE.phone.display}.`,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Stats />
      <TrustStrip />
      <FullService />
      <About />
      <Services />
      <WhyChoose />
      <Process />
      <Reviews />
      <Gallery />
      <Areas />
      <Faq />
    </>
  );
}
