import React from 'react';
import HomeClient from '@/components/HomeClient';
import { getPublicModels, getPublicParts } from '@/lib/seoParts';
import { HOME_FAQS, faqSchema, jsonLdString } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [initialParts, initialModels] = await Promise.all([
    getPublicParts(8),
    getPublicModels(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema(HOME_FAQS)) }}
      />
      <HomeClient initialParts={initialParts} initialModels={initialModels} />
    </>
  );
}
