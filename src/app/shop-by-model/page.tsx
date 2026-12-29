import React from 'react';
import ShopByModelClient from '@/components/ShopByModelClient';
import { getPublicModels } from '@/lib/seoParts';

export const dynamic = 'force-dynamic';

export default async function ShopByModelPage() {
  const initialModels = await getPublicModels();
  return <ShopByModelClient initialModels={initialModels} />;
}
