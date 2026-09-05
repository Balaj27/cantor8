'use client';
import { useEffect, useRef } from 'react';

export function useEffectBinding<T extends HTMLElement>(
  init: (el: T) => (() => void) | void,
) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!ref.current) return;
    const cleanup = init(ref.current);
    return typeof cleanup === 'function' ? cleanup : undefined;
  }, []);
  return ref;
}