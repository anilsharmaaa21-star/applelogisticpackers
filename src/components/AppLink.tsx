import Link from 'next/link';
import type { ComponentProps } from 'react';
import { INTERNAL_PATHS, isLiveHref } from '@/lib/site';

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string };

/**
 * Uses next/link for routes built in this app and a plain <a> for pages that
 * are still served by the current site (see INTERNAL_PATHS). A link to a page
 * that would 404 (see isLiveHref) renders as plain text until that page exists.
 */
export function AppLink({ href, ...rest }: Props) {
  const path = href.split('#')[0] || '/';
  if (INTERNAL_PATHS.has(path)) return <Link href={href} {...rest} />;
  if (!isLiveHref(href)) return <span className={rest.className}>{rest.children}</span>;
  return <a href={href} {...rest} />;
}
