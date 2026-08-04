import { ArrowLeft, Compass, Rocket, Search } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const SUGGESTIONS = [
  { href: '/programs', label: 'Browse all programs', icon: Rocket },
  { href: '/timeline', label: 'Check the deadline timeline', icon: Compass },
  { href: '/search', label: 'Search the whole directory', icon: Search },
];

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-8 py-20 text-center">
      <div className="flex flex-col items-center gap-3">
        <span className="mono-label text-brand">Error 404</span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page was never merged</h1>
        <p className="text-muted-foreground max-w-md leading-relaxed">
          The page you are looking for does not exist. It may have been renamed, or the program it described has
          finished its cycle.
        </p>
      </div>

      <div className="grid w-full max-w-xl gap-3 sm:grid-cols-3">
        {SUGGESTIONS.map((suggestion) => (
          <Card key={suggestion.href} className="hover:border-brand/40 p-0 transition-colors">
            <Link href={suggestion.href} className="flex h-full flex-col items-center gap-2 p-4 text-sm">
              <suggestion.icon className="text-brand size-4" />
              {suggestion.label}
            </Link>
          </Card>
        ))}
      </div>

      <Button asChild variant="brand">
        <Link href="/">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
      </Button>
    </div>
  );
}
