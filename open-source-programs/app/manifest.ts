import type { MetadataRoute } from 'next';
import { siteConfig } from '@/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#111213',
    theme_color: '#111213',
    categories: ['education', 'developer', 'productivity'],
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
