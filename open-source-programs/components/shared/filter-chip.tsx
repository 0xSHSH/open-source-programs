'use client';

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterChipProps {
  label: string;
  active: boolean;
  count?: number;
  onToggle: () => void;
  className?: string;
}

export function FilterChip({ label, active, count, onToggle, className }: FilterChipProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      onClick={onToggle}
      className={cn(
        'flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors',
        active
          ? 'border-brand/40 bg-brand-soft text-brand'
          : 'text-muted-foreground hover:border-brand/30 hover:text-foreground',
        className,
      )}
    >
      {active ? <Check className="size-3.5" /> : null}
      {label}
      {typeof count === 'number' ? (
        <span className={cn('text-xs tabular-nums', active ? 'text-brand/70' : 'text-muted-foreground/70')}>
          {count}
        </span>
      ) : null}
    </button>
  );
}
