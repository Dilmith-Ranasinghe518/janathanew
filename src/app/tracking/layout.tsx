import type { Metadata } from 'next';
import { breadcrumbSchema, jsonLdString, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Track Your Order',
  description:
    'Track your Janatha Motors spare parts delivery. Enter your Prompt Xpress tracking number to see the latest status and full delivery history.',
  path: '/tracking',
});

const breadcrumbs = breadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Track Your Order', path: '/tracking' },
]);

export default function TrackingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      {children}
    </>
  );
}
