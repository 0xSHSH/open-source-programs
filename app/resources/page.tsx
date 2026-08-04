import { ResourcesExplorer } from '@/components/resources/resources-explorer';
import { PageHeader } from '@/components/shared/page-header';
import { StatTile } from '@/components/shared/stat-tile';
import { getAllResources, getResourceCategoryCounts, getResourceStats } from '@/lib/resources';
import { buildMetadata } from '@/lib/seo';
import type { ResourceType } from '@/types';

export const metadata = buildMetadata({
  title: 'Open source learning resources',
  description:
    '85 hand checked resources across Git, Linux, Python, TypeScript, React, Kubernetes, AI engineering, RAG, MCP and more. Only actively maintained material.',
  path: '/resources',
  keywords: ['learn open source', 'best programming resources 2026', 'free developer courses'],
});

interface ResourcesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ResourcesPage({ searchParams }: ResourcesPageProps) {
  const params = await searchParams;
  const stats = getResourceStats();

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Learning hub"
        title="Resources that are actually maintained"
        description="Every entry is an official documentation set, a current course or a living repository. Nothing abandoned, nothing padded out, and each one explains why it earned its place."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile value={String(stats.total)} label="Resources" />
          <StatTile value={String(stats.categories)} label="Topics" />
          <StatTile value={String(stats.free)} label="Free to use" />
          <StatTile value={stats.averageRating.toFixed(1)} label="Average rating" />
        </div>
      </PageHeader>

      <ResourcesExplorer
        resources={getAllResources()}
        counts={getResourceCategoryCounts()}
        initialQuery={single(params.q) ?? ''}
        initialCategory={single(params.category)}
        initialType={single(params.type) as ResourceType | undefined}
      />
    </div>
  );
}
