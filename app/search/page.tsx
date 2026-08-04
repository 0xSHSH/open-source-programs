import { Suspense } from 'react';
import { GlobalSearch } from '@/components/search/global-search';
import { PageHeader } from '@/components/shared/page-header';
import { Skeleton } from '@/components/ui/skeleton';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Search everything',
  description:
    'One fuzzy search across every open source program, learning resource, roadmap stage, article and organization in the directory.',
  path: '/search',
});

export default function SearchPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Global search"
        title="Search everything"
        description="Fuzzy, typo tolerant search across programs, resources, roadmap stages, articles and organizations. Press Cmd K anywhere on the site for the same index in a command palette."
      />
      <Suspense fallback={<SearchSkeleton />}>
        <GlobalSearch />
      </Suspense>
    </div>
  );
}

function SearchSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <Skeleton className="h-12 w-full" />
      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-8 w-24 rounded-full" />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-24 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
