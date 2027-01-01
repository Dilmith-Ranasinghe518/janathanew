// Central business details used for SEO metadata, structured data, sitemap and robots.

// Set NEXT_PUBLIC_SITE_URL to override the canonical origin in preview/staging.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.janathamotors.com').replace(/\/$/, '');

export const SITE_NAME = 'Janatha Motors';
export const LEGAL_NAME = 'Janatha Motors (Pvt) Ltd';
export const TAGLINE = 'Your trusted spare parts partner since 1978';
export const FOUNDED_YEAR = 1978;

export const DEFAULT_DESCRIPTION =
  'Janatha Motors (Pvt) Ltd, Panchikawatta, Colombo 10 – genuine Perodua, Proton and Daihatsu spare parts since 1978. Parts for Axia, Bezza, Viva Elite, Kelisa, Kenari, Myvi, Saga, Wira and more, with island-wide delivery across Sri Lanka.';

export const PHONE = '+94713190234';
export const WHATSAPP = '+94761321950';

export const SOCIAL_PROFILES = [
  'https://web.facebook.com/janathamotors/',
  'https://ikman.lk/en/shops/janatha-motors',
];

export const BRANCHES = [
  {
    id: 'panchikawatta',
    name: 'Janatha Motors – Panchikawatta (Main Store)',
    streetAddress: 'Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Road',
    hasMap: 'https://www.google.com/maps/search/?api=1&query=Janatha+Motors+155+Panchikawatta+Road+Colombo+10',
  },
  {
    id: 'mohideen-masjid',
    name: 'Janatha Motors – Mohideen Masjid Road',
    streetAddress: 'No. 225, 25 Mohideen Masjid Road',
    hasMap: 'https://www.google.com/maps/search/?api=1&query=225+Mohideen+Masjid+Road+Colombo+10',
  },
];

export const HOME_FAQS = [
  {
    question: 'Which vehicle brands and models does Janatha Motors supply spare parts for?',
    answer:
      'Janatha Motors specializes in genuine spare parts for Perodua (Axia, Bezza, Viva, Viva Elite, Kelisa, Kenari, Myvi, Ativa, Aruz), Proton (Saga, Wira, Gen 2, Persona), and Daihatsu models in Sri Lanka.',
  },
  {
    question: 'Where are Janatha Motors branches located and what are your opening hours?',
    answer:
      'We operate two physical stores in Colombo 10: Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Road (Main Store) and No. 225, 25 Mohideen Masjid Road. Open Monday–Friday 9:00 AM–5:00 PM and Saturday 9:00 AM–2:30 PM.',
  },
  {
    question: 'How do you verify that a spare part fits my exact car?',
    answer:
      'Share your vehicle model, year, or chassis number via WhatsApp (+94 76 132 1950) or our online Part Inquiry form. Our Panchikawatta counter specialists cross-verify compatibility with official EPC diagrams before dispatch.',
  },
  {
    question: 'Do you deliver genuine spare parts outside Colombo?',
    answer:
      'Yes. We offer island-wide door-to-door courier delivery across all 25 districts in Sri Lanka via Prompt Xpress, with order tracking available online at /tracking.',
  },
];

export const OPENING_HOURS = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
  { days: ['Saturday'], opens: '09:00', closes: '14:30' },
];

export const SEO_KEYWORDS = [
  'Janatha Motors',
  'Perodua spare parts Sri Lanka',
  'Proton spare parts Sri Lanka',
  'Daihatsu spare parts Sri Lanka',
  'Viva Elite spare parts',
  'Perodua Axia parts',
  'Perodua Bezza parts',
  'Kelisa spare parts',
  'Kenari spare parts',
  'Proton Saga parts',
  'Panchikawatta spare parts',
  'genuine car parts Colombo',
  'auto parts Sri Lanka',
];

/** Absolute URL for a site path or an already-absolute URL. */
export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/** Serialises JSON-LD safely for a <script> tag (escapes `<` to prevent HTML injection). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** Schema.org AutoPartsStore graph: the company plus each physical branch. */
export function organizationJsonLd() {
  const address = (streetAddress: string) => ({
    '@type': 'PostalAddress',
    streetAddress,
    addressLocality: 'Colombo 10',
    addressRegion: 'Western Province',
    postalCode: '01000',
    addressCountry: 'LK',
  });

  const openingHoursSpecification = OPENING_HOURS.map((slot) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: LEGAL_NAME,
        alternateName: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl('/logo.png'),
        foundingDate: String(FOUNDED_YEAR),
        founder: { '@type': 'Person', name: 'Nelson Perera', image: absoluteUrl('/images/leadership/nelson-perera.jpg') },
        employee: { '@type': 'Person', name: 'Thushara Perera', jobTitle: 'Managing Director', image: absoluteUrl('/images/leadership/thushara-perera.jpg') },
        telephone: PHONE,
        sameAs: SOCIAL_PROFILES,
        knowsAbout: [
          'Perodua Spare Parts',
          'Proton Spare Parts',
          'Daihatsu Spare Parts',
          'Genuine Automotive Spare Parts Sri Lanka',
          'Island-Wide Auto Parts Courier Delivery',
        ],
        contactPoint: [
          { '@type': 'ContactPoint', telephone: PHONE, contactType: 'sales', areaServed: 'LK', availableLanguage: ['en', 'si', 'ta'] },
          { '@type': 'ContactPoint', telephone: WHATSAPP, contactType: 'customer support', areaServed: 'LK' },
        ],
      },
      ...BRANCHES.map((branch) => ({
        '@type': 'AutoPartsStore',
        '@id': `${SITE_URL}/#store-${branch.id}`,
        name: branch.name,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        url: SITE_URL,
        image: absoluteUrl('/logo.png'),
        telephone: PHONE,
        priceRange: '$$',
        hasMap: branch.hasMap,
        address: address(branch.streetAddress),
        areaServed: [
          { '@type': 'City', name: 'Colombo' },
          { '@type': 'AdministrativeArea', name: 'Western Province' },
          { '@type': 'Country', name: 'Sri Lanka' },
        ],
        openingHoursSpecification,
      })),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/parts?search={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

// Generated by app/opengraph-image.tsx; page-level openGraph replaces the parent's, so pages re-attach it
export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Janatha Motors (Pvt) Ltd – Your trusted spare parts partner since 1978',
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
}

/**
 * Per-page metadata with its own canonical URL and social preview text.
 * Every route sets this so pages never inherit the home page's canonical URL.
 */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function pageMetadata({ title, description, path }: PageMetaInput) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website' as const,
      locale: 'en_LK',
      siteName: SITE_NAME,
      url: path,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
