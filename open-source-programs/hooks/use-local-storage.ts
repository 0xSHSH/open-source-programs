'use client';

import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_EVENT = 'osp:storage';

/** Cached parses so getSnapshot returns a stable reference between renders. */
const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();
/** Frozen fallbacks keep the server snapshot referentially stable. */
const fallbackCache = new Map<string, unknown>();

function stableFallback<T>(key: string, initialValue: T): T {
  if (!fallbackCache.has(key)) fallbackCache.set(key, initialValue);
  return fallbackCache.get(key) as T;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(STORAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
}

function readSnapshot<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    raw = null;
  }

  const cached = snapshotCache.get(key);
  if (cached && cached.raw === raw) return cached.parsed as T;

  let parsed: T = fallback;
  if (raw !== null) {
    try {
      parsed = JSON.parse(raw) as T;
    } catch {
      parsed = fallback;
    }
  }

  snapshotCache.set(key, { raw, parsed });
  return parsed;
}

/**
 * Persisted state backed by localStorage.
 *
 * Uses useSyncExternalStore so the value stays in sync across every hook
 * instance, component and browser tab, renders the fallback during SSR without
 * hydration mismatches, and never sets state from inside an effect.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const fallback = stableFallback(key, initialValue);

  const getSnapshot = useCallback(() => readSnapshot<T>(key, fallback), [key, fallback]);
  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      const current = readSnapshot<T>(key, fallback);
      const resolved = typeof next === 'function' ? (next as (value: T) => T)(current) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // Storage may be unavailable (private mode or quota exceeded).
      }
      snapshotCache.set(key, { raw: JSON.stringify(resolved), parsed: resolved });
      window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
    },
    [key, fallback],
  );

  return { value, setValue, hydrated: mounted } as const;
}
