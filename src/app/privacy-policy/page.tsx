import { JsonLd } from '@/components/JsonLd';
import { LegalDoc } from '@/components/LegalDoc';
import { PageHero } from '@/components/PageHero';
import { privacyIntro, privacySections } from '@/content/legal';
import { pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo';
import { LEGAL_UPDATED, NAV } from '@/lib/site';

const PATH = NAV.privacy;
const TITLE = 'Privacy Policy';
const DESCRIPTION =
  "How Apple Logistics Packers and Movers collects, uses and protects your personal data, in line with India's Digital Personal Data Protection Act, 2023.";
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: TITLE, path: PATH },
];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function PrivacyPolicyPage() {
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
            Privacy <span className="hl">Policy</span>
          </>
        }
        lead="How we collect, use and protect your personal data when you use our website and moving services."
      />
      <LegalDoc intro={privacyIntro} sections={privacySections} current={PATH} />
    </>
  );
}
