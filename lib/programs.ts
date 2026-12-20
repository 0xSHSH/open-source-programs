import programsData from '@/data/programs.json';
import { DEFAULT_PER_PAGE } from '@/constants';
import type {
  Organization,
  Paginated,
  Program,
  ProgramEvent,
  ProgramFilters,
  SortKey,
} from '@/types';
import { daysUntil, sortEvents } from '@/utils/date';
import { difficultyOrder } from '@/utils/format';

import { withCurrentStatus } from '@/utils/program-status';

const programs = programsData as Program[];

export function getAllPrograms(): Program[] {
  const now = new Date();
  return programs.map((program) => withCurrentStatus(program, now));
}

export function getProgramById(id: string): Program | undefined {
  return getAllPrograms().find((program) => program.id === id);
}

export function getFeaturedPrograms(limit = 4): Program[] {
  return getAllPrograms()
    .filter((program) => program.featured)
    .sort((a, b) => b.stipendMax - a.stipendMax)
    .slice(0, limit);
}

export function getOpenPrograms(): Program[] {
  return getAllPrograms().filter((program) => program.status === 'open');
}

/** Programs with a real, future deadline, soonest first. */
export function getUpcomingDeadlines(limit = 5): Program[] {
  return getAllPrograms()
    .filter((program) => program.status !== 'closed' && program.deadlineDate && daysUntil(program.deadlineDate) >= 0)
    .sort((a, b) => (a.deadlineDate ?? '').localeCompare(b.deadlineDate ?? ''))
    .slice(0, limit);
}

export function getRelatedPrograms(program: Program, limit = 3): Program[] {
  return getAllPrograms()
    .filter((candidate) => candidate.id !== program.id)
    .map((candidate) => {
      const sharedCategories = candidate.categories.filter((category) =>
        program.categories.includes(category),
      ).length;
      const sharedTech = candidate.technologies.filter((tech) =>
        program.technologies.includes(tech),
      ).length;
      const sameOrg = candidate.organization === program.organization ? 2 : 0;
      return { candidate, score: sharedCategories * 2 + sharedTech + sameOrg };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.candidate.title.localeCompare(b.candidate.title))
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export interface ProgramStats {
  total: number;
  paid: number;
  openNow: number;
  beginnerFriendly: number;
  worldwide: number;
  organizations: number;
  technologies: number;
  maxStipend: number;
  totalStipendPool: number;
}

export function getProgramStats(): ProgramStats {
  const programs = getAllPrograms();
  const organizations = new Set(programs.map((program) => program.organization));
  const technologies = new Set(programs.flatMap((program) => program.technologies));
  return {
    total: programs.length,
    paid: programs.filter((program) => program.paid).length,
    openNow: programs.filter((program) => program.status === 'open').length,
    beginnerFriendly: programs.filter((program) => program.beginnerFriendly).length,
    worldwide: programs.filter((program) => program.worldwide).length,
    organizations: organizations.size,
    technologies: technologies.size,
    maxStipend: Math.max(...programs.map((program) => program.stipendMax)),
    totalStipendPool: programs.reduce((sum, program) => sum + program.stipendMax, 0),
  };
}

export function getAllTechnologies(): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const program of programs) {
    for (const tech of program.technologies) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const program of programs) {
    for (const category of program.categories) {
      counts[category] = (counts[category] ?? 0) + 1;
    }
  }
  return counts;
}

export function getOrganizations(): Organization[] {
  const map = new Map<string, Organization>();
  for (const program of programs) {
    const id = program.organization;
    const existing = map.get(id);
    if (existing) {
      existing.programCount += 1;
      existing.programs.push({ id: program.id, title: program.title });
      existing.technologies = [...new Set([...existing.technologies, ...program.technologies])];
      existing.paidPrograms += program.paid ? 1 : 0;
    } else {
      map.set(id, {
        id,
        name: program.organization,
        programCount: 1,
        programs: [{ id: program.id, title: program.title }],
        technologies: [...program.technologies],
        paidPrograms: program.paid ? 1 : 0,
      });
    }
  }
  return [...map.values()].sort((a, b) => b.programCount - a.programCount || a.name.localeCompare(b.name));
}

