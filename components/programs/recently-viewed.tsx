'use client';

import { History, X } from 'lucide-react';
import Link from 'next/link';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useRecentlyViewed } from '@/hooks/use-recently-viewed';

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const { recent, clear, hydrated } = useRecentlyViewed();
  const entries = recent.filter((entry) => entry.id !== excludeId);

  if (!hydrated || entries.length === 0) return null;

  return (
    <section className="flex flex-col gap-4" aria-labelledby="recently-viewed">
      <SectionHeading
        title="Recently viewed"
        eyebrow="Your history"
        className="items-center"
      >
        <Button variant="ghost" size="sm" onClick={clear}>
          <X className="size-3.5" />
          Clear
        </Button>
      </SectionHeading>
      <div className="card-grid">
        {entries.map((entry) => (
          <Card key={entry.id} className="hover:border-brand/40 p-4 transition-colors">
            <Link href={entry.href} className="flex flex-col gap-1">
              <span className="text-muted-foreground mono-label flex items-center gap-1.5">
                <History className="size-3" />
                {entry.subtitle}
              </span>
              <span className="text-sm font-medium">{entry.title}</span>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
