import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Track Your Order',
  description:
    'Track your Janatha Motors spare parts delivery. Enter your Prompt Xpress tracking number to see the latest status and full delivery history.',
  path: '/tracking',
});

export default function TrackingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
