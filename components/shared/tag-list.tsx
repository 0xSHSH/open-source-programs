import { Badge } from '@/components/ui/badge';

export function TagList({ tags, max = 4 }: { tags: string[]; max?: number }) {
  const visible = tags.slice(0, max);
  const hidden = tags.length - visible.length;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visible.map((tag) => (
        <Badge key={tag} variant="muted" className="font-mono text-[0.6875rem] lowercase">
          {tag}
        </Badge>
      ))}
      {hidden > 0 ? (
        <Badge variant="outline" className="font-mono text-[0.6875rem]">
          +{hidden}
        </Badge>
      ) : null}
    </div>
  );
}
