import type { Metadata } from 'next';

// Internal management portal: keep it out of search engines
export const metadata: Metadata = {
  title: 'Management Portal',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
