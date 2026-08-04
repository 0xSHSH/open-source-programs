'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Filter, Rocket, Search, X } from 'lucide-react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { ProgramCard } from '@/components/programs/program-card';
import { ProgramGridSkeleton } from '@/components/programs/program-card-skeleton';
import { ProgramFiltersPanel } from '@/components/programs/program-filters';
import { EmptyState } from '@/components/shared/empty-state';
import { Pagination } from '@/components/shared/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DEFAULT_PER_PAGE, PER_PAGE_OPTIONS } from '@/constants';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Paginated, Program, ProgramFilters } from '@/types';
import { pluralize } from '@/utils/format';

const INITIAL_FILTERS: ProgramFilters = {
  query: '',
  categories: [],
  status: [],
  difficulty: [],
  paidOnly: false,
  beginnerOnly: false,
  remoteOnly: false,
  worldwideOnly: false,
  technologies: [],
  sort: 'relevance',
  page: 1,
  perPage: DEFAULT_PER_PAGE,
};

function toSearchParams(filters: ProgramFilters) {
  const params = new URLSearchParams();
  if (filters.query) params.set('q', filters.query);
  if (filters.categories.length) params.set('categories', filters.categories.join(','));
  if (filters.status.length) params.set('status', filters.status.join(','));
  if (filters.difficulty.length) params.set('difficulty', filters.difficulty.join(','));
  if (filters.technologies.length) params.set('technologies', filters.technologies.join(','));
  if (filters.paidOnly) params.set('paid', 'true');
  if (filters.beginnerOnly) params.set('beginner', 'true');
  if (filters.remoteOnly) params.set('remote', 'true');
  if (filters.worldwideOnly) params.set('worldwide', 'true');
  params.set('sort', filters.sort);
  params.set('page', String(filters.page));
  params.set('perPage', String(filters.perPage));
  return params;
}

function countActive(filters: ProgramFilters) {
  return (
    filters.categories.length +
    filters.status.length +
    filters.difficulty.length +
    filters.technologies.length +
    Number(filters.paidOnly) +
    Number(filters.beginnerOnly) +
    Number(filters.remoteOnly) +
    Number(filters.worldwideOnly)
  );
}

interface ProgramsExplorerProps {
  initialData: Paginated<Program>;
  initialFilters?: Partial<ProgramFilters>;
  categoryCounts: Record<string, number>;
  technologies: Array<{ name: string; count: number }>;
}

export function ProgramsExplorer({
  initialData,
  initialFilters,
  categoryCounts,
  technologies,
}: ProgramsExplorerProps) {
  const [filters, setFilters] = useState<ProgramFilters>({ ...INITIAL_FILTERS, ...initialFilters });
  const [queryInput, setQueryInput] = useState(filters.query);
  const debouncedQuery = useDebouncedValue(queryInput, 250);
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const [lastQuery, setLastQuery] = useState(debouncedQuery);

  // Fold the debounced search term into the filter state during render so the
  // query never lags a frame behind the input.
  if (lastQuery !== debouncedQuery) {
    setLastQuery(debouncedQuery);
    setFilters((current) => ({ ...current, query: debouncedQuery, page: 1 }));
  }

  const params = useMemo(() => toSearchParams(filters), [filters]);

  const { data, isPending, isPlaceholderData, isError, refetch } = useQuery({
    queryKey: ['programs', params.toString()],
    queryFn: async ({ signal }) => {
      const response = await fetch('/api/programs?' + params.toString(), { signal });
      if (!response.ok) throw new Error('Unable to load programs');
      return (await response.json()) as Paginated<Program>;
    },
    placeholderData: keepPreviousData,
    initialData: params.toString() === toSearchParams({ ...INITIAL_FILTERS, ...initialFilters }).toString() ? initialData : undefined,
  });

  const update = useCallback((patch: Partial<ProgramFilters>) => {
    setFilters((current) => ({ ...current, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setQueryInput('');
  }, []);

  const activeCount = countActive(filters);
  const showSkeleton = isPending && !data;

  const filterPanel = (
    <ProgramFiltersPanel
      filters={filters}
      categoryCounts={categoryCounts}
      technologies={technologies}
      activeCount={activeCount}
      onChange={update}
      onReset={reset}
    />
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 scrollbar-slim">{filterPanel}</div>
      </aside>

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              ref={searchRef}
              value={queryInput}
              onChange={(event) => setQueryInput(event.target.value)}
              placeholder="Search programs, organizations, technologies..."
              aria-label="Search programs"
              className="pl-9"
            />
            {queryInput ? (
              <button
                type="button"
                onClick={() => setQueryInput('')}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1"
              >
                <X className="size-3.5" />
              </button>
            ) : null}
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <Filter className="size-4" />
                Filters
                {activeCount > 0 ? <span className="text-brand tabular-nums">({activeCount})</span> : null}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto scrollbar-slim">
              <SheetTitle className="text-sm font-semibold">Filter programs</SheetTitle>
              {filterPanel}
            </SheetContent>
          </Sheet>
        </div>

        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 text-sm">
          <p aria-live="polite">
            {data ? (
              <>
                <span className="text-foreground font-medium tabular-nums">{data.total}</span>{' '}
                {data.total === 1 ? 'program' : 'programs'}
                {filters.query ? ' matching "' + filters.query + '"' : ''}
              </>
            ) : (
              'Loading programs...'
            )}
          </p>
          <label className="flex items-center gap-2">
            <span className="sr-only">Programs per page</span>
            <span className="text-xs">Per page</span>
            <select
              value={filters.perPage}
              onChange={(event) => update({ perPage: Number(event.target.value), page: 1 })}
              className="border-input bg-background h-8 rounded-md border px-2 text-sm"
            >
              {PER_PAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div ref={resultsRef} className="scroll-mt-24">
          {isError ? (
            <EmptyState
              title="Could not load programs"
              description="The programs API did not respond. Check your connection and try again."
              action={
                <Button variant="outline" size="sm" onClick={() => void refetch()}>
                  Retry
                </Button>
              }
            />
          ) : showSkeleton ? (
            <ProgramGridSkeleton count={filters.perPage > 6 ? 6 : filters.perPage} />
          ) : data && data.items.length > 0 ? (
            <div
              className={
                'grid gap-4 transition-opacity md:grid-cols-2 ' + (isPlaceholderData ? 'opacity-60' : 'opacity-100')
              }
            >
              {data.items.map((program, index) => (
                <ProgramCard key={program.id} program={program} priority={index < 2} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Rocket}
              title="No programs match those filters"
              description="Try removing a filter, searching for a broader term, or browse every program from scratch."
              action={
                <Button variant="brand" size="sm" onClick={reset}>
                  Reset filters
                </Button>
              }
            />
          )}
        </div>

        {data ? (
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPageChange={(page) => {
              update({ page });
              resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="pt-2"
          />
        ) : null}

        {data && data.total > 0 ? (
          <p className="text-muted-foreground text-center text-xs">
            Showing {pluralize(data.items.length, 'program')} of {data.total} \u00b7 page {data.page} of{' '}
            {data.totalPages}
          </p>
        ) : null}
      </div>
    </div>
  );
}
