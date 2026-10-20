'use client';

import { Icon } from './Icon';

/** Previous / next buttons that scroll a horizontally scrollable track by one card. */
export function SliderControls({ targetId, label }: { targetId: string; label: string }) {
  function scroll(direction: 1 | -1) {
    const track = document.getElementById(targetId);
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * ((card?.offsetWidth ?? 320) + gap), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return (
    <div className="rev-nav">
      <button type="button" onClick={() => scroll(-1)} aria-controls={targetId} aria-label={`Previous ${label}`}>
        <Icon name="arrow-l" />
      </button>
      <button type="button" onClick={() => scroll(1)} aria-controls={targetId} aria-label={`Next ${label}`}>
        <Icon name="arrow-r" />
      </button>
    </div>
  );
}
