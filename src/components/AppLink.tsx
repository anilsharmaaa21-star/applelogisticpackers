import Link from 'next/link';
import type { ComponentProps } from 'react';
import { INTERNAL_PATHS } from '@/lib/site';

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string };

/**
 * Uses next/link for routes built in this app and a plain <a> for pages that
 * are still served by the current site (see INTERNAL_PATHS).
 */
export function AppLink({ href, ...rest }: Props) {
  const path = href.split('#')[0] || '/';
  if (INTERNAL_PATHS.has(path)) return <Link href={href} {...rest} />;
  return <a href={href} {...rest} />;
}
