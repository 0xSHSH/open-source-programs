'use client';

import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarClock,
  FileText,
  GraduationCap,
  Keyboard,
  Map as MapIcon,
  Moon,
  Rocket,
  Sun,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { STORAGE_KEYS } from '@/constants';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { SEARCH_KIND_LABELS, searchAll } from '@/lib/search';
import { useCommandPalette } from '@/providers/command-palette-provider';
import type { SearchKind } from '@/types';

const KIND_ICONS: Record<SearchKind, typeof Rocket> = {
  program: Rocket,
  resource: BookOpen,
  roadmap: MapIcon,
  article: FileText,
  organization: Building2,
};

const QUICK_LINKS = [
  { href: '/programs', label: 'Browse all programs', icon: Rocket },
  { href: '/timeline', label: 'Deadline timeline', icon: CalendarClock },
  { href: '/start-here', label: 'Start here roadmap', icon: GraduationCap },
  { href: '/resources', label: 'Learning resources', icon: BookOpen },
  { href: '/organizations', label: 'Organizations', icon: Building2 },
];

export function CommandPalette() {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const [query, setQuery] = useState('');
  const { open, setOpen, toggle, setHelpOpen } = useCommandPalette();
  const { value: recent, setValue: setRecent } = useLocalStorage<string[]>(STORAGE_KEYS.recentSearches, []);

  const results = useMemo(() => (query.trim().length > 1 ? searchAll(query, [], 12) : []), [query]);

  const grouped = useMemo(() => {
    const map = new Map<SearchKind, typeof results>();
    for (const result of results) {
      map.set(result.kind, [...(map.get(result.kind) ?? []), result]);
    }
    return [...map.entries()];
  }, [results]);

  const go = useCallback(
    (href: string, term?: string) => {
      setOpen(false);
      setQuery('');
      if (term) {
        setRecent((current) => [term, ...current.filter((entry) => entry !== term)].slice(0, 6));
      }
      if (href.startsWith('http')) {
        window.open(href, '_blank', 'noopener,noreferrer');
        return;
      }
      router.push(href);
    },
    [router, setOpen, setRecent],
  );

  const [wasOpen, setWasOpen] = useState(open);

  // Clear the query as soon as the palette closes, without an effect.
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setQuery('');
  }

  useKeyboardShortcuts({
    onPalette: () => toggle(),
    onSearchFocus: () => setOpen(true),
    onHelp: () => setHelpOpen(true),
    onSequence: (key) => {
      const routes: Record<string, string> = {
        p: '/programs',
        t: '/timeline',
        r: '/resources',
        s: '/start-here',
        b: '/bookmarks',
        h: '/',
      };
      const href = routes[key];
      if (href) router.push(href);
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent showClose={false} className="max-w-xl overflow-hidden p-0">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <Command shouldFilter={false} loop>
          <CommandInput
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Search programs, resources, organizations..."
          />
          <CommandList>
            {query.trim().length > 1 && results.length === 0 ? (
              <CommandEmpty>
                No matches for &quot;{query}&quot;. Try a broader term such as &quot;stipend&quot; or
                &quot;kubernetes&quot;.
              </CommandEmpty>
            ) : null}

            {grouped.map(([kind, items]) => {
              const Icon = KIND_ICONS[kind];
              return (
                <CommandGroup key={kind} heading={SEARCH_KIND_LABELS[kind]}>
                  {items.map((item) => (
                    <CommandItem key={item.id} value={item.id} onSelect={() => go(item.href, query)}>
                      <Icon className="text-muted-foreground" />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-medium">{item.title}</span>
                        <span className="text-muted-foreground truncate text-xs">{item.subtitle}</span>
                      </span>
                      <ArrowRight className="text-muted-foreground ml-auto size-3.5 opacity-0 transition-opacity data-[selected=true]:opacity-100" />
                    </CommandItem>
                  ))}
                </CommandGroup>
              );
            })}

            {!query ? (
              <>
                {recent.length > 0 ? (
                  <CommandGroup heading="Recent searches">
                    {recent.map((term) => (
                      <CommandItem key={term} value={'recent-' + term} onSelect={() => setQuery(term)}>
                        <FileText className="text-muted-foreground" />
                        {term}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ) : null}
                <CommandGroup heading="Jump to">
                  {QUICK_LINKS.map((link) => (
                    <CommandItem key={link.href} value={link.href} onSelect={() => go(link.href)}>
                      <link.icon className="text-muted-foreground" />
                      {link.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="Actions">
                  <CommandItem
                    value="toggle-theme"
                    onSelect={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                  >
                    {resolvedTheme === 'dark' ? (
                      <Sun className="text-muted-foreground" />
                    ) : (
                      <Moon className="text-muted-foreground" />
                    )}
                    Switch to {resolvedTheme === 'dark' ? 'light' : 'dark'} theme
                  </CommandItem>
                  <CommandItem
                    value="shortcuts"
                    onSelect={() => {
                      setOpen(false);
                      setHelpOpen(true);
                    }}
                  >
                    <Keyboard className="text-muted-foreground" />
                    View keyboard shortcuts
                  </CommandItem>
                </CommandGroup>
              </>
            ) : null}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
