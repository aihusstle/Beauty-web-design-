import type { MetadataRoute } from 'next';
import { CLINIC_CONFIG } from '@/lib/clinic-config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${CLINIC_CONFIG.siteUrl}/sitemap.xml`,
  };
}
