import { TimelineView } from '@/components/timeline/timeline-view';
import { PageHeader } from '@/components/shared/page-header';
import { StatTile } from '@/components/shared/stat-tile';
import { getAllPrograms, getTimelineEntries, getTimelineYears } from '@/lib/programs';
import { buildMetadata } from '@/lib/seo';
import { daysUntil } from '@/utils/date';

export const metadata = buildMetadata({
  title: 'Open source program timeline',
  description:
    'An interactive timeline of every open source program deadline, announcement and cohort start across 2026 and 2027.',
  path: '/timeline',
  keywords: ['gsoc timeline', 'outreachy deadline', 'open source deadlines 2027'],
});

export default function TimelinePage() {
  const today = new Date().toISOString().slice(0, 10);
  const entries = getTimelineEntries();
  const years = getTimelineYears();
  const programs = getAllPrograms();

  const upcoming = entries.filter((entry) => daysUntil(entry.date) >= 0);
  const nextDeadline = upcoming.find(
    (entry) => entry.confirmed && entry.type === 'application_close' &&
      programs.some((p) => p.id === entry.programId && p.status !== 'closed'),
  );

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Calendar"
        title="Deadline timeline"
        description="Switch years, filter to the programs you care about, and click any event to jump straight to the program. Expected dates are clearly separated from confirmed ones."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile value={String(entries.length)} label="Tracked events" />
          <StatTile value={String(upcoming.length)} label="Still ahead" hint={'From ' + today} />
          <StatTile value={String(years.length)} label="Years covered" />
          <StatTile
            value={nextDeadline ? String(daysUntil(nextDeadline.date)) + 'd' : '-'}
            label="Next deadline"
            hint={nextDeadline ? nextDeadline.programTitle : undefined}
          />
        </div>
      </PageHeader>

      <TimelineView
        entries={entries}
        years={years}
        currentYear={today.slice(0, 4)}
        programOptions={programs.map((program) => ({ id: program.id, title: program.title }))}
      />
    </div>
  );
}
