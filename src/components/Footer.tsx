import Link from 'next/link';
import { cacheLife } from 'next/cache';
import type { ReactNode } from 'react';
import { LEGAL_LINKS, NAV, SERVICES, SITE } from '@/lib/site';
import { CallbackForm } from './CallbackForm';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { AppLink } from './AppLink';

const COMPANY_LINKS = [
  { href: NAV.about, label: 'About Us' },
  { href: NAV.services, label: 'Services' },
  { href: NAV.branches, label: 'Branches' },
  { href: NAV.locations, label: 'Locations' },
  { href: NAV.portfolio, label: 'Portfolio' },
  { href: NAV.blog, label: 'Blog' },
  { href: NAV.contact, label: 'Contact Us' },
];

const SOCIAL: { href: string; label: string; icon: ReactNode }[] = [
  {
    href: SITE.social.x,
    label: 'X',
    icon: <path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
  },
  {
    href: SITE.social.facebook,
    label: 'Facebook',
    icon: <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v8h4v-8h3l1-4h-4V9c0-.6.4-1 1-1z" />,
  },
  {
    href: SITE.social.instagram,
    label: 'Instagram',
    icon: (
      <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4c2.2 0 2.4 0 3.3.1 2.2.1 3.2 1.1 3.3 3.3.1.9.1 1.1.1 3.3v2.6c0 2.2 0 2.4-.1 3.3-.1 2.2-1.1 3.2-3.3 3.3-.9.1-1.1.1-3.3.1H11c-2.2 0-2.4 0-3.3-.1-2.2-.1-3.2-1.1-3.3-3.3-.1-.9-.1-1.1-.1-3.3v-2.6c0-2.2 0-2.4.1-3.3.1-2.2 1.1-3.2 3.3-3.3C8.6 4 8.8 4 11 4zm0-1.7H11c-2.3 0-2.6 0-3.4.1-3 .1-4.6 1.8-4.8 4.8-.1.8-.1 1.1-.1 3.4v2.8c0 2.3 0 2.6.1 3.4.1 3 1.8 4.6 4.8 4.8.8.1 1.1.1 3.4.1h2c2.3 0 2.6 0 3.4-.1 3-.1 4.6-1.8 4.8-4.8.1-.8.1-1.1.1-3.4v-2.8c0-2.3 0-2.6-.1-3.4-.1-3-1.8-4.6-4.8-4.8-.8-.1-1.1-.1-3.4-.1z" />
    ),
  },
  {
    href: SITE.social.linkedin,
    label: 'LinkedIn',
    icon: (
      <path d="M6.9 21H3.2V8.9h3.7zM5 7.3a2.1 2.1 0 1 1 0-4.3 2.1 2.1 0 0 1 0 4.3zM21 21h-3.7v-5.9c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1v6H9.4V8.9h3.5v1.7h.1c.5-.9 1.7-2 3.5-2 3.8 0 4.5 2.5 4.5 5.7z" />
    ),
  },
  {
    href: SITE.social.pinterest,
    label: 'Pinterest',
    icon: (
      <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.5 2.1-.8 3.3-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.5 2.1-4.5 4.4 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1 0 12 2z" />
    ),
  },
];

/** Cached so the year is computed once per cache lifetime instead of blocking prerendering. */
async function CopyrightYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

export function Marquee() {
  const phrase = (
    <span>
      Get a free quote <Icon name="arrow-r" /> Book your move <Icon name="arrow-r" /> Get a free quote{' '}
      <Icon name="arrow-r" /> Book your move <Icon name="arrow-r" />
    </span>
  );
  return (
    <Link className="marquee" href="/#quote">
      <span className="sr-only">Get a free moving quote</span>
      <span className="mq-track" aria-hidden="true">
        {phrase}
        {phrase}
      </span>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <h2>
            Need a quick callback?
            <br />
            Leave your number.
          </h2>
          <CallbackForm />
        </div>

        <div className="ftr-cols">
          <div className="ftr-brand">
            <Logo variant="footer" />
            <p>
              Apple Logistics Packers and Movers is one of the fastest-growing relocation companies in India, delivering
              effective and dependable moving services from Chandigarh to every corner of the country.
            </p>
            <div className="social">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={`Apple Logistics on ${s.label}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Company</h3>
            <ul className="ftr-links">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <AppLink href={l.href}>{l.label}</AppLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Our Services</h3>
            <ul className="ftr-links">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <AppLink href={s.slug}>{s.navLabel}</AppLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contact Us</h3>
            <ul className="ftr-links ftr-contact">
              <li>
                <Icon name="pin" />
                <span>
                  {SITE.address.street}, {SITE.address.city} {SITE.address.postalCode}
                </span>
              </li>
              <li>
                <Icon name="phone" />
                <a href={SITE.phone.href}>{SITE.phone.display}</a>
              </li>
              <li>
                <Icon name="mail" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <Icon name="doc" />
                <span>GST: {SITE.gst}</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="wordmark" aria-hidden="true">
          Apple
          <svg className="ico" viewBox="0 0 24 24">
            <path d="M3 12h17M13 4l8 8-8 8" />
          </svg>
          Logistics
        </p>

        <div className="ftr-bottom">
          <p>
            © <CopyrightYear /> {SITE.name}, Chandigarh. All rights reserved.
          </p>
          <nav className="legal-links" aria-label="Legal">
            {LEGAL_LINKS.map((l) => (
              <AppLink key={l.href} href={l.href}>
                {l.label}
              </AppLink>
            ))}
          </nav>
          <p>Designed by Marketing Pulse IT Solutions</p>
        </div>
      </div>
    </footer>
  );
}
