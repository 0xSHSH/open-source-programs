import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { RoadmapFaq } from '@/components/roadmap/roadmap-faq';
import { RoadmapView } from '@/components/roadmap/roadmap-view';
import { PageHeader } from '@/components/shared/page-header';
import { StatTile } from '@/components/shared/stat-tile';
import { Button } from '@/components/ui/button';
import { getRoadmapStages, getRoadmapStats } from '@/lib/roadmap';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Start here: the open source contributor roadmap',
  description:
    'Six stages from beginner to maintainer with skills, projects, checklists, videos, articles and beginner friendly repositories for each level.',
  path: '/start-here',
  keywords: ['open source roadmap', 'how to start contributing to open source', 'first pull request'],
});

export default function StartHerePage() {
  const stages = getRoadmapStages();
  const stats = getRoadmapStats();

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Roadmap"
        title="Start here"
        description="Most people quit open source in the gap between wanting to contribute and knowing what to do on a Tuesday evening. This roadmap closes that gap: six stages, concrete checklists, and the exact repositories to practise in."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile value={String(stats.stages)} label="Stages" />
          <StatTile value={String(stats.checklistItems)} label="Checklist steps" />
          <StatTile value={String(stats.projects)} label="Practice projects" />
          <StatTile value={String(stats.repos)} label="Starter repos" />
        </div>
      </PageHeader>

      <RoadmapView stages={stages} />

      <RoadmapFaq />

      <section className="border-brand/30 bg-brand-soft/25 flex flex-col items-start gap-3 rounded-xl border p-6">
        <h2 className="text-lg font-semibold tracking-tight">Ready to apply somewhere?</h2>
        <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
          Once you have two or three merged pull requests, you are already a competitive applicant for most
          mentorship programs. Filter the directory to beginner friendly, paid programs and start there.
        </p>
        <Button asChild variant="brand" size="sm">
          <Link href="/programs?beginner=true&paid=true">
            See beginner friendly paid programs
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
