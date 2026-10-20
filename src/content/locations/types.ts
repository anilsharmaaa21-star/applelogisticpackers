import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import type { IconName } from '@/components/Icon';
import type { Faq } from '@/lib/site';
import type { DestinationName } from './geo';

/** A freely licensed photo from Wikimedia Commons, credited as its licence requires. */
export type CreditedPhoto = {
  image: StaticImageData;
  alt: string;
  /** What the photo shows, e.g. "Pinjore Gardens". */
  caption: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** Commons file page. */
  sourceUrl: string;
  position?: string;
};

export type Source = { label: string; url: string };

export type LocationContent = {
  path: string;
  /** Short name used in headings and links, e.g. "Mohali". */
  name: string;
  /** Formal name, if different, e.g. "Sahibzada Ajit Singh Nagar (SAS Nagar)". */
  officialName?: string;
  district: string;
  state: string;
  region: 'Tricity' | 'Punjab' | 'Haryana' | 'Himachal Pradesh';
  /** Schema.org type of the area served: a city or town, a smaller locality or village, or a whole district. */
  placeType: 'City' | 'Place' | 'AdministrativeArea';

  /** <title> text; the layout template appends "| Apple Logistics". */
  title: string;
  description: string;
  /** The search phrase the page is built around, and the related phrases it answers (from Google autocomplete). */
  primaryKeyword: string;
  keywords: string[];

  h1: ReactNode;
  kicker: string;
  lead: string;
  highlights: string[];
  photo: CreditedPhoto;

  /** Census and geography facts shown in the "at a glance" strip, each with a source. */
  facts: { label: string; value: string; note?: string; source?: Source }[];

  intro: { title: ReactNode; body: ReactNode[] };
  /** One line per service on how it applies here, keyed by service slug. */
  services: Record<string, string>;
  localities: { title: ReactNode; lead: ReactNode; items: string[]; source?: Source };
  /** PIN codes and their post offices, from the India Post directory. */
  pins?: { pin: string; offices: string[] }[];
  conditions: { title: ReactNode; lead: ReactNode; items: { icon: IconName; title: string; text: ReactNode }[] };
  routes: { title: ReactNode; lead: ReactNode; destinations: DestinationName[]; note?: ReactNode };
  cost: { title: ReactNode; lead: ReactNode; items: { title: string; text: string }[] };
  /** Optional extra section for a page-specific topic (e.g. moving in the hills, cantonment rules). */
  extra?: { id: string; toc: string; eyebrow?: string; title: ReactNode; body: ReactNode[]; points?: string[] };

  faqs: Faq[];
  /** Names from REVIEWS to show first (customers from this area). */
  reviews: string[];
  guides: { href: string; label: string }[];
  /** Index into OFFICES when the company has an office in this place. */
  officeIndex?: number;
  sources: Source[];
  updated: string;
};
