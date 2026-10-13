import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/QuickInquiryModal';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { RecaptchaScript } from '@/components/Recaptcha';
import {
  DEFAULT_DESCRIPTION,
  LEGAL_NAME,
  SEO_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  jsonLdString,
  organizationJsonLd,
} from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Janatha Motors | Genuine Perodua & Proton Spare Parts in Sri Lanka',
    template: '%s | Janatha Motors',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SEO_KEYWORDS,
  authors: [{ name: LEGAL_NAME }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  category: 'Automotive',
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, address: true, email: false },
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    url: '/',
    siteName: SITE_NAME,
    title: 'Janatha Motors | Genuine Perodua & Proton Spare Parts in Sri Lanka',
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Janatha Motors | Genuine Perodua & Proton Spare Parts in Sri Lanka',
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/logo.png', sizes: 'any', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#FAFAFA] text-[#181D27] min-h-screen flex flex-col justify-between selection:bg-[#E51D24] selection:text-white">
        {/* Business structured data (Organization, both store branches, WebSite search) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd()) }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <GoogleAnalytics />
        <RecaptchaScript />
      </body>
    </html>
  );
}
