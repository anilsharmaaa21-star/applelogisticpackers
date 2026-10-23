import { notFound } from 'next/navigation';
import { BlogPostPage, blogPostMetadata } from '@/components/blog/BlogPostPage';
import { BLOG_POSTS } from '@/content/blog';

export async function generateStaticParams() {
  return BLOG_POSTS
    .filter((p) => p.slug !== 'how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh')
    .map((p) => ({
      slug: p.slug,
    }));
}

function findPost(rawSlug: string) {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {}

  return BLOG_POSTS.find(
    (p) =>
      p.slug === decoded ||
      p.slug === rawSlug ||
      p.slug === `${decoded}?` ||
      p.slug === `${rawSlug}?`
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return blogPostMetadata(post);
}

export default async function DynamicBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  return <BlogPostPage post={post} />;
}
