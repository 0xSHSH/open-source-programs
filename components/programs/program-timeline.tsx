import { CalendarDays, CircleDot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { ProgramEvent } from '@/types';
import { daysUntil, formatDate, sortEvents } from '@/utils/date';

const TYPE_LABELS: Record<ProgramEvent['type'], string> = {
  application_open: 'Applications open',
  application_close: 'Applications close',
  announcement: 'Announcement',
  program_start: 'Program starts',
  program_end: 'Program ends',
  other: 'Milestone',
};

export function ProgramTimeline({ events }: { events: ProgramEvent[] }) {
  if (!events.length) return <p>Check the organizer’s site for the next schedule.</p>;
  const sorted = sortEvents(events);

  return (
    <ol className="relative flex flex-col gap-4 border-l pl-6">
      {sorted.map((event) => {
        const days = daysUntil(event.date);
        const past = days < 0;
        return (
          <li key={event.id} className="relative">
            <span
              className={
                'absolute top-1 -left-[1.6875rem] grid size-4 place-items-center rounded-full border ' +
                (past ? 'bg-muted text-muted-foreground' : 'bg-brand-soft text-brand border-brand/40')
              }
            >
              <CircleDot className="size-2.5" />
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className={'text-sm font-medium ' + (past ? 'text-muted-foreground' : '')}>{event.label}</span>
              {!event.confirmed ? <Badge variant="warning">Expected</Badge> : null}
              {!past && days <= 30 ? <Badge variant="danger">In {days} days</Badge> : null}
            </div>
            <p className="text-muted-foreground mt-0.5 flex items-center gap-1.5 text-xs">
              <CalendarDays className="size-3" />
              {formatDate(event.date)} &middot; {TYPE_LABELS[event.type]}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
