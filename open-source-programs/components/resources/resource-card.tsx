import { Star } from 'lucide-react';
import { ExternalLink } from '@/components/shared/external-link';
import { FavouriteButton } from '@/components/shared/favourite-button';
import { TagList } from '@/components/shared/tag-list';
import { Thumbnail } from '@/components/shared/thumbnail';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { RESOURCE_CATEGORIES } from '@/constants';
import type { Resource } from '@/types';
import { difficultyLabel, resourceTypeLabel } from '@/utils/format';

const DIFFICULTY_VARIANT = {
  beginner: 'success',
  intermediate: 'brand',
  advanced: 'warning',
} as const;

export function ResourceCard({ resource }: { resource: Resource }) {
  const category = RESOURCE_CATEGORIES.find((entry) => entry.id === resource.category);

  return (
    <Card className="hover:border-brand/40 h-full transition-colors">
      <CardHeader className="gap-3 pb-3">
        <div className="flex items-start gap-3">
          <Thumbnail initials={resource.initials} accent={resource.accent} />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <h3 className="text-sm leading-snug font-semibold">
              <ExternalLink href={resource.link}>{resource.title}</ExternalLink>
            </h3>
            <span className="text-muted-foreground truncate text-xs">{resource.author}</span>
          </div>
          <FavouriteButton resourceId={resource.id} title={resource.title} />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={DIFFICULTY_VARIANT[resource.difficulty]}>{difficultyLabel[resource.difficulty]}</Badge>
          <Badge variant="muted">{resourceTypeLabel[resource.type]}</Badge>
          {category ? <Badge variant="outline">{category.label}</Badge> : null}
          {resource.free ? <Badge variant="outline">Free</Badge> : <Badge variant="warning">Paid</Badge>}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 pb-4">
        <p className="text-muted-foreground text-sm leading-relaxed">{resource.description}</p>
        <p className="border-brand/40 text-foreground/90 border-l-2 pl-3 text-xs leading-relaxed italic">
          {resource.why}
        </p>
        <TagList tags={resource.tags} max={4} />
      </CardContent>

      <CardFooter className="text-muted-foreground justify-between text-xs">
        <span className="flex items-center gap-1">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          <span className="text-foreground font-medium tabular-nums">{resource.rating.toFixed(1)}</span>
        </span>
        <span>{resource.duration}</span>
        <span>Updated {resource.updated}</span>
      </CardFooter>
    </Card>
  );
}
