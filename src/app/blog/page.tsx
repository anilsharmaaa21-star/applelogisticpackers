import Image from 'next/image';
import { AppLink } from '@/components/AppLink';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { formatDate } from '@/components/LegalDoc';
import { PageHero } from '@/components/PageHero';
import { SectionHead } from '@/components/PageParts';
import { BLOG_DESCRIPTION, BLOG_FEED, BLOG_POSTS, BLOG_TITLE, LEGACY_POSTS, blogHref } from '@/content/blog';
import { blogJsonLd } from '@/lib/schema';
import { pageMetadata, type Crumb } from '@/lib/seo';
import { LEGACY_SITE, NAV, absoluteUrl } from '@/lib/site';

const PATH = NAV.blog;
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: PATH },
];

export const metadata = pageMetadata({ title: BLOG_TITLE, description: BLOG_DESCRIPTION, path: PATH, feed: BLOG_FEED });

export default function BlogPage() {
  // Unbuilt posts are listed only while the previous site still serves them.
  const legacy = LEGACY_SITE ? LEGACY_POSTS.filter((l) => !BLOG_POSTS.some((p) => p.slug === l.slug)) : [];
  const allPosts = [
    ...BLOG_POSTS.map((p) => ({ url: absoluteUrl(p.path), name: p.h1 })),
    ...legacy.map((l) => ({ url: absoluteUrl(blogHref(l.slug)), name: l.title })),
  ];
  return (
    <>
      <JsonLd
        data={blogJsonLd({ name: BLOG_TITLE, description: BLOG_DESCRIPTION, path: PATH, crumbs: CRUMBS, posts: BLOG_POSTS, allPosts })}
      />
      <PageHero
        crumbs={CRUMBS}
        title={
          <>
            Moving guides <span className="hl">and tips</span>
          </>
        }
        lead="Practical advice from our Chandigarh team on shifting costs, written quotes, packing, vehicle transport and settling into a new city."
      />

      <section className="section" aria-labelledby="latest-title">
        <div className="wrap">
          <SectionHead id="latest" eyebrow="Latest" title="Latest guides" />
          <div className="post-cards">
            {BLOG_POSTS.map((p, i) => (
              <article key={p.slug} className={i === 0 ? 'post-card post-card-lg' : 'post-card'}>
                <div className="post-card-img">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 900px) 50vw, 100vw"
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : undefined}
                  />
                </div>
                <div className="post-card-body">
                  <p className="post-meta">
                    <span className="post-cat">{p.category}</span>
                    <time dateTime={p.updated}>{formatDate(p.updated)}</time>
                    <span>{p.readMinutes} min read</span>
                  </p>
                  <h3>
                    <AppLink href={p.path} className="stretched">
                      {p.h1}
                    </AppLink>
                  </h3>
                  <p>{p.excerpt}</p>
                  <span className="post-more" aria-hidden="true">
                    Read the guide
                    <Icon name="arrow-r" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {legacy.length > 0 && (
        <section className="section pt-0" aria-labelledby="more-title">
          <div className="wrap">
            <SectionHead
              id="more"
              eyebrow="All guides"
              title="More moving guides"
              lead="Costs, checklists and local advice for moves across the Tricity, Punjab, Haryana and Himachal Pradesh."
            />
            <ul className="guides guides-all">
              {legacy.map((l) => (
                <li key={l.slug}>
                  <AppLink href={blogHref(l.slug)}>
                    {l.title}
                    <Icon name="arrow-r" />
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
