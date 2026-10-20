import Link from 'next/link';
import Image from 'next/image';
import warehouseImg from '@/assets/images/warehouse-storage-aisle.jpg';
import packingImg from '@/assets/images/packing-unpacking-services.jpg';
import supportImg from '@/assets/images/customer-support-movers.jpg';
import familyImg from '@/assets/images/happy-family-house-shifting.jpg';
import truckImg from '@/assets/images/moving-truck-loading.jpg';
import { NAV, SERVICES, SITE, STEPS, TRUST_ITEMS, WHY_CHOOSE } from '@/lib/site';
import { Icon } from '../Icon';
import { AppLink } from '../AppLink';

export function TrustStrip() {
  return (
    <section className="trust" aria-label="Why customers trust us">
      <div className="wrap trust-in">
        <p className="trust-label">Why Tricity trusts us</p>
        <ul className="trust-track">
          {TRUST_ITEMS.map((t) => (
            <li key={t.label} className="trust-item">
              <Icon name={t.icon} />
              {t.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const CARD_SIZES = '(min-width: 900px) 33vw, (min-width: 600px) 50vw, 84vw';

export function FullService() {
  return (
    <section className="section" aria-labelledby="fs-title">
      <div className="wrap">
        <h2 className="title title-c" id="fs-title">
          A full-service moving company in <span className="hl">Chandigarh</span>
        </h2>
        <div className="fs-grid">
          <article className="icard rv">
            <Image src={warehouseImg} alt="Warehouse aisle with racks of packed cartons in storage" fill sizes={CARD_SIZES} />
            <span className="tag">Short &amp; long term</span>
            <AppLink className="arrow stretched" href="/warehouse-storage" aria-label="Explore storage and warehousing">
              <Icon name="arrow-ur" />
            </AppLink>
            <h3>Storage &amp; Warehousing</h3>
            <p>Packed, listed and stored safely for when your move-out and move-in dates don&apos;t line up.</p>
          </article>
          <article className="icard rv">
            <Image src={packingImg} alt="Two packers preparing cardboard cartons for household packing" fill sizes={CARD_SIZES} />
            <span className="tag">Premium materials</span>
            <AppLink className="arrow stretched" href="/house-shifting" aria-label="Explore packing and unpacking services">
              <Icon name="arrow-ur" />
            </AppLink>
            <h3>Full Packing Services</h3>
            <p>Bubble wrap, foam sheets, stretch film and strong cartons. Fragile items get special care.</p>
          </article>
          <article className="icard rv">
            <Image src={supportImg} alt="Smiling support executive with a headset helping a customer plan a move" fill sizes={CARD_SIZES} />
            <span className="tag">24×7 helpline</span>
            <h3>Customer Support</h3>
            <p>One dedicated coordinator keeps you updated from the survey to the last box.</p>
            <a className="btn btn-y" href={SITE.phone.href}>
              <Icon name="phone" />
              Talk to us
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section pt-0" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="rv">
          <p className="eyebrow">About Apple Logistics</p>
          <h2 className="title mt-14" id="about-title">
            <span className="hl">Trusted</span> packers and movers in Chandigarh
          </h2>
          <p className="lead">
            Apple Logistics Packers and Movers is a Chandigarh relocation company offering dependable, secure and
            cost-effective packing and moving services across India. Our trained crew, top-grade packing materials and
            on-time delivery keep your home and office goods safe from door to door.
          </p>
          <p className="lead">
            From a 1 BHK flat in Manimajra to a full corporate office in Mohali, every move starts with a free pre-move
            survey and a written quotation, so you know the price before we pack a single box.
          </p>
          <ul className="checks">
            {[
              'GST registered and transit-insured moves',
              'Trained, friendly and professional crew',
              'Transparent pricing with no hidden charges',
              'Locally owned and operated in Chandigarh',
            ].map((c) => (
              <li key={c}>
                <Icon name="check" />
                {c}
              </li>
            ))}
          </ul>
          <div className="about-actions">
            <Link className="btn btn-y" href="/#quote">
              Get a Quote
            </Link>
            <AppLink className="link-arrow" href={NAV.about}>
              More about us <Icon name="arrow-r" />
            </AppLink>
          </div>
        </div>
        <div className="about-media rv">
          <Image
            className="big"
            src={familyImg}
            alt="Happy couple carrying moving boxes into their new home after house shifting"
            sizes="(min-width: 900px) 50vw, 100vw"
          />
          <Image
            className="small"
            src={truckImg}
            alt="Moving truck being loaded with furniture outside a residential building"
            sizes="(min-width: 900px) 24vw, 46vw"
          />
          <div className="seal" aria-hidden="true">
            <div>
              <b>{SITE.stats.years}+</b>
              <small>
                Years of
                <br />
                safe moves
              </small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Grid areas for the desktop bento layout, in the same order as SERVICES. */
const BENTO_AREAS = ['b-a', 'b-b', 'b-c', 'b-d', 'b-e'];

export function Services() {
  return (
    <section className="section pt-0" id="services" aria-labelledby="svc-title">
      <div className="wrap">
        <h2 className="title title-c" id="svc-title">
          Reliable packing &amp; moving services, <span className="hl">built around you</span>
        </h2>
        <div className="bento">
          {SERVICES.map((s, i) => (
            <article key={s.slug} className={`icard ${BENTO_AREAS[i]} rv`}>
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 900px) 34vw, 50vw" />
              <AppLink className="arrow stretched" href={s.slug} aria-label={`${s.name} in Chandigarh`}>
                <Icon name="arrow-ur" />
              </AppLink>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
            </article>
          ))}
          <div className="cta-card rv">
            <svg className="loop" viewBox="0 0 260 260" fill="none" aria-hidden="true">
              <path
                d="M10 250C60 170 40 90 110 60c70-30 130 30 90 90-40 60-120 10-90-60C130 40 190 10 250 10"
                stroke="#E0A400"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <h3>Online estimate &amp; booking</h3>
              <p>Share your move details and get a written quote with no hidden charges.</p>
            </div>
            <Link className="btn btn-n" href="/#quote">
              Get an Estimate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="section pt-0" aria-labelledby="why-title">
      <div className="wrap">
        <h2 className="title title-c" id="why-title">
          Why choose Apple <span className="hl">Packers and Movers</span> Chandigarh
        </h2>
        <div className="why-grid">
          {WHY_CHOOSE.map((w) => (
            <article key={w.title} className="why rv">
              <i>
                <Icon name={w.icon} />
              </i>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section aria-labelledby="proc-title">
      <div className="wrap">
        <div className="process">
          <svg className="loop" viewBox="0 0 260 260" fill="none" aria-hidden="true">
            <path
              d="M10 250C60 170 40 90 110 60c70-30 130 30 90 90-40 60-120 10-90-60C130 40 190 10 250 10"
              stroke="#F4C142"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>
          <p className="eyebrow eyebrow-y">How it works</p>
          <h2 className="title mt-14" id="proc-title">
            Your move in <span className="text-y">4 simple steps</span>
          </h2>
          <p className="lead">
            A clear plan, a dedicated crew and one point of contact, from the first call to the last box unpacked.
          </p>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="step rv">
                <b>{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
