import Image from 'next/image';
import heroImg from '@/assets/images/intercity-relocation-himachal.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Stats } from '@/components/home/Hero';
import { Reviews } from '@/components/home/Proof';
import { Process, WhyChoose } from '@/components/home/Sections';
import { Icon, type IconName } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { AREA_SERVED, BRANCHES, NAV, OFFICES, SITE, WORK_PHOTOS } from '@/lib/site';

const PATH = NAV.about;
const TITLE = 'About Us – Packers and Movers Chandigarh';
const DESCRIPTION =
  'Apple Logistics is a Chandigarh packers and movers company with 35+ years of experience in safe, insured house shifting, office moves and vehicle transport.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const VALUES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'shield',
    title: 'Safety first',
    text: 'Proper planning, high-quality packing and systematic loading so every item reaches its new home in the condition it left.',
  },
  {
    icon: 'doc',
    title: 'Honest pricing',
    text: 'A free survey and a clear written quotation. No hidden charges, no surprises on moving day.',
  },
  {
    icon: 'clock',
    title: 'On-time delivery',
    text: 'Realistic timelines, planned routes and regular updates from pickup to delivery.',
  },
  {
    icon: 'team',
    title: 'Customer care',
    text: 'One point of contact who takes full responsibility for your move, from the first call to the last box.',
  },
];

export default function AboutPage() {
  const story = WORK_PHOTOS.slice(0, 4);
  return (
    <>
      <JsonLd
        data={webPageJsonLd({ type: 'AboutPage', name: TITLE, description: DESCRIPTION, path: PATH, crumbs: CRUMBS })}
      />
      <PageHero
        crumbs={CRUMBS}
        image={heroImg}
        imageAlt="Moving truck on a mountain highway during an intercity relocation"
        title={
          <>
            About Apple <span>Logistics</span>
          </>
        }
        lead="A Chandigarh relocation company built on safe handling, honest pricing and on-time delivery, moving homes and businesses across India for more than 35 years."
      >
        <AppLink className="btn btn-y" href="/contact-us#quote">
          Get a Free Quote
        </AppLink>
        <a className="btn btn-o" href={SITE.phone.href}>
          <Icon name="phone" />
          {SITE.phone.display}
        </a>
      </PageHero>

      <Stats />

      <section className="section" aria-labelledby="story-title">
        <div className="wrap about">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="title mt-14" id="story-title">
              Packers and movers in Chandigarh you can <span className="hl">trust</span>
            </h2>
            <p className="lead">
              Apple Logistics Packers and Movers is a reputable relocation firm that provides dependable, secure and
              cost-effective packing and moving services all over India. Through expert handling, top-grade materials
              and on-time delivery, we keep home and office goods safe in transit. Our main concerns are happy
              customers and honest pricing.
            </p>
            <p className="lead">
              With decades in the relocation industry, our team understands every step of a move. From your first call
              until the last item is placed in your new home or office, we take full responsibility: proper planning,
              high-quality packing, safe transportation and systematic unloading.
            </p>
            <p className="lead">
              Our crew is trained to pack, load, transport and unload household goods, office equipment, furniture,
              electronics, fragile items and heavy goods with equal care. That customer-first approach has earned
              Apple Logistics a {SITE.rating.value}-star rating from {SITE.rating.count}+ customers on Google.
            </p>
          </div>
          <div className="photo-grid" aria-label="Photos from our recent moves">
            {story.map((p) => (
              <figure key={p.src}>
                <Image src={p.src} alt={p.alt} width={500} height={500} sizes="(min-width: 900px) 24vw, 46vw" />
                <figcaption>{p.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="values-title">
        <div className="wrap">
          <h2 className="title title-c" id="values-title">
            What we <span className="hl">stand for</span>
          </h2>
          <div className="why-grid values">
            {VALUES.map((v) => (
              <article key={v.title} className="why rv">
                <i>
                  <Icon name={v.icon} />
                </i>
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
      <Process />

      <section className="section" aria-labelledby="facts-title">
        <div className="wrap facts">
          <div>
            <p className="eyebrow">Company facts</p>
            <h2 className="title mt-14" id="facts-title">
              Apple Logistics <span className="hl">at a glance</span>
            </h2>
            <p className="lead mt-14">
              A registered, locally owned business with offices in Chandigarh, Dhakoli and Rampur Bushahr, serving the
              Tricity and cities across India.
            </p>
          </div>
          <dl className="facts-list">
            <div>
              <dt>Registered name</dt>
              <dd>{SITE.name}</dd>
            </div>
            <div>
              <dt>GST number</dt>
              <dd>{SITE.gst}</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{SITE.stats.years}+ years in relocation</dd>
            </div>
            <div>
              <dt>Offices</dt>
              <dd>{OFFICES.map((o) => o.city).join(', ')}</dd>
            </div>
            <div>
              <dt>Service area</dt>
              <dd>
                {AREA_SERVED.join(', ')} and {BRANCHES.length}+ more cities across India
              </dd>
            </div>
            <div>
              <dt>Working hours</dt>
              <dd>Open 24 hours, 7 days a week</dd>
            </div>
            <div>
              <dt>Customer rating</dt>
              <dd>
                {SITE.rating.value} / 5 from {SITE.rating.count}+ Google reviews
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Reviews />
      <CtaBand />
    </>
  );
}
