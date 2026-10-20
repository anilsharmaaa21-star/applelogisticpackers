import { SITE } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { AppLink } from './AppLink';
import { Icon } from './Icon';

/** Closing call to action used at the end of inner pages. */
export function CtaBand({
  title = 'Planning a move? Get a free quote today',
  text = 'Tell us what you are moving and where. We will plan it, price it in writing and move it safely.',
  quoteHref = '/contact-us#quote',
}: {
  title?: string;
  text?: string;
  /** Where "Get Free Quote" points; pages with their own quote form pass "#quote". */
  quoteHref?: string;
}) {
  return (
    <section className="section pt-0" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta-band">
          <svg className="loop" viewBox="0 0 260 260" fill="none" aria-hidden="true">
            <path
              d="M10 250C60 170 40 90 110 60c70-30 130 30 90 90-40 60-120 10-90-60C130 40 190 10 250 10"
              stroke="#E0A400"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <h2 className="title" id="cta-title">
              {title}
            </h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <AppLink className="btn btn-n" href={quoteHref}>
              Get Free Quote
            </AppLink>
            <a className="btn btn-line" href={SITE.phone.href}>
              <Icon name="phone" />
              {SITE.phone.display}
            </a>
            <a className="btn btn-line" href={whatsappUrl()} target="_blank" rel="noopener">
              <Icon name="chat" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
