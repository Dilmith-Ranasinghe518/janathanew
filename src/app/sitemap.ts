import type { MetadataRoute } from 'next';
import { getPublicModels, getPublicPartsForSitemap } from '@/lib/seoParts';
import { SITE_URL } from '@/lib/site';

// Always serve fresh parts and vehicle models in /sitemap.xml
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/parts`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/shop-by-model`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/tracking`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/legal/warranty-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/terms-of-service`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/legal/privacy-policy`, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const [models, parts] = await Promise.all([
    getPublicModels(),
    getPublicPartsForSitemap(),
  ]);

  const modelPages: MetadataRoute.Sitemap = models
    .filter((m) => m.slug)
    .map((m) => ({
      url: `${SITE_URL}/models/${m.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    }));

  const partPages: MetadataRoute.Sitemap = parts.map((part) => ({
    url: `${SITE_URL}/parts/${part.id}`,
    lastModified: part.updatedAt ?? now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticPages, ...modelPages, ...partPages];
}
