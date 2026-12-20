import { ProgramsExplorer } from '@/components/programs/programs-explorer';
import { PageHeader } from '@/components/shared/page-header';
import { StatTile } from '@/components/shared/stat-tile';
import { DEFAULT_PER_PAGE } from '@/constants';
import {
  filterPrograms,
  getAllTechnologies,
  getCategoryCounts,
  getProgramStats,
} from '@/lib/programs';
import { buildMetadata } from '@/lib/seo';
import type { Difficulty, ProgramStatus, SortKey } from '@/types';

export const metadata = buildMetadata({
  title: 'All open source programs',
  description:
    'Search and filter open source mentorships, internships, grants and fellowships by stipend, difficulty, technology, status and deadline.',
  path: '/programs',
  keywords: ['paid open source programs', 'open source mentorship list'],
});

interface ProgramsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProgramsPage({ searchParams }: ProgramsPageProps) {
  const params = await searchParams;

  const initialFilters = {
    query: single(params.q) ?? '',
    categories: single(params.category) ? [single(params.category) as string] : [],
    status: single(params.status) ? [single(params.status) as ProgramStatus] : [],
    difficulty: single(params.difficulty) ? [single(params.difficulty) as Difficulty] : [],
    paidOnly: single(params.paid) === 'true',
    beginnerOnly: single(params.beginner) === 'true',
    remoteOnly: single(params.remote) === 'true',
    worldwideOnly: single(params.worldwide) === 'true',
    technologies: single(params.tech) ? [single(params.tech) as string] : [],
    sort: (single(params.sort) as SortKey | undefined) ?? ('relevance' as SortKey),
    page: 1,
    perPage: DEFAULT_PER_PAGE,
  };

  const initialData = filterPrograms(initialFilters);
  const stats = getProgramStats();

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Directory"
        title="Open source programs"
        description="Mentorships, internships, fellowships and events with real stipends and verified deadlines. Filters update instantly and every result links to the official application page."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile value={String(stats.total)} label="Programs" />
          <StatTile value={String(stats.paid)} label="Paid" />
          <StatTile value={String(stats.openNow)} label="Open now" />
          <StatTile value={String(stats.organizations)} label="Organizations" />
        </div>
      </PageHeader>

      <ProgramsExplorer
        initialData={initialData}
        initialFilters={initialFilters}
        categoryCounts={getCategoryCounts()}
        technologies={getAllTechnologies()}
      />
    </div>
  );
}
