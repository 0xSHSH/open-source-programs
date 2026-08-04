import { CalendarClock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { relativeDeadline, urgencyOf } from '@/utils/date';

const VARIANTS = {
  critical: 'danger',
  soon: 'warning',
  later: 'muted',
  none: 'muted',
} as const;

export function DeadlinePill({ deadlineDate, fallback = 'Rolling' }: { deadlineDate: string | null; fallback?: string }) {
  const urgency = urgencyOf(deadlineDate);
  const label = deadlineDate ? relativeDeadline(deadlineDate) : fallback;

  return (
    <Badge variant={VARIANTS[urgency]} className="gap-1">
      <CalendarClock className="size-3" />
      {label}
    </Badge>
  );
}
