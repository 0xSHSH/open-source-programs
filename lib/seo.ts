import type { Metadata } from 'next';
import { siteConfig } from '@/constants';

interface BuildMetadataInput {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

export function buildMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  type = 'website',
}: BuildMetadataInput): Metadata {
  const url = siteConfig.url + path;
  return {
    title,
    description,
    keywords: [
      'open source programs',
      'gsoc 2026',
      'outreachy',
      'lfx mentorship',
      'open source internships',
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: title + ' | ' + siteConfig.name,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: title + ' | ' + siteConfig.name,
      description,
    },
  };
}

export function programJsonLd(input: {
  name: string;
  description: string;
  organization: string;
  url: string;
  applicationDeadline: string | null;
  isPaid: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: input.name,
    description: input.description,
    provider: { '@type': 'Organization', name: input.organization },
    url: input.url,
    applicationDeadline: input.applicationDeadline ?? undefined,
    programPrerequisites: 'Open source contribution interest',
    occupationalCategory: 'Software Engineering',
    offers: input.isPaid
      ? { '@type': 'Offer', category: 'Stipend', availability: 'https://schema.org/InStock' }
      : undefined,
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: siteConfig.url + '/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };
}
