import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Genuine Spare Parts Catalog',
  description:
    'Browse genuine Perodua and Proton spare parts – engine, braking, suspension, filters, electrical, lighting and cooling parts – in stock in Colombo with island-wide delivery.',
  path: '/parts',
});

export default function PartsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
