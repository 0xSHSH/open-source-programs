'use client';

import { useCallback, useEffect } from 'react';
import { STORAGE_KEYS } from '@/constants';
import { useLocalStorage } from '@/hooks/use-local-storage';

export interface RecentEntry {
  id: string;
  title: string;
  href: string;
  subtitle: string;
  viewedAt: number;
}

const MAX_ENTRIES = 8;

export function useRecentlyViewed() {
  const { value, setValue, hydrated } = useLocalStorage<RecentEntry[]>(STORAGE_KEYS.recentlyViewed, []);

  const record = useCallback(
    (entry: Omit<RecentEntry, 'viewedAt'>) => {
      setValue((current) =>
        [{ ...entry, viewedAt: Date.now() }, ...current.filter((item) => item.id !== entry.id)].slice(
          0,
          MAX_ENTRIES,
        ),
      );
    },
    [setValue],
  );

  const clear = useCallback(() => setValue([]), [setValue]);

  return { recent: value, record, clear, hydrated } as const;
}

/**
 * Records a page view once per entry id. Writing to localStorage is an external
 * system update, which is exactly what effects are for.
 */
export function useTrackView(entry: Omit<RecentEntry, 'viewedAt'>) {
  const { record } = useRecentlyViewed();
  const { id, title, href, subtitle } = entry;

  useEffect(() => {
    record({ id, title, href, subtitle });
  }, [record, id, title, href, subtitle]);
}
