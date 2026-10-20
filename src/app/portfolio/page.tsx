import Image from 'next/image';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { NAV, WORK_PHOTOS, absoluteUrl } from '@/lib/site';

const PATH = NAV.portfolio;
const TITLE = 'Portfolio – Our Packing & Moving Work';
const DESCRIPTION =
  'Real photos of Apple Logistics packing and moving work: household goods, appliances, full house packing, bike and Bullet packing, and our moving trucks.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const PACKING_STEPS = [
  { title: 'Fragile items', text: 'Glassware, crockery and décor wrapped in bubble wrap and packing paper, boxed upright.' },
  { title: 'Furniture', text: 'Corners protected with foam, surfaces wrapped in stretch film and corrugated sheets.' },
  { title: 'Appliances & electronics', text: 'Washing machines, fridges and TVs packed in corrugated cartons with foam padding.' },
  { title: 'Bikes & two-wheelers', text: 'Foam wrapping on tank, mirrors and handles, then stretch film for scratch-free transit.' },
];

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: 'CollectionPage',
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          crumbs: CRUMBS,
          extra: [
            {
              '@type': 'ImageGallery',
              '@id': absoluteUrl(`${PATH}#gallery`),
              name: 'Apple Logistics packing and moving work',
              image: WORK_PHOTOS.map((p) => ({
                '@type': 'ImageObject',
                contentUrl: absoluteUrl(p.src),
                name: p.title,
                description: p.alt,
              })),
            },
          ],
        })}
      />
      <PageHero
        crumbs={CRUMBS}
        title={
          <>
            Our packing &amp; <span className="hl">moving work</span>
          </>
        }
        lead="Real photos from our recent moves: how we pack household goods, appliances and two-wheelers so they arrive safe."
      />

      <section className="section pt-24" aria-labelledby="work-title">
        <div className="wrap">
          <h2 className="title" id="work-title">
            From our <span className="hl">recent moves</span>
          </h2>
          <div className="work-grid">
            {WORK_PHOTOS.map((p) => (
              <figure key={p.src} className="work rv">
                <Image src={p.src} alt={p.alt} width={500} height={500} sizes="(min-width: 900px) 31vw, (min-width: 600px) 46vw, 92vw" />
                <figcaption>
                  <Icon name="check" />
                  {p.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="how-title">
        <div className="wrap">
          <h2 className="title title-c" id="how-title">
            How we <span className="hl">pack</span> your belongings
          </h2>
          <div className="why-grid values">
            {PACKING_STEPS.map((s) => (
              <article key={s.title} className="why rv">
                <i>
                  <Icon name="box" />
                </i>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want your move packed like this?" />
    </>
  );
}
