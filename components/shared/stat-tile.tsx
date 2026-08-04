import { cn } from '@/lib/utils';

interface StatTileProps {
  value: string;
  label: string;
  hint?: string;
  className?: string;
}

export function StatTile({ value, label, hint, className }: StatTileProps) {
  return (
    <div className={cn('flex flex-col gap-1 rounded-xl border p-4', className)}>
      <span className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{value}</span>
      <span className="text-sm font-medium">{label}</span>
      {hint ? <span className="text-muted-foreground text-xs leading-relaxed">{hint}</span> : null}
    </div>
  );
}
