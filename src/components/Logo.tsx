import Image from 'next/image';
import Link from 'next/link';
import { BRAND } from '@/lib/site';

/**
 * The company's original logo (from the current site, stored in /public/brand),
 * paired with the business name so the brand reads clearly at small sizes.
 */
export function Logo({ variant = 'header' }: { variant?: 'header' | 'footer' }) {
  return (
    <Link href="/" className={`logo logo-${variant}`}>
      <Image
        src={BRAND.logo.src}
        width={BRAND.logo.width}
        height={BRAND.logo.height}
        alt="Apple Logistics logo"
        sizes={variant === 'header' ? '104px' : '120px'}
        loading="eager"
      />
      <span className="logo-text">
        <b>Apple Logistics</b>
        <small>Packers &amp; Movers</small>
      </span>
    </Link>
  );
}
