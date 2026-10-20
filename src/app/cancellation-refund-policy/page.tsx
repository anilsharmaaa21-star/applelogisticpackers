import { JsonLd } from '@/components/JsonLd';
import { LegalDoc } from '@/components/LegalDoc';
import { PageHero } from '@/components/PageHero';
import { refundIntro, refundSections } from '@/content/legal';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { LEGAL_UPDATED, NAV } from '@/lib/site';

const PATH = NAV.refunds;
const TITLE = 'Cancellation & Refund Policy';
const DESCRIPTION =
  'How to cancel or reschedule a move with Apple Logistics Packers and Movers, and how refunds of advance payments work.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: TITLE, path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          crumbs: CRUMBS,
          dateModified: LEGAL_UPDATED,
        })}
      />
      <PageHero
        crumbs={CRUMBS}
        title={
          <>
            Cancellation &amp; <span className="hl">Refund Policy</span>
          </>
        }
        lead="How to cancel or reschedule your move, and how refunds of advance payments work."
      />
      <LegalDoc intro={refundIntro} sections={refundSections} current={PATH} />
    </>
  );
}
