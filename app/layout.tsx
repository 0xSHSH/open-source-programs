import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { BackToTop } from '@/components/layout/back-to-top';
import { CommandPalette } from '@/components/layout/command-palette';
import { KeyboardShortcutsDialog } from '@/components/layout/keyboard-shortcuts-dialog';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { TooltipProvider } from '@/components/ui/tooltip';
import { siteConfig } from '@/constants';
import { websiteJsonLd } from '@/lib/seo';
import { AppProviders } from '@/providers/app-providers';
import '@/styles/globals.css';

export const revalidate = 300;

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name + ' \u2014 ' + siteConfig.tagline,
    template: '%s | ' + siteConfig.name,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.creator }],
  creator: siteConfig.creator,
  keywords: [
    'open source programs',
    'gsoc 2027',
    'outreachy',
    'lfx mentorship',
    'mlh fellowship',
    'open source internships',
    'paid open source',
    'hacktoberfest',
  ],
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/favicon.svg' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfdfd' },
    { media: '(prefers-color-scheme: dark)', color: '#111213' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable + ' ' + jetbrainsMono.variable}>
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          // Structured data is static and generated on the server.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <AppProviders>
          <TooltipProvider>
            <a
              href="#main"
              className="bg-brand text-brand-foreground focus:ring-ring sr-only rounded-md px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:ring-2"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
              {children}
            </main>
            <SiteFooter />
            <BackToTop />
            <CommandPalette />
            <KeyboardShortcutsDialog />
          </TooltipProvider>
        </AppProviders>
      </body>
    </html>
  );
}
