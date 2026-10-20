import Image from 'next/image';
import type { ReactNode } from 'react';
import moversTeamImg from '@/assets/images/gallery-movers-team.jpg';
import carCarrierImg from '@/assets/images/gallery-car-carrier.jpg';
import securePackingImg from '@/assets/images/gallery-secure-packing.jpg';
import movingBoxesImg from '@/assets/images/gallery-moving-boxes.jpg';
import newHomeImg from '@/assets/images/gallery-new-home.jpg';
import { BRANCHES, FAQS, LOCATIONS, NAV, REVIEWS, SITE, type Faq as FaqItem } from '@/lib/site';
import { GoogleG, Icon, Star } from '../Icon';
import { SliderControls } from '../SliderControls';
import { AppLink } from '../AppLink';

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

/** Review slider. `first` lists reviewer names to show first (e.g. reviews about the service on that page). */
export function Reviews({ first = [] }: { first?: readonly string[] }) {
  const reviews = [...REVIEWS].sort((a, b) => Number(first.includes(b.name)) - Number(first.includes(a.name)));
  return (
    <section className="section" aria-labelledby="rev-title">
      <div className="reviews">
        <div className="wrap">
          <div className="rev-head">
            <h2 className="title" id="rev-title">
              What our <span className="hl-dark">customers</span> say
            </h2>
            <SliderControls targetId="rev-track" label="reviews" />
          </div>
          <div className="rev-tabs">
            <span className="on">
              <GoogleG size={18} />
              {SITE.rating.value} Google rating
              <span className="stars" role="img" aria-label="5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} />
                ))}
              </span>
            </span>
            <span>{SITE.rating.count}+ reviews</span>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener">
              Read all on Google
            </a>
          </div>
          <div className="rev-track" id="rev-track" tabIndex={0} aria-label="Customer reviews, scroll horizontally">
            {reviews.map((r, i) => (
              <article key={r.name} className="rev">
                <div className="rev-top">
                  <span className={`rev-av av${(i % 4) + 1}`}>
                    {initials(r.name)}
                    <em>
                      5<Star />
                    </em>
                  </span>
                </div>
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <footer>
                  <cite>{r.name}</cite>
                  <span>{r.city}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const GALLERY = [
  { src: moversTeamImg, shape: 'g-tall', caption: 'Apartment moves', alt: 'Customers carrying boxes and luggage into a new apartment' },
  { src: carCarrierImg, shape: 'g-wide', caption: 'Car transport', alt: 'Car transporter carrying vehicles on the highway' },
  { src: securePackingImg, shape: 'g-tall', caption: 'Secure packing', alt: 'Securely taped cartons stacked on a trolley beside a moving truck', seal: true },
  { src: movingBoxesImg, shape: 'g-wide', caption: 'Bulk cargo', alt: 'Pile of sealed moving cartons ready for transport' },
  { src: newHomeImg, shape: 'g-tall', caption: 'Happy new homes', alt: 'Happy couple settling into their new home with moving boxes' },
] as const;

export function Gallery() {
  return (
    <section className="gallery-sec" aria-labelledby="gal-title">
      <svg className="swoosh2" viewBox="0 0 900 400" fill="none" aria-hidden="true">
        <path
          d="M-20 360C200 300 360 330 430 220 500 110 420 20 350 70 280 120 380 240 540 210 700 180 760 60 920 20"
          stroke="#E3EEF6"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </svg>
      <div className="wrap">
        <h2 className="title title-c" id="gal-title">
          Moving homes &amp; offices across <span className="hl">North India</span>
        </h2>
      </div>
      <div className="gallery" aria-label="Photos of our moving work">
        {GALLERY.map((g) => (
          <figure key={g.caption} className={g.shape}>
            <Image src={g.src} alt={g.alt} sizes={g.shape === 'g-tall' ? '300px' : '400px'} />
            <figcaption>{g.caption}</figcaption>
            {'seal' in g && (
              <span className="g-seal" aria-hidden="true">
                {SITE.stats.years}+
                <br />
                Years
              </span>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section className="section pt-24" aria-labelledby="area-title">
      <div className="wrap areas">
        <div>
          <p className="eyebrow">Service area</p>
          <h2 className="title mt-14" id="area-title">
            Packers and movers <span className="hl">near you</span>
          </h2>
          <p className="lead mt-14">
            Based in Manimajra, Chandigarh, we cover the entire Tricity, Punjab, Haryana and Himachal Pradesh, with
            branches for all-India relocation.
          </p>
          <nav className="area-chips" aria-label="Locations we serve">
            {LOCATIONS.map((l) => (
              <AppLink key={l.slug} href={l.slug}>
                {l.name}
              </AppLink>
            ))}
          </nav>
          <p className="branches">
            <strong>Branches:</strong> {BRANCHES.join(', ')}.{' '}
            <AppLink className="link-arrow" href={NAV.branches}>
              All branches
            </AppLink>
          </p>
        </div>
        <aside className="office rv" aria-labelledby="office-title">
          <h3 id="office-title">Visit our Chandigarh office</h3>
          <address>
            {SITE.address.street},
            <br />
            {SITE.address.city} {SITE.address.postalCode}
            <br />({SITE.address.landmark})
          </address>
          <ul>
            <li>
              <a href={SITE.phone.href}>
                <Icon name="phone" />
                {SITE.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>
                <Icon name="mail" />
                {SITE.email}
              </a>
            </li>
            <li>
              <span>
                <Icon name="clock" />
                Open 24 hours, 7 days a week
              </span>
            </li>
            <li>
              <span>
                <Icon name="doc" />
                GST: {SITE.gst}
              </span>
            </li>
          </ul>
          <a className="btn btn-y" href={SITE.mapsUrl} target="_blank" rel="noopener">
            <Icon name="pin" />
            Get directions
          </a>
        </aside>
      </div>
    </section>
  );
}

export function Faq({
  items = FAQS,
  title = (
    <>
      Frequently asked
      <br />
      Chandigarh moving <span className="hl">questions</span>
    </>
  ),
}: {
  items?: FaqItem[];
  title?: ReactNode;
}) {
  return (
    <section className="section pt-24" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <h2 className="title" id="faq-title">
          {title}
        </h2>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <span className="n">{String(i + 1).padStart(2, '0')}.</span>
                <span className="q">{f.q}</span>
                <span className="tog">
                  <Icon name="plus" />
                </span>
              </summary>
              <div className="a">
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
