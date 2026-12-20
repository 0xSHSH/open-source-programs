import type { ProgramStatus } from '@/types';
import { CalendarClock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { relativeDeadline, urgencyOf } from '@/utils/date';

const VARIANTS = {
  critical: 'danger',
  soon: 'warning',
  later: 'muted',
  none: 'muted',
} as const;

export function DeadlinePill({ deadlineDate, status }: {
  deadlineDate: string | null;
  status: ProgramStatus;
}) {
  if (!deadlineDate && status === 'rolling') return null;
  const closed = status === 'closed';
  const urgency = urgencyOf(closed ? null : deadlineDate);
  const label = !deadlineDate ? 'Date pending'
    : closed && urgencyOf(deadlineDate) !== 'none' ? 'Deadline passed'
    : relativeDeadline(deadlineDate);

  return (
    <Badge variant={VARIANTS[urgency]} className="gap-1">
      <CalendarClock className="size-3" />
      {label}
    </Badge>
  );
}
