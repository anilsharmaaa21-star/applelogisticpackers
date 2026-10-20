import { JsonLd } from '@/components/JsonLd';
import { LegalDoc } from '@/components/LegalDoc';
import { PageHero } from '@/components/PageHero';
import { disclaimerIntro, disclaimerSections } from '@/content/legal';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { LEGAL_UPDATED, NAV } from '@/lib/site';

const PATH = NAV.disclaimer;
const TITLE = 'Disclaimer';
const DESCRIPTION =
  'Disclaimer for the Apple Logistics Packers and Movers website: general information, pricing, photographs, reviews and external links.';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: TITLE, path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function DisclaimerPage() {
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
            Website <span className="hl">Disclaimer</span>
          </>
        }
        lead="Important information about the content on this website."
      />
      <LegalDoc intro={disclaimerIntro} sections={disclaimerSections} current={PATH} />
    </>
  );
}
