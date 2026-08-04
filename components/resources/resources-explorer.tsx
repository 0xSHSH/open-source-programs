'use client';

import { BookOpen, Search, Star, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ResourceCard } from '@/components/resources/resource-card';
import { EmptyState } from '@/components/shared/empty-state';
import { FilterChip } from '@/components/shared/filter-chip';
import { CategoryIcon } from '@/components/shared/icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { DIFFICULTIES, RESOURCE_CATEGORIES, RESOURCE_GROUPS, RESOURCE_TYPES } from '@/constants';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useFavouriteResources } from '@/hooks/use-bookmarks';
import { cn } from '@/lib/utils';
import type { Difficulty, Resource, ResourceType } from '@/types';

interface ResourcesExplorerProps {
  resources: Resource[];
  counts: Record<string, number>;
  initialQuery?: string;
  initialCategory?: string;
  initialType?: ResourceType;
}

export function ResourcesExplorer({
  resources,
  counts,
  initialQuery = '',
  initialCategory,
  initialType,
}: ResourcesExplorerProps) {
  const [queryInput, setQueryInput] = useState(initialQuery);
  const query = useDebouncedValue(queryInput, 200);
  const [categories, setCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [types, setTypes] = useState<ResourceType[]>(initialType ? [initialType] : []);
  const [difficulty, setDifficulty] = useState<Difficulty[]>([]);
  const [freeOnly, setFreeOnly] = useState(false);
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  const { favourites, hydrated } = useFavouriteResources();

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return resources
      .filter((resource) => {
        if (categories.length && !categories.includes(resource.category)) return false;
        if (types.length && !types.includes(resource.type)) return false;
        if (difficulty.length && !difficulty.includes(resource.difficulty)) return false;
        if (freeOnly && !resource.free) return false;
        if (favouritesOnly && !favourites.includes(resource.id)) return false;
        if (!term) return true;
        const haystack = [
          resource.title,
          resource.description,
          resource.why,
          resource.author,
          resource.category,
          ...resource.tags,
        ]
          .join(' ')
          .toLowerCase();
        return term.split(/\s+/).every((part) => haystack.includes(part));
      })
      .sort((a, b) => b.rating - a.rating || a.title.localeCompare(b.title));
  }, [resources, query, categories, types, difficulty, freeOnly, favouritesOnly, favourites]);

  const activeFilters = categories.length + types.length + difficulty.length + Number(freeOnly) + Number(favouritesOnly);

  function reset() {
    setQueryInput('');
    setCategories([]);
    setTypes([]);
    setDifficulty([]);
    setFreeOnly(false);
    setFavouritesOnly(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-xl border p-4 sm:p-5">
        <div className="relative">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            value={queryInput}
            onChange={(event) => setQueryInput(event.target.value)}
            placeholder="Search 85+ resources by topic, author or tag..."
            aria-label="Search resources"
            className="pl-9"
          />
          {queryInput ? (
            <button
              type="button"
              onClick={() => setQueryInput('')}
              aria-label="Clear resource search"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-col gap-3">
          {RESOURCE_GROUPS.map((group) => (
            <div key={group} className="flex flex-wrap items-center gap-2">
              <span className="mono-label text-muted-foreground w-full sm:w-24">{group}</span>
              {RESOURCE_CATEGORIES.filter((category) => category.group === group).map((category) => {
                const active = categories.includes(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="switch"
                    aria-checked={active}
                    onClick={() =>
                      setCategories((current) =>
                        current.includes(category.id)
                          ? current.filter((entry) => entry !== category.id)
                          : [...current, category.id],
                      )
                    }
                    className={cn(
                      'flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors',
                      active
                        ? 'border-brand/40 bg-brand-soft text-brand'
                        : 'text-muted-foreground hover:border-brand/30 hover:text-foreground',
                    )}
                  >
                    <CategoryIcon name={category.icon} className="size-3.5" />
                    {category.label}
                    <span className="text-xs tabular-nums opacity-70">{counts[category.id] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t pt-4">
          {RESOURCE_TYPES.map((type) => (
            <FilterChip
              key={type.id}
              label={type.label}
              active={types.includes(type.id)}
              onToggle={() =>
                setTypes((current) =>
                  current.includes(type.id) ? current.filter((entry) => entry !== type.id) : [...current, type.id],
                )
              }
            />
          ))}
          <span className="bg-border mx-1 hidden h-6 w-px sm:block" />
          {DIFFICULTIES.map((level) => (
            <FilterChip
              key={level.id}
              label={level.label}
              active={difficulty.includes(level.id)}
              onToggle={() =>
                setDifficulty((current) =>
                  current.includes(level.id)
                    ? current.filter((entry) => entry !== level.id)
                    : [...current, level.id],
                )
              }
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 border-t pt-4">
          <div className="flex items-center gap-2">
            <Switch id="free-only" checked={freeOnly} onCheckedChange={setFreeOnly} />
            <Label htmlFor="free-only" className="text-sm">
              Free only
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              id="favourites-only"
              checked={favouritesOnly}
              onCheckedChange={setFavouritesOnly}
              disabled={!hydrated || favourites.length === 0}
            />
            <Label htmlFor="favourites-only" className="text-sm">
              <Star className="size-3.5" />
              Favourites {hydrated && favourites.length > 0 ? '(' + favourites.length + ')' : ''}
            </Label>
          </div>
          {activeFilters > 0 ? (
            <Button variant="ghost" size="sm" onClick={reset} className="ml-auto">
              <X className="size-3.5" />
              Clear {activeFilters} filters
            </Button>
          ) : null}
        </div>
      </div>

      <div className="text-muted-foreground flex items-center justify-between text-sm">
        <p aria-live="polite">
          <span className="text-foreground font-medium tabular-nums">{filtered.length}</span>{' '}
          {filtered.length === 1 ? 'resource' : 'resources'}
        </p>
        {query ? <Badge variant="muted">Query: {query}</Badge> : null}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No resources match yet"
          description="Every resource here is hand checked, so the list is deliberately tight. Try a different topic or clear your filters."
          action={
            <Button variant="brand" size="sm" onClick={reset}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="card-grid">
          {filtered.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}
