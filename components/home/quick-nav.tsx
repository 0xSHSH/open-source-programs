import { BookOpen, Building2, CalendarClock, GraduationCap, Rocket, Search } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

const ITEMS = [
  {
    href: '/programs',
    icon: Rocket,
    title: 'Programs',
    description: 'Filter 24 programs by stipend, difficulty, stack and status.',
  },
  {
    href: '/timeline',
    icon: CalendarClock,
    title: 'Timeline',
    description: 'Every deadline and milestone plotted across 2026 and 2027.',
  },
  {
    href: '/start-here',
    icon: GraduationCap,
    title: 'Start here',
    description: 'Six stages from first commit to maintainer, with checklists.',
  },
  {
    href: '/resources',
    icon: BookOpen,
    title: 'Resources',
    description: '85 curated resources across 23 engineering topics.',
  },
  {
    href: '/organizations',
    icon: Building2,
    title: 'Organizations',
    description: 'See which orgs run multiple programs and what they use.',
  },
  {
    href: '/search',
    icon: Search,
    title: 'Global search',
    description: 'One search across programs, resources, roadmap and articles.',
  },
];

export function QuickNav() {
  return (
    <section aria-labelledby="quick-nav-heading" className="flex flex-col gap-6">
      <h2 id="quick-nav-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
        Jump straight in
      </h2>
      <div className="card-grid">
        {ITEMS.map((item) => (
          <Card key={item.href} className="hover:border-brand/40 p-0 transition-colors">
            <Link href={item.href} className="flex h-full flex-col gap-2 p-4">
              <span className="text-brand flex items-center gap-2 text-sm font-medium">
                <item.icon className="size-4" />
                {item.title}
              </span>
              <span className="text-muted-foreground text-sm leading-relaxed">{item.description}</span>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
