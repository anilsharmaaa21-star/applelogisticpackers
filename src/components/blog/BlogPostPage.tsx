import { BLOG_FEED, type BlogPost } from '@/content/blog';
import { blogPostJsonLd } from '@/lib/schema';
import { pageMetadata, type Crumb } from '@/lib/seo';
import { NAV, SITE } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { AppLink } from '../AppLink';
import { CtaBand } from '../CtaBand';
import { Faq, Reviews } from '../home/Proof';
import { Icon } from '../Icon';
import { JsonLd } from '../JsonLd';
import { formatDate } from '../LegalDoc';
import { PageHero } from '../PageHero';
import { RelatedServices } from '../PageParts';
import { QuoteForm } from '../QuoteForm';

export const blogPostMetadata = (p: BlogPost) =>
  pageMetadata({
    title: p.title,
    description: p.description,
    path: p.path,
    ownImage: true,
    feed: BLOG_FEED,
    article: { published: p.published, modified: p.updated, section: p.category, tags: [p.primaryKeyword, ...p.keywords] },
  });

export const blogPostCrumbs = (p: BlogPost): Crumb[] => [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: NAV.blog },
  { name: p.crumb, path: p.path },
];

/** Shared layout for blog posts: photo hero, byline, contents, key takeaways, article, FAQ, sources and related links. */
export function BlogPostPage({ post: p }: { post: BlogPost }) {
  const crumbs = blogPostCrumbs(p);
  const toc = [...p.sections.map((s) => ({ id: s.id, label: s.title })), { id: 'faq', label: 'FAQs' }];
  const whatsappText = `Hi Apple Logistics, I read "${p.h1}" and would like a written moving quote.`;

  return (
    <>
      <JsonLd data={blogPostJsonLd(p, crumbs)} />
      <PageHero title={p.h1} lead={p.excerpt} crumbs={crumbs} image={p.image} imageAlt={p.imageAlt} />

      <section className="section legal-sec" aria-label="Article">
        <div className="wrap legal post-layout">
          <aside className="legal-aside">
            <nav className="toc" aria-label="On this page">
              <p className="toc-h">On this page</p>
              <TocList items={toc} />
            </nav>
            <div className="toc post-cta">
              <p className="toc-h">Get a written quote</p>
              <p>Free survey at home or on a video call, then an itemised quote with GST shown.</p>
              <AppLink className="btn btn-y" href={p.defaultFrom || p.defaultTo ? '#quote' : `${NAV.contact}#quote`}>
                Get a free quote
              </AppLink>
              <a className="btn btn-wa" href={whatsappUrl(whatsappText)} target="_blank" rel="noopener">
                <Icon name="chat" />
                WhatsApp us
              </a>
            </div>
          </aside>

          <article className="prose post" aria-labelledby="page-title">
            <p className="post-meta">
              <span className="post-cat">{p.category}</span>
              <span>
                By{' '}
                <AppLink href={NAV.about} rel="author">
                  the {SITE.shortName} team
                </AppLink>
              </span>
              <span>
                Published <time dateTime={p.published}>{formatDate(p.published)}</time>
              </span>
              {p.updated !== p.published && (
                <span>
                  Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time>
                </span>
              )}
              <span>{p.readMinutes} min read</span>
            </p>

            <details className="toc post-toc">
              <summary className="toc-h">On this page</summary>
              <TocList items={toc} />
            </details>

            <section className="post-takeaways" aria-labelledby="takeaways-h">
              <h2 id="takeaways-h">Key takeaways</h2>
              <ul>
                {p.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>

            <div className="prose-intro">{p.intro}</div>

            {p.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.title}</h2>
                {s.body}
              </section>
            ))}

            <p className="post-note">
              This guide explains how moving quotes work in general. Your price depends on your goods, both addresses and the
              date, so always rely on a written quote for your own move.
            </p>
          </article>

          {/* Wide screens: the lead form rides along on the right (the left quote card hides there) */}
          <aside className={p.defaultFrom || p.defaultTo ? 'post-rail post-rail-show' : 'post-rail'} aria-label="Get a free quote">
            <QuoteForm defaultType={p.service.moveType} defaultFrom={p.defaultFrom} defaultTo={p.defaultTo} />
          </aside>
        </div>
      </section>

      {p.reviews && p.reviews.length > 0 && <Reviews first={p.reviews} />}

      <Faq
        items={p.faqs}
        title={
          <>
            Moving quotes:
            <br />
            your <span className="hl">questions</span>
          </>
        }
      />

      <section className="section pt-0" aria-labelledby="sources-title">
        <div className="wrap sources">
          <h2 id="sources-title">Sources and official links</h2>
          <ul>
            {p.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedServices
        guides={p.related}
        title={
          <>
            Services and <span className="hl">guides</span> for your move
          </>
        }
      />
      <CtaBand title="Want a quote that matches the final bill?" />
    </>
  );
}

function TocList({ items }: { items: { id: string; label: string }[] }) {
  return (
    <ol>
      {items.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>{t.label}</a>
        </li>
      ))}
    </ol>
  );
}
