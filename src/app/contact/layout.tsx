import type { Metadata } from 'next';
import { breadcrumbSchema, jsonLdString, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Our Colombo 10 Stores',
  description:
    'Visit Janatha Motors at Panchikawatta Road or Mohideen Masjid Road, Colombo 10. Call 071 319 0234 or WhatsApp 076 132 1950. Open Mon–Fri 9 AM–5 PM, Sat 9 AM–2:30 PM.',
  path: '/contact',
});

const breadcrumbs = breadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Contact Our Colombo 10 Stores', path: '/contact' },
]);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      {children}
    </>
  );
}
