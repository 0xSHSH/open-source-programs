'use client';

import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useBookmarks } from '@/hooks/use-bookmarks';
import { cn } from '@/lib/utils';

interface BookmarkButtonProps {
  programId: string;
  programTitle: string;
  withLabel?: boolean;
  className?: string;
}

export function BookmarkButton({ programId, programTitle, withLabel = false, className }: BookmarkButtonProps) {
  const { has, toggle, hydrated } = useBookmarks();
  const active = hydrated && has(programId);
  const label = active ? 'Remove ' + programTitle + ' from bookmarks' : 'Bookmark ' + programTitle;

  const button = (
    <Button
      type="button"
      variant={withLabel ? 'outline' : 'ghost'}
      size={withLabel ? 'sm' : 'icon-sm'}
      aria-pressed={active}
      aria-label={label}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(programId);
      }}
      className={cn(active && 'text-brand', className)}
    >
      {active ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
      {withLabel ? (active ? 'Saved' : 'Save') : null}
    </Button>
  );

  if (withLabel) return button;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{active ? 'Saved to bookmarks' : 'Save for later'}</TooltipContent>
    </Tooltip>
  );
}
