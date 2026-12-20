import type { Difficulty, ProgramStatus, ResourceType, SortKey } from '@/types';

export const siteConfig = {
  name: 'Open Source Programs',
  shortName: 'OSP',
  tagline: 'Every open source program worth applying to, in one place.',
  description:
    'A curated, always-current directory of open source mentorships, internships and fellowships with deadlines, stipends, a learning hub and a contributor roadmap.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_US',
  creator: 'Open Source Programs',
  links: {
    github: 'https://github.com',
    opensourceGuide: 'https://opensource.guide',
  },
} as const;

export const NAV_LINKS = [
  { href: '/programs', label: 'Programs', description: 'Mentorships, internships and fellowships' },
  { href: '/timeline', label: 'Timeline', description: 'Deadlines across the year' },
  { href: '/start-here', label: 'Start here', description: 'The contributor roadmap' },
  { href: '/resources', label: 'Resources', description: 'Curated learning hub' },
] as const;

export const FOOTER_LINKS = [
  {
    title: 'Explore',
    links: [
      { href: '/programs', label: 'All programs' },
      { href: '/timeline', label: 'Deadline timeline' },
      { href: '/organizations', label: 'Organizations' },
      { href: '/bookmarks', label: 'Your bookmarks' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/start-here', label: 'Start here roadmap' },
      { href: '/resources', label: 'Learning resources' },
      { href: '/resources?type=course', label: 'Courses' },
      { href: '/resources?type=docs', label: 'Documentation' },
    ],
  },
  {
    title: 'Find',
    links: [
      { href: '/search', label: 'Global search' },
      { href: '/programs?paid=true', label: 'Paid programs' },
      { href: '/programs?beginner=true', label: 'Beginner friendly' },
      { href: '/programs?status=open', label: 'Open right now' },
    ],
  },
] as const;

export const PROGRAM_CATEGORIES = [
  { id: 'grant', label: 'Grant', description: 'Funding for open source projects' },
  { id: 'mentorship', label: 'Mentorship', description: 'Mentor-led contribution programs' },
  { id: 'internship', label: 'Internship', description: 'Structured internships' },
  { id: 'fellowship', label: 'Fellowship', description: 'Cohort based fellowships' },
  { id: 'stipend', label: 'Paid stipend', description: 'Programs that pay contributors' },
  { id: 'event', label: 'Event', description: 'Time boxed community events' },
  { id: 'research', label: 'Research', description: 'Academic and research oriented' },
  { id: 'community', label: 'Community', description: 'Community driven programs' },
  { id: 'students', label: 'Students', description: 'Student focused programs' },
  { id: 'underrepresented', label: 'Underrepresented', description: 'Programs addressing systemic bias' },
  { id: 'cloud-native', label: 'Cloud native', description: 'Kubernetes and CNCF ecosystem' },
  { id: 'systems', label: 'Systems', description: 'Kernel and low level work' },
  { id: 'blockchain', label: 'Blockchain', description: 'Decentralized technology' },
  { id: 'machine-learning', label: 'Machine learning', description: 'ML and data tooling' },
  { id: 'civic-tech', label: 'Civic tech', description: 'Digital public goods' },
  { id: 'europe', label: 'Europe', description: 'European programs' },
  { id: 'asia', label: 'Asia', description: 'Asian programs' },
  { id: 'india', label: 'India', description: 'India focused programs' },
  { id: 'global', label: 'Global', description: 'Open worldwide' },
  { id: 'advocacy', label: 'Advocacy', description: 'Free software advocacy' },
  { id: 'browsers', label: 'Browsers', description: 'Browser engines and the web platform' },
  { id: 'python', label: 'Python', description: 'Python ecosystem' },
] as const;

export const RESOURCE_CATEGORIES = [
  { id: 'git', label: 'Git', icon: 'git-branch', group: 'Foundations' },
  { id: 'github', label: 'GitHub', icon: 'github', group: 'Foundations' },
  { id: 'linux', label: 'Linux', icon: 'terminal', group: 'Foundations' },
  { id: 'open-source', label: 'Open Source', icon: 'heart-handshake', group: 'Foundations' },
  { id: 'python', label: 'Python', icon: 'file-code', group: 'Languages' },
  { id: 'javascript', label: 'JavaScript', icon: 'braces', group: 'Languages' },
  { id: 'typescript', label: 'TypeScript', icon: 'file-type-2', group: 'Languages' },
  { id: 'react', label: 'React', icon: 'atom', group: 'Frontend' },
  { id: 'nextjs', label: 'Next.js', icon: 'triangle', group: 'Frontend' },
  { id: 'nodejs', label: 'Node.js', icon: 'hexagon', group: 'Backend' },
  { id: 'fastapi', label: 'FastAPI', icon: 'zap', group: 'Backend' },
  { id: 'databases', label: 'Databases', icon: 'database', group: 'Backend' },
  { id: 'docker', label: 'Docker', icon: 'container', group: 'Infrastructure' },
  { id: 'kubernetes', label: 'Kubernetes', icon: 'ship-wheel', group: 'Infrastructure' },
  { id: 'devops', label: 'DevOps', icon: 'infinity', group: 'Infrastructure' },
  { id: 'ai-engineering', label: 'AI Engineering', icon: 'brain-circuit', group: 'AI' },
  { id: 'generative-ai', label: 'Generative AI', icon: 'sparkles', group: 'AI' },
  { id: 'rag', label: 'RAG', icon: 'library-big', group: 'AI' },
  { id: 'mcp', label: 'MCP', icon: 'plug', group: 'AI' },
  { id: 'langchain', label: 'LangChain', icon: 'link-2', group: 'AI' },
  { id: 'openai-agents-sdk', label: 'OpenAI Agents SDK', icon: 'bot', group: 'AI' },
  { id: 'system-design', label: 'System Design', icon: 'network', group: 'Engineering' },
  { id: 'dsa', label: 'DSA', icon: 'binary', group: 'Engineering' },
] as const;

export const RESOURCE_GROUPS = [
  'Foundations',
  'Languages',
  'Frontend',
  'Backend',
  'Infrastructure',
  'AI',
  'Engineering',
] as const;

export const RESOURCE_TYPES: Array<{ id: ResourceType; label: string }> = [
  { id: 'course', label: 'Course' },
  { id: 'docs', label: 'Documentation' },
  { id: 'book', label: 'Book' },
  { id: 'video', label: 'Video' },
  { id: 'interactive', label: 'Interactive' },
  { id: 'repo', label: 'Repository' },
  { id: 'article', label: 'Article' },
];

export const DIFFICULTIES: Array<{ id: Difficulty; label: string }> = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

export const PROGRAM_STATUSES: Array<{ id: ProgramStatus; label: string; hint: string }> = [
  { id: 'open', label: 'Open now', hint: 'Applications are open today' },
  { id: 'upcoming', label: 'Upcoming', hint: 'Opens later this cycle' },
  { id: 'rolling', label: 'Rolling', hint: 'Intake varies by project or batch' },
  { id: 'active', label: 'In progress', hint: 'Projects are underway' },
  { id: 'closed', label: 'Closed', hint: 'Applications have ended' },
];

export const SORT_OPTIONS: Array<{ id: SortKey; label: string }> = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'deadline', label: 'Deadline (soonest)' },
  { id: 'stipend-desc', label: 'Stipend (high to low)' },
  { id: 'stipend-asc', label: 'Stipend (low to high)' },
  { id: 'title-asc', label: 'Name (A-Z)' },
  { id: 'difficulty', label: 'Difficulty' },
];

export const PER_PAGE_OPTIONS = [6, 12, 24] as const;

export const DEFAULT_PER_PAGE = 6;

export const KEYBOARD_SHORTCUTS = [
  { keys: ['Meta', 'K'], display: 'Cmd K', description: 'Open the command palette' },
  { keys: ['/'], display: '/', description: 'Focus the search field' },
  { keys: ['g', 'p'], display: 'G P', description: 'Go to programs' },
  { keys: ['g', 't'], display: 'G T', description: 'Go to timeline' },
  { keys: ['g', 'r'], display: 'G R', description: 'Go to resources' },
  { keys: ['g', 's'], display: 'G S', description: 'Go to start here' },
  { keys: ['g', 'b'], display: 'G B', description: 'Go to bookmarks' },
  { keys: ['?'], display: '?', description: 'Show keyboard shortcuts' },
] as const;

export const STORAGE_KEYS = {
  bookmarkedPrograms: 'osp:bookmarks:programs',
  favouriteResources: 'osp:favourites:resources',
  recentlyViewed: 'osp:recently-viewed',
  roadmapProgress: 'osp:roadmap:progress',
  recentSearches: 'osp:recent-searches',
} as const;

export const DATA_REVIEWED = '2026-12-20';
