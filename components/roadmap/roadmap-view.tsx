'use client';

import {
  BookOpen,
  CheckCircle2,
  Circle,
  GitFork,
  GraduationCap,
  ListChecks,
  RotateCcw,
  Target,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { ExternalLink } from '@/components/shared/external-link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRoadmapProgress } from '@/hooks/use-roadmap-progress';
import { cn } from '@/lib/utils';
import type { RoadmapStage } from '@/types';
import { difficultyLabel } from '@/utils/format';

export function RoadmapView({ stages }: { stages: RoadmapStage[] }) {
  const { isChecked, toggle, reset, stats, hydrated } = useRoadmapProgress(stages);
  const [activeStage, setActiveStage] = useState(stages[0]?.id ?? '');

  return (
    <div className="flex flex-col gap-8">
      <Card className="p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="mono-label text-brand">Your progress</span>
              <p className="text-sm">
                <span className="text-2xl font-semibold tabular-nums">{hydrated ? stats.percent : 0}%</span>{' '}
                <span className="text-muted-foreground">
                  complete &middot; {hydrated ? stats.done : 0} of {stats.total} steps
                </span>
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={reset} disabled={!hydrated || stats.done === 0}>
              <RotateCcw className="size-3.5" />
              Reset progress
            </Button>
          </div>
          <Progress value={hydrated ? stats.percent : 0} />
          <p className="text-muted-foreground text-xs">
            Progress is stored in your browser only. Nothing is uploaded anywhere.
          </p>
        </div>
      </Card>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage) => {
          const stageStats = stats.perStage.find((entry) => entry.id === stage.id);
          const active = activeStage === stage.id;
          return (
            <li key={stage.id}>
              <button
                type="button"
                onClick={() => setActiveStage(stage.id)}
                aria-current={active ? 'step' : undefined}
                className={cn(
                  'hover:border-brand/40 flex w-full flex-col gap-2 rounded-xl border p-4 text-left transition-colors',
                  active && 'border-brand/50 bg-brand-soft/30',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label text-muted-foreground">Stage {stage.order}</span>
                  <span className="text-brand text-xs tabular-nums">
                    {hydrated ? (stageStats?.percent ?? 0) : 0}%
                  </span>
                </div>
                <span className="font-semibold tracking-tight">{stage.title}</span>
                <span className="text-muted-foreground text-xs leading-relaxed">{stage.subtitle}</span>
                <Progress value={hydrated ? (stageStats?.percent ?? 0) : 0} className="h-1" />
              </button>
            </li>
          );
        })}
      </ol>

      {stages.map((stage) => {
        if (stage.id !== activeStage) return null;
        return (
          <article key={stage.id} id={stage.id} className="flex scroll-mt-24 flex-col gap-6">
            <header className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">Stage {stage.order}</Badge>
                <Badge variant="muted">{stage.duration}</Badge>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">{stage.title}</h2>
              <p className="text-muted-foreground max-w-3xl leading-relaxed">{stage.summary}</p>
            </header>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Target className="text-brand size-4" />
                    Outcomes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2">
                    {stage.outcomes.map((outcome) => (
                      <li key={outcome} className="text-muted-foreground flex gap-2 text-sm leading-relaxed">
                        <CheckCircle2 className="text-brand mt-0.5 size-4 shrink-0" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <GraduationCap className="text-brand size-4" />
                    Skills to build
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {stage.skills.map((skill) => (
                    <Badge key={skill} variant="muted" className="text-xs font-normal">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <ListChecks className="text-brand size-4" />
                  Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-1">
                  {stage.checklist.map((item) => {
                    const done = hydrated && isChecked(stage.id, item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggle(stage.id + ':' + item.id)}
                          aria-pressed={done}
                          className="hover:bg-muted flex w-full items-start gap-2.5 rounded-md p-2 text-left text-sm transition-colors"
                        >
                          {done ? (
                            <CheckCircle2 className="text-brand mt-0.5 size-4 shrink-0" />
                          ) : (
                            <Circle className="text-muted-foreground mt-0.5 size-4 shrink-0" />
                          )}
                          <span className={cn('leading-relaxed', done && 'text-muted-foreground line-through')}>
                            {item.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>

            <Tabs defaultValue="projects">
              <TabsList>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="repos">Repos</TabsTrigger>
                <TabsTrigger value="videos">Videos</TabsTrigger>
                <TabsTrigger value="articles">Articles</TabsTrigger>
              </TabsList>

              <TabsContent value="projects">
                <div className="card-grid">
                  {stage.projects.map((project) => (
                    <Card key={project.title} className="p-4">
                      <div className="flex flex-col gap-2">
                        <Badge variant="outline" className="w-fit">
                          {difficultyLabel[project.difficulty]}
                        </Badge>
                        <h3 className="text-sm font-semibold">{project.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="repos">
                <div className="card-grid">
                  {stage.repos.map((repo) => (
                    <Card key={repo.name} className="p-4">
                      <div className="flex flex-col gap-2">
                        <h3 className="flex items-center gap-2 font-mono text-sm font-medium">
                          <GitFork className="size-4 shrink-0" />
                          <ExternalLink href={repo.url}>{repo.name}</ExternalLink>
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{repo.description}</p>
                        {repo.goodFirstIssues ? (
                          <Badge variant="success" className="w-fit">
                            good first issues
                          </Badge>
                        ) : null}
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="videos">
                <ul className="flex flex-col divide-y">
                  {stage.videos.map((video) => (
                    <li key={video.url} className="flex items-start gap-3 py-3">
                      <Video className="text-muted-foreground mt-0.5 size-4 shrink-0" />
                      <div className="flex flex-col gap-0.5">
                        <ExternalLink href={video.url} className="text-sm font-medium">
                          {video.title}
                        </ExternalLink>
                        <span className="text-muted-foreground text-xs">
                          {video.channel} &middot; {video.length}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </TabsContent>

              <TabsContent value="articles">
                <ul className="flex flex-col divide-y">
                  {stage.articles.map((article) => (
                    <li key={article.url} className="flex items-start gap-3 py-3">
                      <BookOpen className="text-muted-foreground mt-0.5 size-4 shrink-0" />
                      <div className="flex flex-col gap-0.5">
                        <ExternalLink href={article.url} className="text-sm font-medium">
                          {article.title}
                        </ExternalLink>
                        <span className="text-muted-foreground text-xs">{article.source}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </article>
        );
      })}
    </div>
  );
}
