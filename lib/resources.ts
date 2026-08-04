import resourcesData from '@/data/resources.json';
import { RESOURCE_CATEGORIES } from '@/constants';
import type { Difficulty, Resource, ResourceType } from '@/types';
import { difficultyOrder } from '@/utils/format';

const resources = resourcesData as Resource[];

export function getAllResources(): Resource[] {
  return resources;
}

export function getResourceById(id: string): Resource | undefined {
  return resources.find((resource) => resource.id === id);
}

export function getResourcesByCategory(category: string): Resource[] {
  return resources.filter((resource) => resource.category === category);
}

export function getResourceCategoryCounts(): Record<string, number> {
  return RESOURCE_CATEGORIES.reduce<Record<string, number>>((acc, category) => {
    acc[category.id] = resources.filter((resource) => resource.category === category.id).length;
    return acc;
  }, {});
}

export function getTopRatedResources(limit = 6): Resource[] {
  return [...resources].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export interface ResourceQuery {
  query?: string;
  categories?: string[];
  types?: ResourceType[];
  difficulty?: Difficulty[];
  freeOnly?: boolean;
  sort?: 'rating' | 'title' | 'difficulty';
}

export function filterResources({
  query = '',
  categories = [],
  types = [],
  difficulty = [],
  freeOnly = false,
  sort = 'rating',
}: ResourceQuery): Resource[] {
  const term = query.trim().toLowerCase();
  const filtered = resources.filter((resource) => {
    if (categories.length && !categories.includes(resource.category)) return false;
    if (types.length && !types.includes(resource.type)) return false;
    if (difficulty.length && !difficulty.includes(resource.difficulty)) return false;
    if (freeOnly && !resource.free) return false;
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
  });

  switch (sort) {
    case 'title':
      return filtered.sort((a, b) => a.title.localeCompare(b.title));
    case 'difficulty':
      return filtered.sort(
        (a, b) =>
          difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty] || b.rating - a.rating,
      );
    case 'rating':
    default:
      return filtered.sort((a, b) => b.rating - a.rating || a.title.localeCompare(b.title));
  }
}

export function getResourceStats() {
  return {
    total: resources.length,
    categories: RESOURCE_CATEGORIES.length,
    free: resources.filter((resource) => resource.free).length,
    averageRating:
      Math.round((resources.reduce((sum, r) => sum + r.rating, 0) / resources.length) * 10) / 10,
  };
}
