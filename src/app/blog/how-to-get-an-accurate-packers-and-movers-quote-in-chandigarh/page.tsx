import { BlogPostPage, blogPostMetadata } from '@/components/blog/BlogPostPage';
import { accurateQuote } from '@/content/blog/how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh';

export const metadata = blogPostMetadata(accurateQuote);

export default function AccurateQuotePost() {
  return <BlogPostPage post={accurateQuote} />;
}
