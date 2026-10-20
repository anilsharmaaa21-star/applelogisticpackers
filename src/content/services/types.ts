import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import type { IconName } from '@/components/Icon';
import type { Faq, MoveType } from '@/lib/site';

/** A photo shown in the page body. Real work photos live in /public, so they pass a string `src` with dimensions. */
export type Photo = {
  src: StaticImageData | string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

type BlockBase = {
  /** Anchor id, also used for the "On this page" links. */
  id: string;
  /** Short label for the "On this page" bar. Omit to leave the block out of it. */
  toc?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
};

/**
 * Page sections. Each kind maps to one layout in <ServicePage>, so every
 * service page shares the same design while carrying its own content.
 */
export type Block = BlockBase &
  (
    | { kind: 'split'; body: ReactNode[]; points?: string[]; photo: Photo; reverse?: boolean }
    | { kind: 'cards'; items: { icon: IconName; title: string; text: string }[] }
    | { kind: 'tiers'; items: { name: string; tag: string; text: string; points: string[] }[]; note?: ReactNode }
    | { kind: 'steps'; steps: { title: string; text: string }[] }
    | { kind: 'table'; caption: string; head: string[]; rows: string[][]; note?: ReactNode }
    | { kind: 'checklist'; groups: { title: string; items: string[]; avoid?: boolean }[] }
    | { kind: 'factors'; items: { title: string; text: string }[]; aside: { title: string; text: string } }
    | { kind: 'gallery'; photos: Photo[] }
  );

export type ServiceContent = {
  path: string;
  /** <title> text; the layout template appends "| Apple Logistics". */
  title: string;
  description: string;
  /** Service name used in structured data and breadcrumbs. */
  name: string;
  serviceType: string;
  h1: ReactNode;
  kicker: string;
  lead: string;
  highlights: string[];
  hero?: { image: StaticImageData; alt: string; position?: string };
  /** Pre-selected option in the quote form. */
  moveType: MoveType;
  blocks: Block[];
  /** Names from REVIEWS to show first. */
  reviews: string[];
  faqs: Faq[];
  /** Related articles on the blog. */
  guides: { href: string; label: string }[];
  /** Sub-services listed in the Service schema's offer catalogue. */
  offers: string[];
  /** ISO date the page content was last revised. */
  updated: string;
};
