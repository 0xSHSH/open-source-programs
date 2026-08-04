'use client';

import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFavouriteResources } from '@/hooks/use-bookmarks';
import { cn } from '@/lib/utils';

export function FavouriteButton({ resourceId, title }: { resourceId: string; title: string }) {
  const { has, toggle, hydrated } = useFavouriteResources();
  const active = hydrated && has(resourceId);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-pressed={active}
      aria-label={active ? 'Remove ' + title + ' from favourites' : 'Add ' + title + ' to favourites'}
      onClick={() => toggle(resourceId)}
      className={cn(active && 'text-amber-500')}
    >
      <Star className={cn('size-4', active && 'fill-current')} />
    </Button>
  );
}
