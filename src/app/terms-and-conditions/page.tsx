import { JsonLd } from '@/components/JsonLd';
import { LegalDoc } from '@/components/LegalDoc';
import { PageHero } from '@/components/PageHero';
import { termsIntro, termsSections } from '@/content/legal';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { LEGAL_UPDATED, NAV } from '@/lib/site';

const PATH = NAV.terms;
const TITLE = 'Terms & Conditions';
const DESCRIPTION =
  'Terms and conditions for packing, moving, vehicle transport and storage services from Apple Logistics Packers and Movers, Chandigarh.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: TITLE, path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function TermsPage() {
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
            Terms &amp; <span className="hl">Conditions</span>
          </>
        }
        lead="The terms that apply to our packing, moving, transport and storage services and to this website."
      />
      <LegalDoc intro={termsIntro} sections={termsSections} current={PATH} />
    </>
  );
}
