import Fuse, { type IFuseOptions } from 'fuse.js';
import { getAllArticles } from '@/lib/articles';
import { getAllPrograms, getOrganizations } from '@/lib/programs';
import { getAllResources } from '@/lib/resources';
import { getRoadmapStages } from '@/lib/roadmap';
import type { SearchDoc, SearchKind } from '@/types';
import { resourceTypeLabel } from '@/utils/format';

/** One flat, typed index over every entity in the product. */
export function buildSearchDocs(): SearchDoc[] {
  const programs: SearchDoc[] = getAllPrograms().map((program) => ({
    id: 'program:' + program.id,
    kind: 'program',
    title: program.title,
    subtitle: program.organization,
    description: program.description,
    href: '/programs/' + program.id,
    keywords: [
      program.stipend,
      program.duration,
      program.eligibility,
      program.status,
      program.difficulty,
      ...program.tags,
      ...program.categories,
      ...program.technologies,
    ],
  }));

  const resources: SearchDoc[] = getAllResources().map((resource) => ({
    id: 'resource:' + resource.id,
    kind: 'resource',
    title: resource.title,
    subtitle: resource.author + ' \u00b7 ' + resourceTypeLabel[resource.type],
    description: resource.description,
    href: '/resources?q=' + encodeURIComponent(resource.title),
    keywords: [resource.category, resource.difficulty, resource.duration, ...resource.tags],
  }));

  const roadmap: SearchDoc[] = getRoadmapStages().map((stage) => ({
    id: 'roadmap:' + stage.id,
    kind: 'roadmap',
    title: stage.title + ' stage',
    subtitle: stage.subtitle,
    description: stage.summary,
    href: '/start-here#' + stage.id,
    keywords: [...stage.skills, ...stage.outcomes, stage.duration],
  }));

  const articles: SearchDoc[] = getAllArticles().map((article) => ({
    id: 'article:' + article.id,
    kind: 'article',
    title: article.title,
    subtitle: article.source,
    description: article.summary,
    href: article.url,
    keywords: [article.topic, article.year, article.readingTime, ...article.tags],
  }));

  const organizations: SearchDoc[] = getOrganizations().map((organization) => ({
    id: 'organization:' + organization.id,
    kind: 'organization',
    title: organization.name,
    subtitle: organization.programCount + (organization.programCount === 1 ? ' program' : ' programs'),
    description:
      'Runs ' + organization.programs.map((program) => program.title).join(', ') + '.',
    href: '/organizations#' + encodeURIComponent(organization.id),
    keywords: organization.technologies,
  }));

  return [...programs, ...resources, ...roadmap, ...articles, ...organizations];
}

const fuseOptions: IFuseOptions<SearchDoc> = {
  includeScore: true,
  threshold: 0.34,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'subtitle', weight: 0.2 },
    { name: 'keywords', weight: 0.2 },
    { name: 'description', weight: 0.1 },
  ],
};

let cachedDocs: SearchDoc[] | null = null;
let cachedFuse: Fuse<SearchDoc> | null = null;

export function getSearchIndex() {
  if (!cachedDocs || !cachedFuse) {
    cachedDocs = buildSearchDocs();
    cachedFuse = new Fuse(cachedDocs, fuseOptions);
  }
  return { docs: cachedDocs, fuse: cachedFuse };
}

export interface SearchResult extends SearchDoc {
  score: number;
}

export function searchAll(query: string, kinds: SearchKind[] = [], limit = 40): SearchResult[] {
  const { docs, fuse } = getSearchIndex();
  const trimmed = query.trim();

  const base: SearchResult[] = trimmed
    ? fuse.search(trimmed, { limit: limit * 2 }).map((hit) => ({ ...hit.item, score: hit.score ?? 1 }))
    : docs.map((doc) => ({ ...doc, score: 1 }));

  const filtered = kinds.length ? base.filter((doc) => kinds.includes(doc.kind)) : base;
  return filtered.slice(0, limit);
}

export const SEARCH_KIND_LABELS: Record<SearchKind, string> = {
  program: 'Programs',
  resource: 'Resources',
  roadmap: 'Roadmap',
  article: 'Articles',
  organization: 'Organizations',
};
