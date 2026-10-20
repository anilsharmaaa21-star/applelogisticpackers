'use client';

import { useEffect, useRef } from 'react';

/** Marks a form as submitted with JavaScript (see `finishWithoutJs` in app/actions.ts). */
export function useJsFlag() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.value = '1';
  });
  return ref;
}
