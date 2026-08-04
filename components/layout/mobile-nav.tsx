'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { NAV_LINKS, siteConfig } from '@/constants';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the drawer whenever the route changes (React's recommended
  // "adjust state during render" pattern - no effect required).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open navigation menu">
          <Menu className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-6">
        <SheetTitle className="text-sm font-semibold tracking-tight">{siteConfig.name}</SheetTitle>
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <SheetClose asChild key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'hover:bg-muted flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors',
                    active && 'bg-muted',
                  )}
                >
                  <span className={cn('text-sm font-medium', active && 'text-brand')}>{link.label}</span>
                  <span className="text-muted-foreground text-xs">{link.description}</span>
                </Link>
              </SheetClose>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-2">
          <SheetClose asChild>
            <Button asChild variant="outline" size="sm">
              <Link href="/bookmarks">Bookmarks</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button asChild variant="brand" size="sm">
              <Link href="/search">Global search</Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
