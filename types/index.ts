export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type LocationType = 'remote' | 'hybrid' | 'onsite';

export type ProgramStatus = 'open' | 'upcoming' | 'closed' | 'active' | 'rolling';

export type ProgramEventType =
  | 'application_open'
  | 'application_close'
  | 'announcement'
  | 'program_start'
  | 'program_end'
  | 'other';

export interface ProgramEvent {
  id: string;
  label: string;
  /** ISO date string (YYYY-MM-DD) */
  date: string;
  type: ProgramEventType;
  /** false when the date is an informed estimate rather than an official announcement */
  confirmed: boolean;
}

export interface Program {
  id: string;
  title: string;
  organization: string;
  description: string;
  stipend: string;
  stipendMin: number;
  stipendMax: number;
  paid: boolean;
  currency: string | null;
  location: string;
  locationType: LocationType;
  worldwide: boolean;
  eligibility: string;
  duration: string;
  applicationLink: string;
  website: string;
  deadline: string;
  deadlineDate: string | null;
  scheduleUrl?: string;
  opensAt?: string;
  closesAt?: string;
  cadence: string;
  status: ProgramStatus;
  difficulty: Difficulty;
  beginnerFriendly: boolean;
  featured: boolean;
  categories: string[];
  tags: string[];
  technologies: string[];
  organizationsCount?: number;
  acceptanceNote?: string;
  events: ProgramEvent[];
}

export type ResourceType = 'course' | 'docs' | 'book' | 'video' | 'interactive' | 'repo' | 'article';

export type Accent = 'emerald' | 'sky' | 'violet' | 'amber' | 'rose' | 'cyan' | 'lime' | 'orange';

export interface Resource {
  id: string;
  title: string;
  category: string;
  type: ResourceType;
  difficulty: Difficulty;
  description: string;
  why: string;
  duration: string;
  rating: number;
  link: string;
  author: string;
  free: boolean;
  tags: string[];
  accent: Accent;
  initials: string;
  updated: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
}

export interface RoadmapProject {
  title: string;
  description: string;
  difficulty: Difficulty;
}

export interface RoadmapVideo {
  title: string;
  channel: string;
  url: string;
  length: string;
}

export interface RoadmapArticle {
  title: string;
  source: string;
  url: string;
}

export interface RoadmapRepo {
  name: string;
  url: string;
  description: string;
  goodFirstIssues: boolean;
}

export interface RoadmapStage {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  summary: string;
  duration: string;
  outcomes: string[];
  skills: string[];
  checklist: ChecklistItem[];
  projects: RoadmapProject[];
  videos: RoadmapVideo[];
  articles: RoadmapArticle[];
  repos: RoadmapRepo[];
}

export interface Article {
  id: string;
  title: string;
  source: string;
  url: string;
  summary: string;
  tags: string[];
  readingTime: string;
  year: string;
  topic: string;
}

export interface Organization {
  id: string;
  name: string;
  programCount: number;
  programs: Array<{ id: string; title: string }>;
  technologies: string[];
  paidPrograms: number;
}

export type SearchKind = 'program' | 'resource' | 'roadmap' | 'article' | 'organization';

export interface SearchDoc {
  id: string;
  kind: SearchKind;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  keywords: string[];
}

export type SortKey =
  | 'relevance'
  | 'deadline'
  | 'stipend-desc'
  | 'stipend-asc'
  | 'title-asc'
  | 'difficulty';

export interface ProgramFilters {
  query: string;
  categories: string[];
  status: ProgramStatus[];
  difficulty: Difficulty[];
  paidOnly: boolean;
  beginnerOnly: boolean;
  remoteOnly: boolean;
  worldwideOnly: boolean;
  technologies: string[];
  sort: SortKey;
  page: number;
  perPage: number;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}
