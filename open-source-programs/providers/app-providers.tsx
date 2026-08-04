'use client';

import type { ReactNode } from 'react';
import { CommandPaletteProvider } from '@/providers/command-palette-provider';
import { QueryProvider } from '@/providers/query-provider';
import { ThemeProvider } from '@/providers/theme-provider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <QueryProvider>
        <CommandPaletteProvider>{children}</CommandPaletteProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
