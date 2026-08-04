'use client';

import { useTrackView } from '@/hooks/use-recently-viewed';

export function ViewTracker({
  id,
  title,
  href,
  subtitle,
}: {
  id: string;
  title: string;
  href: string;
  subtitle: string;
}) {
  useTrackView({ id, title, href, subtitle });
  return null;
}
