import type { ProgramEvent } from '@/types';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/** Parse an ISO date (YYYY-MM-DD) as UTC midnight so results never shift by timezone. */
export function parseISODate(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1));
}

export function referenceDate() {
  return parseISODate(new Date().toISOString().slice(0, 10));
}

export function formatDate(value: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
    ...options,
  }).format(parseISODate(value));
}

export function formatDayMonth(value: string) {
  return formatDate(value, { day: 'numeric', month: 'short', year: undefined });
}

export function daysUntil(value: string) {
  return Math.round((parseISODate(value).getTime() - referenceDate().getTime()) / MS_PER_DAY);
}

export function isPast(value: string) {
  return daysUntil(value) < 0;
}

export function relativeDeadline(value: string | null) {
  if (!value) return 'Rolling';
  const days = daysUntil(value);
  if (days === -1) return 'Closed yesterday';
  if (days < 0) return 'Closed ' + Math.abs(days) + ' days ago';
  if (days === 0) return 'Closes today';
  if (days === 1) return 'Closes tomorrow';
  if (days < 31) return 'Closes in ' + days + ' days';
  const months = Math.round(days / 30);
  return 'Closes in about ' + months + (months === 1 ? ' month' : ' months');
}

export function urgencyOf(value: string | null): 'critical' | 'soon' | 'later' | 'none' {
  if (!value) return 'none';
  const days = daysUntil(value);
  if (days < 0) return 'none';
  if (days <= 14) return 'critical';
  if (days <= 45) return 'soon';
  return 'later';
}

export function yearOf(value: string) {
  return value.slice(0, 4);
}

export function monthKey(value: string) {
  return value.slice(0, 7);
}

export function formatMonth(key: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    parseISODate(key + '-01'),
  );
}

export function sortEvents<T extends ProgramEvent>(events: T[]) {
  return [...events].sort((a, b) => a.date.localeCompare(b.date));
}
