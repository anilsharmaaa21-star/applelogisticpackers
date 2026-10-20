import Image from 'next/image';
import heroImg from '@/assets/images/happy-family-house-shifting.jpg';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Faq } from '@/components/home/Proof';
import { Process } from '@/components/home/Sections';
import { Icon, type IconName } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, SERVICES, SITE, absoluteUrl, type Faq as FaqItem } from '@/lib/site';

const PATH = NAV.services;
const TITLE = 'Packing & Moving Services in Chandigarh';
const DESCRIPTION =
  'Apple Logistics services: house shifting, office shifting, warehouse & storage, car transport and bike transport across the Tricity and India. Free quotes 24×7.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ownImage: true });

/** Hub copy for each service, keyed by slug (in SERVICES order). */
const DETAILS: Record<string, { text: string; points: string[] }> = {
  '/house-shifting': {
    text: 'Packing, loading, transport, unloading and unpacking for 1 RK flats to 3 BHK homes and independent houses, within the Tricity or to any city in India.',
    points: ['1, 2 and 3 BHK homes and kothis', 'Local, intercity and all-India moves', 'Room-wise labelled packing'],
  },
  '/office-shifting': {
    text: 'Planned relocation for offices, shops and showrooms: workstations, IT equipment, files, stock and light machinery, moved after hours or over the weekend.',
    points: ['IT equipment and confidential files', 'Shops, showrooms and commercial goods', 'Night and weekend moves'],
  },
  '/warehouse-storage': {
    text: 'Short and long-term storage for household goods and business stock, with packing, an itemised inventory, transport to storage and delivery when you are ready.',
    points: ['Between homes, renovations and transfers', 'Business stock and records', 'Pickup and delivery by our crew'],
  },
  '/car-transportation': {
    text: 'Door-to-door car transport on open or closed carriers from Chandigarh to cities across India, with a photo inspection report at pickup.',
    points: ['Open and closed car carriers', 'Inspection report with photos', 'Transit insurance available'],
  },
  '/bike-transportation': {
    text: 'Bikes and scooters packed in foam, corrugated sheets and stretch film and delivered to your door, on their own or with your household goods.',
    points: ['Scooters to superbikes', 'Layered protective packing', 'Door-to-door delivery'],
  },
};

const INCLUDED: { icon: IconName; title: string; text: string }[] = [
  { icon: 'doc', title: 'Free survey & written quote', text: 'Every job is priced in writing before it starts, with no hidden charges added later.' },
  { icon: 'box', title: 'Professional packing materials', text: 'Bubble wrap, foam sheets, stretch film, packing paper and strong corrugated cartons.' },
  { icon: 'shield', title: 'Insurance options', text: 'Transit and comprehensive insurance for your goods, explained before you book.' },
  { icon: 'clock', title: 'Support 24×7', text: 'Call or WhatsApp at any hour; moves can be planned on weekends and holidays.' },
  { icon: 'team', title: 'Trained crew', text: `A team with more than ${SITE.stats.years} years of experience in safe relocation.` },
  { icon: 'quote', title: 'GST invoice', text: `A registered business (GSTIN ${SITE.gst}) that issues a tax invoice for every job.` },
];

const FAQS: FaqItem[] = [
  {
    q: 'Which moving service do I need?',
    a: [
      'If you are moving a home, start with house shifting, which covers packing, loading, transport and unpacking. Businesses need office shifting, which also covers shops and commercial goods. Add warehouse storage if your dates do not line up, and car or bike transport for your vehicles. Not sure? Call us and we will suggest the right mix.',
    ],
  },
  {
    q: 'Can I combine services in one booking?',
    a: [
      'Yes. You can combine any of our services, for example house shifting with bike transport, or office shifting with a few weeks of storage, under one quote and one coordinator.',
    ],
  },
  {
    q: 'Can I book only packing, or only loading and unloading?',
    a: [
      'Yes. Packing and unpacking, and loading and unloading, can be booked on their own if you have arranged your own transport. Tell us what you need when you ask for a quote.',
    ],
  },
  {
    q: 'Do you work outside Chandigarh?',
    a: [
      'Yes. We serve Chandigarh, Mohali, Panchkula, Zirakpur and the surrounding towns, move goods across Punjab, Haryana and Himachal Pradesh, and handle intercity and all-India relocation through our branches.',
    ],
  },
  {
    q: 'How do I get a quote?',
    a: [
      `Fill in the quote form, call ${SITE.phone.display} or send your details on WhatsApp. For larger moves we arrange a free pre-move survey, then send a written quotation with no hidden charges.`,
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: 'CollectionPage',
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          crumbs: CRUMBS,
          mainEntityId: absoluteUrl(`${PATH}#services`),
          extra: [
            {
              '@type': 'ItemList',
              '@id': absoluteUrl(`${PATH}#services`),
              name: 'Apple Logistics services',
              itemListElement: SERVICES.map((s, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: s.name,
                url: absoluteUrl(s.slug),
              })),
            },
            {
              '@type': 'FAQPage',
              '@id': absoluteUrl(`${PATH}#faq`),
              mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') },
              })),
            },
          ],
        })}
      />
      <PageHero
        crumbs={CRUMBS}
        image={heroImg}
        imageAlt="Couple carrying moving boxes into their new home"
        imagePosition="50% 22%"
        title={
          <>
            Packing &amp; moving <span>services</span>
          </>
        }
        lead="Five services from one Chandigarh moving company: house shifting, office shifting, warehouse storage, and car and bike transport. One team, one written quote, from the first box to the last."
      >
        <AppLink className="btn btn-y" href="/contact-us#quote">
          Get a Free Quote
        </AppLink>
        <a className="btn btn-o" href={SITE.phone.href}>
          <Icon name="phone" />
          {SITE.phone.display}
        </a>
      </PageHero>

      <section className="section" aria-labelledby="list-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">What we do</p>
            <h2 className="title mt-14" id="list-title">
              Choose the service <span className="hl">you need</span>
            </h2>
            <p className="lead">
              Each service has its own trained crew, packing methods and planning, and they combine easily: move your
              home and bike together, or store office furniture during a refit.
            </p>
          </div>
          <div className="svc-list">
            {SERVICES.map((s) => {
              const d = DETAILS[s.slug];
              return (
                <article key={s.slug} className="svc-row">
                  <div className="svc-row-media">
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width: 900px) 45vw, 100vw" />
                  </div>
                  <div className="svc-row-body">
                    <h3>
                      <AppLink href={s.slug}>{s.name}</AppLink>
                    </h3>
                    <p>{d.text}</p>
                    <ul className="checks">
                      {d.points.map((p) => (
                        <li key={p}>
                          <Icon name="check" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <AppLink className="link-arrow" href={s.slug}>
                      Explore {s.navLabel.toLowerCase()} <Icon name="arrow-r" />
                    </AppLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="included-title">
        <div className="wrap">
          <div className="sec-head sec-head-c">
            <p className="eyebrow">Every booking</p>
            <h2 className="title" id="included-title">
              Included with <span className="hl">every service</span>
            </h2>
          </div>
          <div className="feature-grid">
            {INCLUDED.map((it) => (
              <article key={it.title} className="why">
                <i>
                  <Icon name={it.icon} />
                </i>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Faq
        items={FAQS}
        title={
          <>
            Questions about
            <br />
            our <span className="hl">services</span>
          </>
        }
      />
      <CtaBand />
    </>
  );
}
