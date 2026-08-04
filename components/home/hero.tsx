import { ArrowRight, CalendarClock, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { SearchTrigger } from '@/components/layout/search-trigger';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TODAY_ISO } from '@/constants';
import type { ProgramStats } from '@/lib/programs';
import { formatDate } from '@/utils/date';

export function Hero({ stats }: { stats: ProgramStats }) {
  return (
    <section className="relative isolate overflow-hidden pt-12 pb-4 sm:pt-16 sm:pb-6">
      <div className="grid-backdrop absolute inset-0 -z-10 opacity-60" aria-hidden />

      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand" className="gap-1.5">
            <Sparkles className="size-3" />
            {stats.openNow} programs accepting applications today
          </Badge>
          <Badge variant="outline" className="gap-1.5">
            <CalendarClock className="size-3" />
            Reviewed {formatDate(TODAY_ISO)}
          </Badge>
        </div>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Open source programs and internships for{' '}
          <span className="text-brand">2026 and beyond</span>
        </h1>

        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg">
          Every active mentorship, fellowship and competition worth applying to, with stipends, eligibility and
          deadlines in one place.{' '}
          <span className="text-foreground font-medium">
            {stats.paid} of {stats.total} are paid
          </span>{' '}
          and {stats.beginnerFriendly} welcome complete beginners.
        </p>

        <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <SearchTrigger className="h-11 flex-1" label="Search programs, organizations, stacks..." />
          <Button asChild size="lg" variant="brand">
            <Link href="/programs">
              Browse programs
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/programs?paid=true" className="text-muted-foreground hover:text-brand transition-colors">
            Paid only
          </Link>
          <Link href="/programs?beginner=true" className="text-muted-foreground hover:text-brand transition-colors">
            Beginner friendly
          </Link>
          <Link href="/timeline" className="text-muted-foreground hover:text-brand transition-colors">
            Upcoming deadlines
          </Link>
          <Link href="/start-here" className="text-muted-foreground hover:text-brand transition-colors">
            I am brand new to open source
          </Link>
        </div>
      </div>
    </section>
  );
}
