import type { Difficulty, ProgramStatus, ResourceType } from '@/types';

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatCompactCurrency(amount: number, currency: string | null) {
  if (!amount) return 'Unpaid';
  const symbol = currency === 'EUR' ? '\u20ac' : currency === 'INR' ? '\u20b9' : currency === 'CNY' ? '\u00a5' : '$';
  return symbol + amount.toLocaleString('en-US');
}

export function pluralize(count: number, singular: string, plural?: string) {
  return count + ' ' + (count === 1 ? singular : (plural ?? singular + 's'));
}

export function truncate(value: string, max = 160) {
  return value.length <= max ? value : value.slice(0, max - 1).trimEnd() + '\u2026';
}

export const difficultyLabel: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const difficultyOrder: Record<Difficulty, number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
};

export const statusLabel: Record<ProgramStatus, string> = {
  open: 'Open now',
  upcoming: 'Upcoming',
  rolling: 'Rolling',
  active: 'In progress',
  closed: 'Closed',
};

export const resourceTypeLabel: Record<ResourceType, string> = {
  course: 'Course',
  docs: 'Docs',
  book: 'Book',
  video: 'Video',
  interactive: 'Interactive',
  repo: 'Repository',
  article: 'Article',
};

export function initialsFrom(value: string) {
  return value
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}
