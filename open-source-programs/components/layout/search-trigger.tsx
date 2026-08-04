'use client';

import { Search } from 'lucide-react';
import { Kbd } from '@/components/ui/kbd';
import { cn } from '@/lib/utils';
import { useCommandPalette } from '@/providers/command-palette-provider';

export function SearchTrigger({ className, label = 'Search programs, resources...' }: { className?: string; label?: string }) {
  const { setOpen } = useCommandPalette();

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={cn(
        'border-input bg-background/60 text-muted-foreground hover:border-brand/40 hover:text-foreground group flex h-9 w-full items-center gap-2 rounded-md border px-3 text-sm transition-colors',
        className,
      )}
      aria-label="Open search"
    >
      <Search className="size-4 shrink-0" />
      <span className="truncate">{label}</span>
      <span className="ml-auto hidden items-center gap-1 sm:flex">
        <Kbd>Cmd</Kbd>
        <Kbd>K</Kbd>
      </span>
    </button>
  );
}
