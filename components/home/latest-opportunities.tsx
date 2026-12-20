import { ArrowUpRight, Building2 } from 'lucide-react';
import Link from 'next/link';
import { DeadlinePill } from '@/components/shared/deadline-pill';
import { ProgramStatusBadge } from '@/components/shared/program-status-badge';
import { SectionHeading } from '@/components/shared/section-heading';
import { Card } from '@/components/ui/card';
import type { Program } from '@/types';
import { formatDate } from '@/utils/date';

export function LatestOpportunities({ programs }: { programs: Program[] }) {
  return (
    <section aria-labelledby="latest-heading" className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Closing soon"
        title="The next deadlines on the calendar"
        description="Sorted by how soon they close, so you always know what needs attention this week."
        action={{ href: '/timeline', label: 'Full timeline' }}
      />

      <Card className="divide-y overflow-hidden p-0">
        {programs.map((program) => (
          <Link
            key={program.id}
            href={'/programs/' + program.id}
            className="hover:bg-muted/60 group flex flex-col gap-2 p-4 transition-colors sm:flex-row sm:items-center sm:gap-4"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{program.title}</span>
                <ProgramStatusBadge status={program.status} />
              </div>
              <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
                <Building2 className="size-3.5" />
                {program.organization}
                <span aria-hidden>&middot;</span>
                {program.stipend}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <div className="flex flex-col items-start gap-1 sm:items-end">
                <DeadlinePill deadlineDate={program.deadlineDate} status={program.status} />
                {program.deadlineDate ? (
                  <span className="text-muted-foreground text-xs">{formatDate(program.deadlineDate)}</span>
                ) : null}
              </div>
              <ArrowUpRight className="text-muted-foreground group-hover:text-brand size-4 transition-colors" />
            </div>
          </Link>
        ))}
      </Card>
    </section>
  );
}
