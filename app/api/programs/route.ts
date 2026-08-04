import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_PER_PAGE } from '@/constants';
import { filterPrograms } from '@/lib/programs';
import type { Difficulty, ProgramStatus, SortKey } from '@/types';

function list(value: string | null): string[] {
  return value ? value.split(',').map((entry) => entry.trim()).filter(Boolean) : [];
}

/**
 * Filtering, sorting and pagination for the programs explorer.
 * Kept on the server so the client only ever downloads the current page.
 */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const result = filterPrograms({
    query: params.get('q') ?? '',
    categories: list(params.get('categories')),
    status: list(params.get('status')) as ProgramStatus[],
    difficulty: list(params.get('difficulty')) as Difficulty[],
    technologies: list(params.get('technologies')),
    paidOnly: params.get('paid') === 'true',
    beginnerOnly: params.get('beginner') === 'true',
    remoteOnly: params.get('remote') === 'true',
    worldwideOnly: params.get('worldwide') === 'true',
    sort: (params.get('sort') as SortKey | null) ?? 'relevance',
    page: Number(params.get('page') ?? '1') || 1,
    perPage: Number(params.get('perPage') ?? String(DEFAULT_PER_PAGE)) || DEFAULT_PER_PAGE,
  });

  return NextResponse.json(result, {
    headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  });
}
