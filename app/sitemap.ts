import type { MetadataRoute } from 'next';
import { CLINIC_CONFIG } from '@/lib/clinic-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CLINIC_CONFIG.siteUrl.replace(/\/$/, '');
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
