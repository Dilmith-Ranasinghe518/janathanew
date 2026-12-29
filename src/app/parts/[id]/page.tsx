import React from 'react';
import { notFound } from 'next/navigation';
import PartDetailClient from '@/components/PartDetailClient';
import { getPublicPartWithRelated } from '@/lib/seoParts';

export const dynamic = 'force-dynamic';

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getPublicPartWithRelated(id);

  if (!result) {
    notFound();
  }

  return <PartDetailClient part={result.part} related={result.related} />;
}
