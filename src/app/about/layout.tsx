import type { Metadata } from 'next';
import { breadcrumbSchema, jsonLdString, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'About Us – Since 1978',
  description:
    'Founded in 1978 by the late Mr. Nelson Perera and led today by Managing Director Mr. Thushara Perera, Janatha Motors is Panchikawatta’s trusted source for genuine Perodua and Proton spare parts.',
  path: '/about',
});

const breadcrumbs = breadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
]);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      {children}
    </>
  );
}
