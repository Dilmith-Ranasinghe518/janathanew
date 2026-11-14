import type { MetadataRoute } from 'next';
import { getPublicPartsForSitemap } from '@/lib/seoParts';
import { SITE_URL } from '@/lib/site';

// Rebuild the sitemap at most once an hour so new parts are picked up
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/parts`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/shop-by-model`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/tracking`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/legal/warranty-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/terms-of-service`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/legal/privacy-policy`, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const parts = await getPublicPartsForSitemap();
  const partPages: MetadataRoute.Sitemap = parts.map((part) => ({
    url: `${SITE_URL}/parts/${part.id}`,
    lastModified: part.updatedAt ?? now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticPages, ...partPages];
}
