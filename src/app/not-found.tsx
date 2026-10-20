import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { NAV, SITE } from '@/lib/site';
import { AppLink } from '@/components/AppLink';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section nf" aria-labelledby="nf-title">
      <div className="wrap">
        <p className="eyebrow">Error 404</p>
        <h1 className="title mt-14" id="nf-title">
          This page has <span className="hl">moved</span>
        </h1>
        <p className="lead mt-14">
          We couldn&apos;t find the page you were looking for. It may have been relocated, just like the things we
          move every day.
        </p>
        <div className="about-actions mt-28">
          <Link className="btn btn-y" href="/">
            Back to home
          </Link>
          <a className="btn btn-n" href={SITE.phone.href}>
            <Icon name="phone" />
            {SITE.phone.display}
          </a>
          <AppLink className="link-arrow" href={NAV.services}>
            Browse services <Icon name="arrow-r" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
