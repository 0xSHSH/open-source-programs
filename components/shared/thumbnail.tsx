import { cn } from '@/lib/utils';
import type { Accent } from '@/types';

const ACCENTS: Record<Accent, string> = {
  emerald: 'from-emerald-500/25 to-emerald-500/5 text-emerald-600 dark:text-emerald-300',
  sky: 'from-sky-500/25 to-sky-500/5 text-sky-600 dark:text-sky-300',
  violet: 'from-violet-500/25 to-violet-500/5 text-violet-600 dark:text-violet-300',
  amber: 'from-amber-500/25 to-amber-500/5 text-amber-600 dark:text-amber-300',
  rose: 'from-rose-500/25 to-rose-500/5 text-rose-600 dark:text-rose-300',
  cyan: 'from-cyan-500/25 to-cyan-500/5 text-cyan-600 dark:text-cyan-300',
  lime: 'from-lime-500/25 to-lime-500/5 text-lime-600 dark:text-lime-300',
  orange: 'from-orange-500/25 to-orange-500/5 text-orange-600 dark:text-orange-300',
};

/**
 * Deterministic, dependency free thumbnail. Avoids remote images entirely so
 * cards never flash broken placeholders or block LCP on third party hosts.
 */
export function Thumbnail({
  initials,
  accent,
  className,
  size = 'md',
}: {
  initials: string;
  accent: Accent;
  className?: string;
  size?: 'sm' | 'md';
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid shrink-0 place-items-center rounded-lg border bg-gradient-to-br font-mono font-semibold',
        ACCENTS[accent],
        size === 'md' ? 'size-11 text-sm' : 'size-9 text-xs',
        className,
      )}
    >
      {initials}
    </span>
  );
}
