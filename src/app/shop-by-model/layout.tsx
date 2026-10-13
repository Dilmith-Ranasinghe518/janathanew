import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Shop Spare Parts by Vehicle Model',
  description:
    'Find genuine spare parts for your Perodua Axia, Bezza, Viva Elite, Kelisa, Kenari, Ativa, Aruz or Proton Saga, Wira and Gen 2 – matched to your exact vehicle.',
  path: '/shop-by-model',
});

export default function ShopByModelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
