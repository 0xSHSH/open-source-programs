import Link from 'next/link';
import { CategoryIcon } from '@/components/shared/icon';
import { SectionHeading } from '@/components/shared/section-heading';
import { Card } from '@/components/ui/card';
import { RESOURCE_CATEGORIES } from '@/constants';

export function CategoryGrid({ counts }: { counts: Record<string, number> }) {
  return (
    <section aria-labelledby="categories-heading" className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Learning hub"
        title="Pick a topic and start today"
        description="23 topics from Git fundamentals to MCP and agent engineering, each with hand checked resources."
        action={{ href: '/resources', label: 'Open the hub' }}
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {RESOURCE_CATEGORIES.map((category) => (
          <Card key={category.id} className="hover:border-brand/40 p-0 transition-colors">
            <Link
              href={'/resources?category=' + category.id}
              className="flex h-full items-center gap-3 p-4"
            >
              <span className="bg-muted text-brand grid size-9 shrink-0 place-items-center rounded-lg">
                <CategoryIcon name={category.icon} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{category.label}</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  {counts[category.id] ?? 0} resources
                </span>
              </span>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
