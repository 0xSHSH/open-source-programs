import { StatTile } from '@/components/shared/stat-tile';
import type { ProgramStats } from '@/lib/programs';

export function StatsSection({
  stats,
  resourceCount,
  checklistCount,
}: {
  stats: ProgramStats;
  resourceCount: number;
  checklistCount: number;
}) {
  const tiles = [
    { value: String(stats.total), label: 'Programs tracked', hint: 'Mentorships, internships, fellowships and events' },
    { value: String(stats.paid), label: 'Paid opportunities', hint: 'Up to $' + stats.maxStipend.toLocaleString('en-US') + ' per contributor' },
    { value: String(stats.organizations), label: 'Organizations', hint: 'From Google and the Linux Foundation to KDE' },
    { value: String(resourceCount), label: 'Curated resources', hint: 'Across 23 topics, all actively maintained' },
    { value: String(stats.beginnerFriendly), label: 'Beginner friendly', hint: 'No prior contributions required' },
    { value: String(checklistCount), label: 'Roadmap steps', hint: 'Beginner through maintainer' },
  ];

  return (
    <section aria-labelledby="stats-heading" className="flex flex-col gap-5">
      <h2 id="stats-heading" className="sr-only">
        Directory statistics
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {tiles.map((tile) => (
          <StatTile key={tile.label} {...tile} />
        ))}
      </div>
    </section>
  );
}
