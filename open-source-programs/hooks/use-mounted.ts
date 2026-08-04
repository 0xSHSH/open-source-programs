'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * True only after hydration. Implemented with useSyncExternalStore so no state
 * is set inside an effect, which keeps React 19 from scheduling a cascading render.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
