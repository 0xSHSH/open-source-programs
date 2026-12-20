import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  Clock,
  Coins,
  Globe2,
  GraduationCap,
  Info,
  Layers,
  MapPin,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ReadingProgress } from '@/components/layout/reading-progress';
import { ProgramCard } from '@/components/programs/program-card';
import { ProgramTimeline } from '@/components/programs/program-timeline';
import { RecentlyViewed } from '@/components/programs/recently-viewed';
import { ViewTracker } from '@/components/programs/view-tracker';
import { BookmarkButton } from '@/components/shared/bookmark-button';
import { CopyLinkButton } from '@/components/shared/copy-link-button';
import { DeadlinePill } from '@/components/shared/deadline-pill';
import { ProgramStatusBadge } from '@/components/shared/program-status-badge';
import { SectionHeading } from '@/components/shared/section-heading';
import { ShareButton } from '@/components/shared/share-button';
import { TagList } from '@/components/shared/tag-list';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { siteConfig } from '@/constants';
import { getAllPrograms, getProgramById, getRelatedPrograms } from '@/lib/programs';
import { buildMetadata, programJsonLd } from '@/lib/seo';
import { difficultyLabel } from '@/utils/format';

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPrograms().map((program) => ({ slug: program.id }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramById(slug);
  if (!program) return buildMetadata({ title: 'Program not found', description: 'This program does not exist.' });

  return buildMetadata({
    title: program.title + ' \u2014 ' + program.stipend,
    description: program.description,
    path: '/programs/' + program.id,
    keywords: [program.title, program.organization, ...program.technologies],
    type: 'article',
  });
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramById(slug);
  if (!program) notFound();

  const related = getRelatedPrograms(program, 2);
  const path = '/programs/' + program.id;

  const facts = [
    { icon: Coins, label: 'Stipend', value: program.stipend },
    { icon: Clock, label: 'Duration', value: program.duration },
    { icon: MapPin, label: 'Location', value: program.location },
    { icon: GraduationCap, label: 'Eligibility', value: program.eligibility },
    { icon: CalendarClock, label: 'Cadence', value: program.cadence },
    { icon: Layers, label: 'Difficulty', value: difficultyLabel[program.difficulty] },
  ];

  return (
    <>
      <ReadingProgress />
      <ViewTracker id={program.id} title={program.title} href={path} subtitle={program.organization} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            programJsonLd({
              name: program.title,
              description: program.description,
              organization: program.organization,
              url: siteConfig.url + path,
              applicationDeadline: program.deadlineDate,
              isPaid: program.paid,
            }),
          ),
        }}
      />

      <div className="flex flex-col gap-12">
        <nav aria-label="Breadcrumb" className="text-muted-foreground pt-8 text-sm">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/programs" className="hover:text-foreground transition-colors">
                Programs
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-foreground truncate font-medium">{program.title}</li>
          </ol>
        </nav>

        <header className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <ProgramStatusBadge status={program.status} />
            <DeadlinePill deadlineDate={program.deadlineDate} status={program.status} />
            {program.paid ? <Badge variant="brand">Paid</Badge> : <Badge variant="muted">Unpaid</Badge>}
            {program.beginnerFriendly ? <Badge variant="outline">Beginner friendly</Badge> : null}
            {program.worldwide ? (
              <Badge variant="outline" className="gap-1">
                <Globe2 className="size-3" />
                Worldwide
              </Badge>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{program.title}</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Building2 className="size-4" />
              {program.organization}
            </p>
          </div>

          <p className="max-w-3xl leading-relaxed">{program.description}</p>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="brand">
              <a href={program.applicationLink} target="_blank" rel="noopener noreferrer">
                Apply on official site
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={program.website} target="_blank" rel="noopener noreferrer">
                Program website
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <BookmarkButton programId={program.id} programTitle={program.title} withLabel />
            <ShareButton path={path} title={program.title} summary={program.description} />
            <CopyLinkButton value={program.applicationLink} label="Copy apply link" />
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="flex min-w-0 flex-col gap-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Key facts</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid gap-4 sm:grid-cols-2">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex gap-3">
                      <fact.icon className="text-brand mt-0.5 size-4 shrink-0" />
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <dt className="mono-label text-muted-foreground">{fact.label}</dt>
                        <dd className="text-sm leading-relaxed">{fact.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            <section className="flex flex-col gap-4" aria-labelledby="program-timeline">
              <h2 id="program-timeline" className="text-lg font-semibold tracking-tight">
                Timeline
              </h2>
              <ProgramTimeline events={program.events} />
              <p className="text-muted-foreground text-xs">
                Dates marked <span className="text-foreground font-medium">Expected</span> follow the program&apos;s
                historical pattern and are not yet officially confirmed.
              </p>
            </section>

            {program.acceptanceNote ? (
              <Card className="border-brand/30 bg-brand-soft/25">
                <CardContent className="flex gap-3 p-5">
                  <Info className="text-brand mt-0.5 size-4 shrink-0" />
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">How to stand out</span>
                    <p className="text-muted-foreground text-sm leading-relaxed">{program.acceptanceNote}</p>
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {related.length > 0 ? (
              <section className="flex flex-col gap-4">
                <SectionHeading title="Similar programs" eyebrow="Related" />
                <div className="grid gap-4 md:grid-cols-2">
                  {related.map((candidate) => (
                    <ProgramCard key={candidate.id} program={candidate} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="flex flex-col gap-4">
            <Card className="lg:sticky lg:top-20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Deadline</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-sm leading-relaxed">{program.deadline}</p>
                {program.scheduleUrl && (
                  <a href={program.scheduleUrl} className="text-brand text-sm underline">
                    Official schedule
                  </a>
                )}
                <div className="flex flex-col gap-2">
                  <span className="mono-label text-muted-foreground">Technologies</span>
                  <TagList tags={program.technologies} max={8} />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="mono-label text-muted-foreground">Categories</span>
                  <div className="flex flex-wrap gap-1.5">
                    {program.categories.map((category) => (
                      <Button key={category} asChild variant="outline" size="sm" className="h-7 px-2 text-xs">
                        <Link href={'/programs?category=' + category}>{category}</Link>
                      </Button>
                    ))}
                  </div>
                </div>
                {program.organizationsCount ? (
                  <p className="text-muted-foreground text-xs">
                    {program.organizationsCount} organizations took part in the most recent round.
                  </p>
                ) : null}
              </CardContent>
            </Card>
          </aside>
        </div>

        <RecentlyViewed excludeId={program.id} />
      </div>
    </>
  );
}
