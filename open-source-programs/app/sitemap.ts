import type { MetadataRoute } from 'next';
import { siteConfig } from '@/constants';
import { getAllPrograms } from '@/lib/programs';
import { RESOURCE_CATEGORIES } from '@/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = ['', '/programs', '/timeline', '/resources', '/start-here', '/search', '/organizations', '/bookmarks'].map(
    (route) => ({
      url: siteConfig.url + route,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    }),
  );

  const programRoutes = getAllPrograms().map((program) => ({
    url: siteConfig.url + '/programs/' + program.id,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const categoryRoutes = RESOURCE_CATEGORIES.map((category) => ({
    url: siteConfig.url + '/resources?category=' + category.id,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...programRoutes, ...categoryRoutes];
}
