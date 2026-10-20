import type { ReactNode } from 'react';
import { LEGAL_LINKS, LEGAL_UPDATED } from '@/lib/site';
import { AppLink } from './AppLink';

export type LegalSection = { id: string; title: string; body: ReactNode };

/** "2026-10-20" → "20 October 2026", in Indian time. */
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(
    new Date(`${iso}T00:00:00+05:30`),
  );

/** Long-form policy layout: sticky contents list on desktop, readable prose column. */
export function LegalDoc({ intro, sections, current }: { intro: ReactNode; sections: LegalSection[]; current: string }) {
  return (
    <section className="section legal-sec" aria-label="Policy">
      <div className="wrap legal">
        <aside className="legal-aside">
          <nav className="toc" aria-label="On this page">
            <p className="toc-h">On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <nav className="toc toc-other" aria-label="Other policies">
            <p className="toc-h">Policies</p>
            <ul>
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <AppLink href={l.href} aria-current={l.href === current ? 'page' : undefined}>
                    {l.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="prose">
          <p className="updated">
            Last updated: <time dateTime={LEGAL_UPDATED}>{formatDate(LEGAL_UPDATED)}</time>
          </p>
          <div className="prose-intro">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}
