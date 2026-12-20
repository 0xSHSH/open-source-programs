import { Badge } from '@/components/ui/badge';
import type { ProgramStatus } from '@/types';
import { statusLabel } from '@/utils/format';

const VARIANTS: Record<ProgramStatus, 'success' | 'brand' | 'muted' | 'outline'> = {
  open: 'success',
  upcoming: 'brand',
  rolling: 'outline',
  active: 'brand',
  closed: 'muted',
};

export function ProgramStatusBadge({ status }: { status: ProgramStatus }) {
  return (
    <Badge variant={VARIANTS[status]} className="gap-1.5">
      {status === 'open' ? (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
        </span>
      ) : null}
      {statusLabel[status]}
    </Badge>
  );
}
