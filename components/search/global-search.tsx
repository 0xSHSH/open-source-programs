'use client';

import { ArrowUpRight, Building2, BookOpen, FileText, Map as MapIcon, Rocket, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { EmptyState } from '@/components/shared/empty-state';
import { FilterChip } from '@/components/shared/filter-chip';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { SEARCH_KIND_LABELS, searchAll } from '@/lib/search';
import type { SearchKind } from '@/types';

const KIND_ICONS: Record<SearchKind, typeof Rocket> = {
  program: Rocket,
  resource: BookOpen,
  roadmap: MapIcon,
  article: FileText,
  organization: Building2,
};

const KINDS: SearchKind[] = ['program', 'resource', 'roadmap', 'article', 'organization'];

const SUGGESTIONS = ['gsoc', 'stipend', 'kubernetes', 'python', 'beginner', 'rag', 'mcp', 'linux kernel'];

export function GlobalSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [kinds, setKinds] = useState<SearchKind[]>([]);
  const debounced = useDebouncedValue(query, 200);

  useEffect(() => {
    const params = new URLSearchParams();
    if (debounced) params.set('q', debounced);
    router.replace(params.toString() ? '/search?' + params.toString() : '/search', { scroll: false });
  }, [debounced, router]);

  const results = useMemo(() => searchAll(debounced, kinds, 60), [debounced, kinds]);

  const counts = useMemo(() => {
    const all = searchAll(debounced, [], 200);
    return KINDS.reduce<Record<SearchKind, number>>(
      (acc, kind) => {
        acc[kind] = all.filter((result) => result.kind === kind).length;
        return acc;
      },
      { program: 0, resource: 0, roadmap: 0, article: 0, organization: 0 },
    );
  }, [debounced]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search everything: programs, resources, roadmap stages, articles, organizations"
            aria-label="Global search"
            className="h-12 pl-9 text-base"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 rounded p-1"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {KINDS.map((kind) => (
            <FilterChip
              key={kind}
              label={SEARCH_KIND_LABELS[kind]}
              count={counts[kind]}
              active={kinds.includes(kind)}
              onToggle={() =>
                setKinds((current) =>
                  current.includes(kind) ? current.filter((entry) => entry !== kind) : [...current, kind],
                )
              }
            />
          ))}
        </div>

        {!query ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground text-xs">Try:</span>
            {SUGGESTIONS.map((suggestion) => (
              <Button key={suggestion} variant="outline" size="sm" onClick={() => setQuery(suggestion)}>
                {suggestion}
              </Button>
            ))}
          </div>
        ) : null}
      </div>

      <p className="text-muted-foreground text-sm" aria-live="polite">
        <span className="text-foreground font-medium tabular-nums">{results.length}</span> results
        {debounced ? ' for "' + debounced + '"' : ' across the whole directory'}
      </p>

      {results.length === 0 ? (
        <EmptyState
          title="Nothing matched that search"
          description="Fuzzy matching is already quite forgiving, so try a shorter term, a technology name, or browse the programs directory."
          action={
            <Button asChild variant="brand" size="sm">
              <Link href="/programs">Browse programs</Link>
            </Button>
          }
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {results.map((result) => {
            const Icon = KIND_ICONS[result.kind];
            const external = result.href.startsWith('http');
            return (
              <li key={result.id}>
                <Card className="hover:border-brand/40 p-0 transition-colors">
                  <Link
                    href={result.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-3 p-4"
                  >
                    <span className="bg-muted text-brand mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg">
                      <Icon className="size-4" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">{result.title}</span>
                        <Badge variant="muted">{SEARCH_KIND_LABELS[result.kind]}</Badge>
                      </span>
                      <span className="text-muted-foreground text-xs">{result.subtitle}</span>
                      <span className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
                        {result.description}
                      </span>
                    </span>
                    {external ? <ArrowUpRight className="text-muted-foreground size-4 shrink-0" /> : null}
                  </Link>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
