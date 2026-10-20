import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon, WhatsAppGlyph } from '@/components/Icon';
import { SITE } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

// Landing page after a no-JavaScript form submission. Also a clean URL for
// conversion tracking (e.g. a Google Ads or GA4 "lead" goal).
export const metadata: Metadata = {
  title: 'Thank you',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="section nf" aria-labelledby="ty-title">
      <div className="wrap">
        <p className="eyebrow">Request received</p>
        <h1 className="title mt-14" id="ty-title">
          Thank you! <span className="hl">We&apos;ll call you soon</span>
        </h1>
        <p className="lead mt-14">
          Your moving request has reached the Apple Logistics team. We&apos;ll contact you shortly to plan your move and
          share a free, no-obligation estimate.
        </p>
        <div className="about-actions mt-28">
          <a className="btn btn-y" href={SITE.phone.href}>
            <Icon name="phone" />
            {SITE.phone.display}
          </a>
          <a className="btn btn-wa" href={whatsappUrl()} target="_blank" rel="noopener">
            <WhatsAppGlyph className="ico-fill" />
            WhatsApp us
          </a>
          <Link className="link-arrow" href="/">
            Back to home <Icon name="arrow-r" />
          </Link>
        </div>
      </div>
    </section>
  );
}
