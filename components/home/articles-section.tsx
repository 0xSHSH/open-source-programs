import { FileText } from 'lucide-react';
import { ExternalLink } from '@/components/shared/external-link';
import { SectionHeading } from '@/components/shared/section-heading';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { Article } from '@/types';

export function ArticlesSection({ articles }: { articles: Article[] }) {
  return (
    <section aria-labelledby="articles-heading" className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Reading list"
        title="Essays that make you a better contributor"
        description="Field tested guides on getting selected, writing reviewable pull requests and sustaining a project."
      />
      <div className="card-grid">
        {articles.map((article) => (
          <Card key={article.id} className="p-4">
            <div className="flex flex-col gap-2">
              <span className="text-muted-foreground mono-label flex items-center gap-1.5">
                <FileText className="size-3" />
                {article.source}
              </span>
              <h3 className="text-sm leading-snug font-semibold">
                <ExternalLink href={article.url}>{article.title}</ExternalLink>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{article.summary}</p>
              <div className="mt-1 flex items-center gap-2">
                <Badge variant="muted">{article.readingTime}</Badge>
                <Badge variant="outline">{article.topic}</Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
