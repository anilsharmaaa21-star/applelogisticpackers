import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import type { Source } from '@/content/locations/types';
import type { Faq, MoveType } from '@/lib/site';

export type BlogSection = { id: string; title: string; body: ReactNode };

/** A blog post rebuilt in this app. Each has a route at src/app/blog/<slug>/page.tsx. */
export type BlogPost = {
  /** URL slug, unchanged from the current site so links and rankings carry over. */
  slug: string;
  path: string;
  /** <title> text; the layout template appends "| Apple Logistics". */
  title: string;
  h1: string;
  /** Short name for the breadcrumb trail. */
  crumb: string;
  description: string;
  /** One or two sentences for the blog listing and the hero. */
  excerpt: string;
  category: string;
  /** The search phrase the post is built around, then the related phrases it answers. */
  primaryKeyword: string;
  keywords: string[];
  image: StaticImageData;
  imageAlt: string;
  published: string;
  updated: string;
  /** Measured from the rendered article body. */
  wordCount: number;
  readMinutes: number;
  takeaways: string[];
  intro: ReactNode;
  sections: BlogSection[];
  faqs: Faq[];
  sources: Source[];
  /** Service the post leads to; sets the quote form's move type. */
  service: { slug: string; moveType: MoveType };
  /** Pre-filled origin & destination for the quote form on route-specific guides. */
  defaultFrom?: string;
  defaultTo?: string;
  /** Customer reviewer names from REVIEWS to prioritize when displaying reviews. */
  reviews?: readonly string[];
  /** Related pages on this site (services, locations and other guides). */
  related: { href: string; label: string }[];
};
