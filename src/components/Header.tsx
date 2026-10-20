import Link from 'next/link';
import { NAV, SERVICES, SITE } from '@/lib/site';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { AppLink } from './AppLink';

const PRIMARY = [
  { href: NAV.about, label: 'About Us' },
  { href: NAV.locations, label: 'Service Area' },
  { href: NAV.branches, label: 'Branches' },
  { href: NAV.blog, label: 'Blog' },
  { href: NAV.contact, label: 'Contact' },
];

export function Header() {
  return (
    <header className="hdr" id="top">
      <div className="hdr-in">
        <Logo />

        <nav className="nav" aria-label="Primary">
          <ul>
            <li>
              <AppLink href={PRIMARY[0].href}>{PRIMARY[0].label}</AppLink>
            </li>
            <li className="dd">
              <AppLink href={NAV.services}>
                Moving Services <Icon name="chev" style={{ width: 16, height: 16 }} />
              </AppLink>
              <div className="dd-menu">
                {SERVICES.map((s) => (
                  <AppLink key={s.slug} href={s.slug}>
                    {s.navLabel}
                  </AppLink>
                ))}
              </div>
            </li>
            {PRIMARY.slice(1).map((l) => (
              <li key={l.href}>
                <AppLink href={l.href}>{l.label}</AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hdr-cta">
          <a className="hdr-phone" href={SITE.phone.href} aria-label={`Call ${SITE.phone.display}`}>
            <span>
              <Icon name="phone" />
            </span>
            {SITE.phone.display}
          </a>
          <Link className="btn btn-y btn-quote" href="/#quote">
            Get Free Quote
          </Link>
          <a className="icon-btn call-btn" href={SITE.phone.href} aria-label="Call now">
            <Icon name="phone" />
          </a>
          <MobileMenu>
            <nav aria-label="Mobile">
              {[...PRIMARY, { href: NAV.services, label: 'All Services' }, { href: NAV.portfolio, label: 'Portfolio' }].map(
                (l) => (
                  <AppLink key={l.href} href={l.href}>
                    {l.label} <Icon name="arrow-r" />
                  </AppLink>
                ),
              )}
              <p className="drawer-h">Services</p>
              <div className="grid2">
                {SERVICES.map((s) => (
                  <AppLink key={s.slug} href={s.slug}>
                    {s.navLabel}
                  </AppLink>
                ))}
              </div>
              <Link className="btn btn-y" href="/#quote">
                Get Free Quote
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
