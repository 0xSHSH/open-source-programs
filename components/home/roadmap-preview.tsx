import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { SectionHeading } from '@/components/shared/section-heading';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { RoadmapStage } from '@/types';

export function RoadmapPreview({ stages }: { stages: RoadmapStage[] }) {
  return (
    <section aria-labelledby="roadmap-heading" className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Start here"
        title="The path from first commit to maintainer"
        description="A staged roadmap with skills, projects, checklists and vetted resources for each level."
        action={{ href: '/start-here', label: 'Open the roadmap' }}
      />

      <ol className="flex flex-col gap-2">
        {stages.map((stage, index) => (
          <li key={stage.id} className="flex flex-col gap-2">
            <Card className="hover:border-brand/40 p-0 transition-colors">
              <Link href={'/start-here#' + stage.id} className="flex items-center gap-4 p-4">
                <span className="bg-brand-soft text-brand grid size-9 shrink-0 place-items-center rounded-lg text-sm font-semibold tabular-nums">
                  {stage.order}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-medium">{stage.title}</span>
                  <span className="text-muted-foreground truncate text-xs">{stage.subtitle}</span>
                </span>
                <Badge variant="muted" className="hidden shrink-0 sm:inline-flex">
                  {stage.duration}
                </Badge>
              </Link>
            </Card>
            {index < stages.length - 1 ? (
              <ArrowDown className="text-muted-foreground/50 mx-auto size-4" aria-hidden />
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
