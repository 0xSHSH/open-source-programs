'use client';

import { SlidersHorizontal, X } from 'lucide-react';
import { FilterChip } from '@/components/shared/filter-chip';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { DIFFICULTIES, PROGRAM_CATEGORIES, PROGRAM_STATUSES, SORT_OPTIONS } from '@/constants';
import type { Difficulty, ProgramFilters as Filters, ProgramStatus, SortKey } from '@/types';

interface ProgramFiltersProps {
  filters: Filters;
  categoryCounts: Record<string, number>;
  technologies: Array<{ name: string; count: number }>;
  activeCount: number;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

export function ProgramFiltersPanel({
  filters,
  categoryCounts,
  technologies,
  activeCount,
  onChange,
  onReset,
}: ProgramFiltersProps) {
  function toggleIn<T extends string>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value];
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <SlidersHorizontal className="size-4" />
          Filters
          {activeCount > 0 ? <Badge variant="brand">{activeCount}</Badge> : null}
        </h2>
        {activeCount > 0 ? (
          <Button variant="ghost" size="sm" onClick={onReset}>
            <X className="size-3.5" />
            Clear
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        <Label htmlFor="sort-select" className="mono-label text-muted-foreground">
          Sort by
        </Label>
        <Select value={filters.sort} onValueChange={(value) => onChange({ sort: value as SortKey, page: 1 })}>
          <SelectTrigger id="sort-select">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <fieldset className="flex flex-col gap-3">
        <legend className="mono-label text-muted-foreground mb-1">Quick filters</legend>
        <ToggleRow
          id="paid-only"
          label="Paid only"
          hint="Programs with a stipend"
          checked={filters.paidOnly}
          onChange={(checked) => onChange({ paidOnly: checked, page: 1 })}
        />
        <ToggleRow
          id="beginner-only"
          label="Beginner friendly"
          hint="No prior contributions needed"
          checked={filters.beginnerOnly}
          onChange={(checked) => onChange({ beginnerOnly: checked, page: 1 })}
        />
        <ToggleRow
          id="remote-only"
          label="Fully remote"
          hint="No relocation required"
          checked={filters.remoteOnly}
          onChange={(checked) => onChange({ remoteOnly: checked, page: 1 })}
        />
        <ToggleRow
          id="worldwide-only"
          label="Open worldwide"
          hint="No country restrictions"
          checked={filters.worldwideOnly}
          onChange={(checked) => onChange({ worldwideOnly: checked, page: 1 })}
        />
      </fieldset>

      <Separator />

      <fieldset className="flex flex-col gap-3">
        <legend className="mono-label text-muted-foreground mb-1">Status</legend>
        <div className="flex flex-wrap gap-2">
          {PROGRAM_STATUSES.map((status) => (
            <FilterChip
              key={status.id}
              label={status.label}
              active={filters.status.includes(status.id)}
              onToggle={() =>
                onChange({ status: toggleIn<ProgramStatus>(filters.status, status.id), page: 1 })
              }
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mono-label text-muted-foreground mb-1">Difficulty</legend>
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map((difficulty) => (
            <FilterChip
              key={difficulty.id}
              label={difficulty.label}
              active={filters.difficulty.includes(difficulty.id)}
              onToggle={() =>
                onChange({ difficulty: toggleIn<Difficulty>(filters.difficulty, difficulty.id), page: 1 })
              }
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mono-label text-muted-foreground mb-1">Categories</legend>
        <div className="scrollbar-slim flex max-h-56 flex-wrap gap-2 overflow-y-auto pr-1">
          {PROGRAM_CATEGORIES.filter((category) => categoryCounts[category.id]).map((category) => (
            <FilterChip
              key={category.id}
              label={category.label}
              count={categoryCounts[category.id]}
              active={filters.categories.includes(category.id)}
              onToggle={() => onChange({ categories: toggleIn(filters.categories, category.id), page: 1 })}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mono-label text-muted-foreground mb-1">Technology</legend>
        <div className="scrollbar-slim flex max-h-48 flex-wrap gap-2 overflow-y-auto pr-1">
          {technologies.slice(0, 18).map((tech) => (
            <FilterChip
              key={tech.name}
              label={tech.name}
              count={tech.count}
              active={filters.technologies.includes(tech.name)}
              onToggle={() => onChange({ technologies: toggleIn(filters.technologies, tech.name), page: 1 })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function ToggleRow({
  id,
  label,
  hint,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex flex-col gap-0.5">
        <Label htmlFor={id} className="text-sm">
          {label}
        </Label>
        <span className="text-muted-foreground text-xs">{hint}</span>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
