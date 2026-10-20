import Link from 'next/link';
import { NAV, SITE } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { Icon, WhatsAppGlyph } from './Icon';

/** App-style bottom action bar on phones, floating WhatsApp button on desktop. */
export function AppBar() {
  const wa = whatsappUrl();
  return (
    <>
      <nav className="appbar" aria-label="Quick actions">
        <Link href="/#top">
          <Icon name="home" />
          Home
        </Link>
        <Link href={NAV.services}>
          <Icon name="grid" />
          Services
        </Link>
        <Link className="main" href="/#quote">
          <i>
            <Icon name="quote" />
          </i>
          Quote
        </Link>
        <a className="wa" href={wa} target="_blank" rel="noopener">
          <Icon name="chat" />
          WhatsApp
        </a>
        <a href={SITE.phone.href}>
          <Icon name="phone" />
          Call
        </a>
      </nav>
      <a className="fab" href={wa} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <WhatsAppGlyph />
      </a>
    </>
  );
}
