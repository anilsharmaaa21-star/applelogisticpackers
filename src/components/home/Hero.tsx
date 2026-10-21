import Image from 'next/image';
import heroImg from '@/assets/images/packers-movers-hero.jpg';
import moversImg from '@/assets/images/movers-unloading-truck.jpg';
import avatarMan from '@/assets/images/avatars/reviewer-man.jpg';
import avatarWoman from '@/assets/images/avatars/reviewer-woman.jpg';
import avatarSikhMan from '@/assets/images/avatars/reviewer-sikh-man.jpg';
import { NAV, SITE } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { GoogleG, Icon, Star } from '../Icon';
import { QuoteForm } from '../QuoteForm';
import { AppLink } from '../AppLink';

export function Hero() {
  return (
    <section className="hero hero-home" aria-labelledby="hero-title">
      <div className="hero-media">
        <div className="hero-photo">
          <Image
            src={heroImg}
            alt="Mover loading cardboard cartons into a van packed for a house shift"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="hero-img"
          />
        </div>
        <svg className="swoosh" viewBox="0 0 380 330" fill="none" aria-hidden="true">
          <path
            d="M-10 300C90 290 205 225 190 128 177 42 92 24 70 82 46 146 140 196 220 140 286 94 320 30 360-10"
            stroke="#DCE8F2"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
        <span className="hero-badge">
          <i>
            <Icon name="star" />
          </i>
          {SITE.rating.value} rated · {SITE.rating.count}+ Google reviews
        </span>

        <p className="kicker">
          <span className="hide-sm">Apple Logistics ·&nbsp;</span>Chandigarh · Mohali · Panchkula
        </p>
        <h1 id="hero-title">
          Packers &amp; Movers in <span>Chandigarh.</span>
        </h1>
        <p className="hero-sub">
          Apple Logistics is a trusted <AppLink href={NAV.about}>Chandigarh moving company</AppLink> with {SITE.stats.years}+ years
          of experience in insured house shifting, office relocation and car &amp; bike transport across Tricity and
          all of India.<span className="hide-sm"> Free survey, honest pricing, on-time delivery.</span>
        </p>
        <div className="hero-actions">
          <a className="btn btn-y" href={SITE.phone.href}>
            <Icon name="phone" />
            <span className="hide-sm">Call {SITE.phone.display}</span>
            <span className="show-sm">Call Now</span>
          </a>
          <a className="btn btn-o" href={whatsappUrl()} target="_blank" rel="noopener">
            <Icon name="chat" />
            <span>
              WhatsApp<span className="hide-sm"> Us</span>
            </span>
          </a>
        </div>
      </div>

      <QuoteForm />
    </section>
  );
}

const AVATARS = [avatarMan, avatarWoman, avatarSikhMan];

const STAT_CHIPS = [
  { href: '/house-shifting', label: 'Household' },
  { href: '/office-shifting', label: 'Office' },
  { href: '/warehouse-storage', label: 'Storage' },
  { href: '/car-transportation', label: 'Car' },
  { href: '/bike-transportation', label: 'Bike' },
];

export function Stats() {
  return (
    <section className="stats" aria-label="Apple Logistics in numbers">
      <div className="stat-card">
        <div className="stat-top">
          <div className="stat-photo">
            <Image src={moversImg} alt="Movers unloading furniture from a truck" sizes="118px" />
            <i>
              <Icon name="truck" />
            </i>
          </div>
        </div>
        <div className="stat-row">
          <div className="stat">
            <b>
              {SITE.stats.years}
              <sup>+</sup>
            </b>
            <p>Years of experience in safe relocation</p>
          </div>
          <div className="stat">
            <b>
              {SITE.stats.clients}
              <sup>+</sup>
            </b>
            <p>Happy clients who moved with us</p>
          </div>
          <div className="stat">
            <b>
              {SITE.stats.cities}
              <sup>+</sup>
            </b>
            <p>Cities served across India</p>
          </div>
          <div className="chips">
            {STAT_CHIPS.map((c) => (
              <AppLink key={c.href} className="chip" href={c.href}>
                {c.label}
              </AppLink>
            ))}
          </div>
        </div>
      </div>

      <div className="rate-card">
        <svg
          className="map"
          viewBox="0 0 400 220"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          aria-hidden="true"
        >
          <path d="M0 40h120l40 30h90l60-40h90M0 120l80-20 70 50 90-10 60 40 100-20M40 0l30 90-20 130M170 0l-10 70 30 80 10 70M300 0l-20 60 40 90-10 70M0 180h70l50-30M330 140l70-30" />
          <path d="M220 80l40 70M100 160l60 60M250 10l60 30" strokeWidth="1.5" />
        </svg>
        <div className="rate-top">
          <span className="g-badge">
            <GoogleG />
          </span>
          <a className="pill" href={SITE.reviewUrl} target="_blank" rel="noopener">
            Write a review
          </a>
        </div>
        <div className="rate-bottom">
          <div>
            <div className="rate-num">
              {SITE.rating.value}
              <Star />
            </div>
            <p>
              Rated by {SITE.rating.count}+ customers
              <br />
              on Google Reviews
            </p>
          </div>
          <div className="avatars" aria-hidden="true">
            {AVATARS.map((src) => (
              <Image key={src.src} src={src} alt="" sizes="42px" />
            ))}
            <span className="plus">+</span>
          </div>
        </div>
      </div>
    </section>
  );
}