export interface TimelineEntry extends ProgramEvent {
  programId: string;
  programTitle: string;
  organization: string;
  paid: boolean;
  difficulty: Program['difficulty'];
  categories: string[];
}

export function getTimelineEntries(): TimelineEntry[] {
  const entries = programs.flatMap((program) =>
    program.events.map((event) => ({
      ...event,
      programId: program.id,
      programTitle: program.title,
      organization: program.organization,
      paid: program.paid,
      difficulty: program.difficulty,
      categories: program.categories,
    })),
  );
  return sortEvents(entries) as TimelineEntry[];
}

export function getTimelineYears(): string[] {
  return [...new Set(getTimelineEntries().map((entry) => entry.date.slice(0, 4)))].sort();
}

const DEFAULT_FILTERS: ProgramFilters = {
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

function matchesQuery(program: Program, query: string) {
  if (!query) return true;
  const haystack = [
    program.title,
    program.organization,
    program.description,
    program.eligibility,
    program.stipend,
    ...program.tags,
    ...program.categories,
    ...program.technologies,
  ]
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function sortPrograms(items: Program[], sort: SortKey): Program[] {
  const sorted = [...items];
  switch (sort) {
    case 'deadline':
      return sorted.sort((a, b) => {
        const aDays = a.status !== 'closed' && a.deadlineDate ? daysUntil(a.deadlineDate) : Number.POSITIVE_INFINITY;
        const bDays = b.status !== 'closed' && b.deadlineDate ? daysUntil(b.deadlineDate) : Number.POSITIVE_INFINITY;
        const aScore = aDays < 0 ? Number.POSITIVE_INFINITY - 1 : aDays;
        const bScore = bDays < 0 ? Number.POSITIVE_INFINITY - 1 : bDays;
        return aScore - bScore || a.title.localeCompare(b.title);
      });
    case 'stipend-desc':
      return sorted.sort((a, b) => b.stipendMax - a.stipendMax || a.title.localeCompare(b.title));
    case 'stipend-asc':
      return sorted.sort((a, b) => a.stipendMax - b.stipendMax || a.title.localeCompare(b.title));
    case 'title-asc':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'difficulty':
      return sorted.sort(
        (a, b) =>
          difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty] ||
          a.title.localeCompare(b.title),
      );
    case 'relevance':
    default:
      return sorted.sort((a, b) => {
        const statusWeight = { open: 0, upcoming: 1, rolling: 2, active: 3, closed: 4 } as const;
        return (
          Number(b.featured) - Number(a.featured) ||
          statusWeight[a.status] - statusWeight[b.status] ||
          b.stipendMax - a.stipendMax ||
          a.title.localeCompare(b.title)
        );
      });
  }
}

export function filterPrograms(partial: Partial<ProgramFilters> = {}): Paginated<Program> {
  const filters: ProgramFilters = { ...DEFAULT_FILTERS, ...partial };
  const filtered = getAllPrograms().filter((program) => {
    if (!matchesQuery(program, filters.query)) return false;
    if (filters.categories.length && !filters.categories.some((c) => program.categories.includes(c)))
      return false;
    if (filters.status.length && !filters.status.includes(program.status)) return false;
    if (filters.difficulty.length && !filters.difficulty.includes(program.difficulty)) return false;
    if (filters.paidOnly && !program.paid) return false;
    if (filters.beginnerOnly && !program.beginnerFriendly) return false;
    if (filters.remoteOnly && program.locationType !== 'remote') return false;
    if (filters.worldwideOnly && !program.worldwide) return false;
    if (
      filters.technologies.length &&
      !filters.technologies.some((tech) => program.technologies.includes(tech))
    )
      return false;
    return true;
  });

  const sorted = sortPrograms(filtered, filters.sort);
  const perPage = Math.max(1, filters.perPage);
  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const page = Math.min(Math.max(1, filters.page), totalPages);
  const start = (page - 1) * perPage;

  return {
    items: sorted.slice(start, start + perPage),
    total: sorted.length,
    page,
    perPage,
    totalPages,
  };
}
