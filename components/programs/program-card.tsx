import { Building2, Clock, Coins, Globe2 } from 'lucide-react';
import Link from 'next/link';
import { BookmarkButton } from '@/components/shared/bookmark-button';
import { DeadlinePill } from '@/components/shared/deadline-pill';
import { ProgramStatusBadge } from '@/components/shared/program-status-badge';
import { TagList } from '@/components/shared/tag-list';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Program } from '@/types';
import { difficultyLabel } from '@/utils/format';

export function ProgramCard({ program, priority = false }: { program: Program; priority?: boolean }) {
  return (
    <Card className="group hover:border-brand/40 relative h-full transition-all hover:shadow-md">
      <CardHeader className="gap-3 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <ProgramStatusBadge status={program.status} />
            {program.paid ? (
              <Badge variant="brand" className="gap-1">
                <Coins className="size-3" />
                Paid
              </Badge>
            ) : null}
            {program.beginnerFriendly ? <Badge variant="outline">Beginner friendly</Badge> : null}
          </div>
          <BookmarkButton programId={program.id} programTitle={program.title} className="-mt-1 -mr-1" />
        </div>

        <div className="flex flex-col gap-1.5">
          <CardTitle className="text-lg">
            <Link
              href={'/programs/' + program.id}
              prefetch={priority}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {program.title}
            </Link>
          </CardTitle>
          <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
            <Building2 className="size-3.5 shrink-0" />
            {program.organization}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">{program.description}</p>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex flex-col gap-0.5">
            <dt className="mono-label text-muted-foreground">Stipend</dt>
            <dd className="font-medium">{program.stipend}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="mono-label text-muted-foreground">Duration</dt>
            <dd className="flex items-center gap-1 font-medium">
              <Clock className="size-3.5 shrink-0" />
              {program.duration}
            </dd>
          </div>
        </dl>

        <TagList tags={program.tags} max={3} />
      </CardContent>

      <CardFooter className="flex-wrap gap-2 pt-1">
        <DeadlinePill deadlineDate={program.deadlineDate} status={program.status} />
        <Badge variant="muted">{difficultyLabel[program.difficulty]}</Badge>
        {program.worldwide ? (
          <Badge variant="outline" className="gap-1">
            <Globe2 className="size-3" />
            Worldwide
          </Badge>
        ) : null}
      </CardFooter>
    </Card>
  );
}
