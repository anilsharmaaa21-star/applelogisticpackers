'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';
import { Icon } from './Icon';

/**
 * Mobile navigation drawer built on the native Popover API, which already
 * handles Escape, light-dismiss, focus and the expanded state of the toggle.
 * The only script needed is closing the drawer after a link is followed.
 */
export function MobileMenu({ children }: { children: ReactNode }) {
  const drawer = useRef<HTMLDivElement>(null);

  function closeOnLink(e: MouseEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('a')) drawer.current?.hidePopover();
  }

  return (
    <>
      <button className="icon-btn menu-btn" type="button" popoverTarget="drawer" aria-label="Menu">
        <Icon name="menu" />
      </button>
      <div id="drawer" className="drawer" popover="auto" ref={drawer} onClick={closeOnLink}>
        {children}
      </div>
    </>
  );
}
