import type { Metadata } from 'next';
import { getPublicPart } from '@/lib/seoParts';
import { SITE_NAME, absoluteUrl, jsonLdString, pageMetadata } from '@/lib/site';

type Props = {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
};

function summarise(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { id } = await params;
  const part = await getPublicPart(id);

  if (!part) {
    return { title: 'Part Not Found', robots: { index: false, follow: true } };
  }

  const models = part.vehicleModels.slice(0, 4).join(', ');
  const description = summarise(
    `Genuine ${part.name}${models ? ` for ${part.brand} ${models}` : ''}. ${part.description} Available at Janatha Motors, Panchikawatta, Colombo 10 with island-wide delivery.`
  );
  // e.g. "Engine Air Filter for Perodua Viva" – brand + model are what people search for
  const titleModels = part.vehicleModels.slice(0, 2).join(' / ');
  const title = titleModels ? `${part.name} for ${part.brand} ${titleModels}` : `${part.name} – ${part.brand}`;
  const base = pageMetadata({ title, description, path: `/parts/${part.id}` });
  const image = { url: absoluteUrl(part.image), alt: part.name };

  return {
    ...base,
    // Absolute: the /parts layout sets a plain title, so the root "%s | Janatha Motors" template doesn't reach here
    title: { absolute: `${title} | ${SITE_NAME}` },
    openGraph: { ...base.openGraph, images: [image] },
    twitter: { ...base.twitter, images: [image.url] },
  };
}

export default async function PartLayout({ params, children }: Props) {
  const { id } = await params;
  const part = await getPublicPart(id);

  const jsonLd = part
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            name: part.name,
            image: [absoluteUrl(part.image)],
            description: part.description,
            category: part.category,
            brand: { '@type': 'Brand', name: part.brand },
            url: absoluteUrl(`/parts/${part.id}`),
            itemCondition: 'https://schema.org/NewCondition',
            offers: {
              '@type': 'Offer',
              url: absoluteUrl(`/parts/${part.id}`),
              availability:
                part.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              itemCondition: 'https://schema.org/NewCondition',
              areaServed: { '@type': 'Country', name: 'Sri Lanka' },
              seller: { '@type': 'Organization', name: SITE_NAME },
            },
            isAccessoryOrSparePartFor: part.vehicleModels.map((model) => ({
              '@type': 'Vehicle',
              name: `${part.brand} ${model}`,
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Parts Catalog', item: absoluteUrl('/parts') },
              { '@type': 'ListItem', position: 3, name: part.name, item: absoluteUrl(`/parts/${part.id}`) },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      )}
      {children}
    </>
  );
}
