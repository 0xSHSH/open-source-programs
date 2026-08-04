'use client';

import { useCallback } from 'react';
import { STORAGE_KEYS } from '@/constants';
import { useLocalStorage } from '@/hooks/use-local-storage';

function useToggleList(storageKey: string) {
  const { value, setValue, hydrated } = useLocalStorage<string[]>(storageKey, []);

  const toggle = useCallback(
    (id: string) =>
      setValue((current) =>
        current.includes(id) ? current.filter((entry) => entry !== id) : [id, ...current],
      ),
    [setValue],
  );

  const clear = useCallback(() => setValue([]), [setValue]);
  const has = useCallback((id: string) => value.includes(id), [value]);

  return { value, toggle, clear, has, hydrated } as const;
}

export function useBookmarks() {
  const { value, toggle, clear, has, hydrated } = useToggleList(STORAGE_KEYS.bookmarkedPrograms);
  return { bookmarks: value, toggle, clear, has, hydrated } as const;
}

export function useFavouriteResources() {
  const { value, toggle, clear, has, hydrated } = useToggleList(STORAGE_KEYS.favouriteResources);
  return { favourites: value, toggle, clear, has, hydrated } as const;
}
