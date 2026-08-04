'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coins,
  Filter,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { EmptyState } from '@/components/shared/empty-state';
import { FilterChip } from '@/components/shared/filter-chip';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import type { TimelineEntry } from '@/lib/programs';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/use-media-query';
import { daysUntil, formatDate, formatMonth, monthKey } from '@/utils/date';

const TYPE_META = {
  application_open: { label: 'Applications open', tone: 'success' as const },
  application_close: { label: 'Deadline', tone: 'danger' as const },
  announcement: { label: 'Announcement', tone: 'brand' as const },
  program_start: { label: 'Program starts', tone: 'default' as const },
  program_end: { label: 'Program ends', tone: 'muted' as const },
  other: { label: 'Milestone', tone: 'outline' as const },
};

interface TimelineViewProps {
  entries: TimelineEntry[];
  years: string[];
  currentYear: string;
  programOptions: Array<{ id: string; title: string }>;
}

export function TimelineView({ entries, years, currentYear, programOptions }: TimelineViewProps) {
  const [year, setYear] = useState(years.includes(currentYear) ? currentYear : (years[0] ?? currentYear));
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>([]);
  const [deadlinesOnly, setDeadlinesOnly] = useState(false);
  const [confirmedOnly, setConfirmedOnly] = useState(false);
  const [active, setActive] = useState<TimelineEntry | null>(null);
  const reduced = usePrefersReducedMotion();

  const visible = useMemo(
    () =>
      entries.filter((entry) => {
        if (entry.date.slice(0, 4) !== year) return false;
        if (selectedPrograms.length && !selectedPrograms.includes(entry.programId)) return false;
        if (deadlinesOnly && entry.type !== 'application_close') return false;
        if (confirmedOnly && !entry.confirmed) return false;
        return true;
      }),
    [entries, year, selectedPrograms, deadlinesOnly, confirmedOnly],
  );

  const months = useMemo(() => {
    const map = new Map<string, TimelineEntry[]>();
    for (const entry of visible) {
      const key = monthKey(entry.date);
      map.set(key, [...(map.get(key) ?? []), entry]);
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [visible]);

  const yearIndex = years.indexOf(year);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-xl border p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Previous year"
              disabled={yearIndex <= 0}
              onClick={() => setYear(years[yearIndex - 1] ?? year)}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <div className="flex items-center gap-1">
              {years.map((option) => (
                <Button
                  key={option}
                  variant={option === year ? 'brand' : 'ghost'}
                  size="sm"
                  onClick={() => setYear(option)}
                  aria-current={option === year ? 'true' : undefined}
                  className="tabular-nums"
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Next year"
              disabled={yearIndex >= years.length - 1}
              onClick={() => setYear(years[yearIndex + 1] ?? year)}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>

          <Badge variant="muted" className="gap-1">
            <CalendarDays className="size-3" />
            {visible.length} events
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch id="deadlines-only" checked={deadlinesOnly} onCheckedChange={setDeadlinesOnly} />
            <Label htmlFor="deadlines-only" className="text-sm">
              Deadlines only
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="confirmed-only" checked={confirmedOnly} onCheckedChange={setConfirmedOnly} />
            <Label htmlFor="confirmed-only" className="text-sm">
              Confirmed dates only
            </Label>
          </div>
          {selectedPrograms.length > 0 ? (
            <Button variant="ghost" size="sm" onClick={() => setSelectedPrograms([])}>
              Clear program filter ({selectedPrograms.length})
            </Button>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <span className="mono-label text-muted-foreground flex items-center gap-1.5">
            <Filter className="size-3" />
            Filter by program
          </span>
          <div className="scrollbar-slim flex max-h-32 flex-wrap gap-2 overflow-y-auto pr-1">
            {programOptions.map((program) => (
              <FilterChip
                key={program.id}
                label={program.title}
                active={selectedPrograms.includes(program.id)}
                onToggle={() =>
                  setSelectedPrograms((current) =>
                    current.includes(program.id)
                      ? current.filter((entry) => entry !== program.id)
                      : [...current, program.id],
                  )
                }
              />
            ))}
          </div>
        </div>
      </div>

      {months.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="Nothing scheduled with those filters"
          description="Switch the year or clear a filter to see the rest of the calendar."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedPrograms([]);
                setDeadlinesOnly(false);
                setConfirmedOnly(false);
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={year + String(deadlinesOnly) + String(confirmedOnly) + selectedPrograms.join(',')}
            initial={reduced ? undefined : { opacity: 0, y: 8 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-8"
          >
            {months.map(([key, monthEntries]) => (
              <section key={key} className="flex flex-col gap-3" aria-labelledby={'month-' + key}>
                <div className="flex items-center gap-3">
                  <h3 id={'month-' + key} className="text-sm font-semibold tracking-tight">
                    {formatMonth(key)}
                  </h3>
                  <span className="bg-border h-px flex-1" />
                  <span className="text-muted-foreground text-xs tabular-nums">{monthEntries.length}</span>
                </div>

                <ul className="flex flex-col gap-2">
                  {monthEntries.map((entry) => {
                    const days = daysUntil(entry.date);
                    const past = days < 0;
                    const meta = TYPE_META[entry.type];
                    return (
                      <li key={entry.programId + entry.id}>
                        <Card
                          role="button"
                          tabIndex={0}
                          onClick={() => setActive(entry)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              setActive(entry);
                            }
                          }}
                          className={cn(
                            'hover:border-brand/40 focus-visible:ring-ring/40 cursor-pointer flex-row items-center gap-4 p-3.5 transition-colors focus-visible:ring-[3px] focus-visible:outline-none',
                            past && 'opacity-60',
                          )}
                        >
                          <div className="flex w-14 shrink-0 flex-col items-center">
                            <span className="text-lg leading-none font-semibold tabular-nums">
                              {entry.date.slice(8, 10)}
                            </span>
                            <span className="mono-label text-muted-foreground">
                              {formatDate(entry.date, { month: 'short', day: undefined, year: undefined })}
                            </span>
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="truncate text-sm font-medium">{entry.programTitle}</span>
                              {entry.paid ? (
                                <Coins className="text-brand size-3.5 shrink-0" aria-label="Paid program" />
                              ) : null}
                            </div>
                            <span className="text-muted-foreground truncate text-xs">{entry.label}</span>
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-1">
                            <Badge variant={meta.tone}>{meta.label}</Badge>
                            {past ? (
                              <span className="text-muted-foreground flex items-center gap-1 text-[0.6875rem]">
                                <CheckCircle2 className="size-3" />
                                Passed
                              </span>
                            ) : (
                              <span className="text-muted-foreground text-[0.6875rem] tabular-nums">
                                in {days} days
                              </span>
                            )}
                          </div>
                        </Card>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent>
          {active ? (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={TYPE_META[active.type].tone}>{TYPE_META[active.type].label}</Badge>
                  {!active.confirmed ? <Badge variant="warning">Expected date</Badge> : null}
                </div>
                <DialogTitle>{active.programTitle}</DialogTitle>
                <DialogDescription>
                  {active.label} &middot; {formatDate(active.date)}
                </DialogDescription>
              </DialogHeader>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="mono-label text-muted-foreground">Organization</dt>
                  <dd className="mt-0.5 font-medium">{active.organization}</dd>
                </div>
                <div>
                  <dt className="mono-label text-muted-foreground">Compensation</dt>
                  <dd className="mt-0.5 font-medium">{active.paid ? 'Paid stipend' : 'Unpaid'}</dd>
                </div>
              </dl>

              <DialogFooter>
                <Button asChild variant="brand" size="sm">
                  <Link href={'/programs/' + active.programId}>
                    Open program
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
