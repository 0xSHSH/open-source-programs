'use client';

import { Bookmark } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MobileNav } from '@/components/layout/mobile-nav';
import { SearchTrigger } from '@/components/layout/search-trigger';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { NAV_LINKS, siteConfig } from '@/constants';
import { useBookmarks } from '@/hooks/use-bookmarks';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const { bookmarks, hydrated } = useBookmarks();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b border-transparent transition-colors duration-300',
        scrolled && 'bg-background/85 border-border backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <span className="bg-brand text-brand-foreground grid size-6 place-items-center rounded-md text-[0.625rem] font-bold">
            OS
          </span>
          <span className="hidden text-sm sm:inline">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'hover:text-foreground hover:bg-muted rounded-md px-3 py-1.5 text-sm transition-colors',
                  active ? 'text-foreground bg-muted' : 'text-muted-foreground',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <SearchTrigger className="hidden w-56 lg:flex" label="Search..." />
          <Button asChild variant="ghost" size="icon-sm" className="relative" aria-label="Bookmarks">
            <Link href="/bookmarks">
              <Bookmark className="size-4" />
              {hydrated && bookmarks.length > 0 ? (
                <Badge
                  variant="brand"
                  className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[0.625rem] leading-none"
                >
                  {bookmarks.length}
                </Badge>
              ) : null}
            </Link>
          </Button>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
