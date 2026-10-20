import { Icon, WhatsAppGlyph } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { QuoteForm } from '@/components/QuoteForm';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { MAP_EMBED_URL, NAV, OFFICES, SITE } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

const PATH = NAV.contact;
const TITLE = 'Contact Us – Packers & Movers Chandigarh';
const DESCRIPTION =
  'Contact Apple Logistics Packers and Movers, Chandigarh. Call or WhatsApp +91 88727 73000, email us or visit our Manimajra office. Free quotes, 24×7.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Contact Us', path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({ type: 'ContactPage', name: TITLE, description: DESCRIPTION, path: PATH, crumbs: CRUMBS })}
      />
      <PageHero
        crumbs={CRUMBS}
        title={
          <>
            Contact <span className="hl">Apple Logistics</span>
          </>
        }
        lead="Call, WhatsApp or send your move details below. We're available 24 hours a day, 7 days a week, and every quote is free."
      />

      <section className="section pt-24" aria-label="Contact details and quote form">
        <div className="wrap contact">
          <div className="contact-info">
            <div className="contact-cards">
              <a className="c-card" href={SITE.phone.href}>
                <i>
                  <Icon name="phone" />
                </i>
                <span>
                  <small>Call us</small>
                  <b>{SITE.phone.display}</b>
                </span>
              </a>
              <a className="c-card" href={whatsappUrl()} target="_blank" rel="noopener">
                <i className="wa">
                  <WhatsAppGlyph className="ico-fill" />
                </i>
                <span>
                  <small>WhatsApp</small>
                  <b>Chat with us</b>
                </span>
              </a>
              <a className="c-card" href={`mailto:${SITE.email}`}>
                <i>
                  <Icon name="mail" />
                </i>
                <span>
                  <small>Email</small>
                  <b className="break">{SITE.email}</b>
                </span>
              </a>
              <div className="c-card">
                <i>
                  <Icon name="clock" />
                </i>
                <span>
                  <small>Working hours</small>
                  <b>Open 24 × 7</b>
                </span>
              </div>
            </div>

            <h2 className="title-sm" id="offices-title">
              Our offices
            </h2>
            <ul className="offices" aria-labelledby="offices-title">
              {OFFICES.map((o) => (
                <li key={o.name} className="office-card">
                  <span className="office-tag">{o.label}</span>
                  <h3>{o.name.replace(/^.*– /, '')}</h3>
                  <address>
                    {o.street},
                    <br />
                    {o.city}, {o.region} {o.postalCode}
                  </address>
                  <a className="link-arrow" href={o.mapsUrl} target="_blank" rel="noopener">
                    Get directions <Icon name="arrow-ur" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="gst-note">
              <Icon name="doc" /> GST: {SITE.gst}
            </p>
          </div>

          <QuoteForm />
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="map-title">
        <div className="wrap">
          <h2 className="sr-only" id="map-title">
            Head office location map
          </h2>
          <div className="map-frame">
            <iframe
              src={MAP_EMBED_URL}
              title="Map showing Apple Logistics Packers and Movers head office in Manimajra, Chandigarh"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
