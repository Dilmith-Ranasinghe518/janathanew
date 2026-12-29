import React from 'react';
import PartsCatalogClient from '@/components/PartsCatalogClient';
import { getPublicModels, getPublicParts } from '@/lib/seoParts';

export const dynamic = 'force-dynamic';

export default async function PartsPage() {
  const [initialParts, initialModels] = await Promise.all([
    getPublicParts(100),
    getPublicModels(),
  ]);

  return <PartsCatalogClient initialParts={initialParts} initialModels={initialModels} />;
}
