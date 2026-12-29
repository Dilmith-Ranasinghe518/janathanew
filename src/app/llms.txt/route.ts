import { getPublicModels, getPublicParts } from '@/lib/seoParts';
import {
  BRANCHES,
  DEFAULT_DESCRIPTION,
  FOUNDED_YEAR,
  HOME_FAQS,
  LEGAL_NAME,
  PHONE,
  SITE_NAME,
  SITE_URL,
  TAGLINE,
  WHATSAPP,
} from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [models, parts] = await Promise.all([
    getPublicModels(),
    getPublicParts(100),
  ]);

  const lines: string[] = [
    `# ${LEGAL_NAME} (${SITE_NAME})`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `- Website: ${SITE_URL}`,
    `- Tagline: ${TAGLINE} (Founded ${FOUNDED_YEAR})`,
    `- Phone: ${PHONE} | WhatsApp: https://wa.me/${WHATSAPP.replace(/\D/g, '')}`,
    `- Opening Hours: Monday–Friday 9:00 AM–5:00 PM, Saturday 9:00 AM–2:30 PM (Closed Sunday)`,
    `- Delivery: Island-wide courier across all 25 districts in Sri Lanka via Prompt Xpress (${SITE_URL}/tracking)`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
    '## Physical Stores (Colombo 10, Sri Lanka)',
    ...BRANCHES.map((b) => `- **${b.name}**: ${b.streetAddress}, Colombo 01000, Sri Lanka`),
    '',
    '## Core Pages',
    `- [Home](${SITE_URL}/): Genuine Perodua, Proton & Daihatsu spare parts overview`,
    `- [Genuine Spare Parts Catalog](${SITE_URL}/parts): Searchable catalog of genuine components`,
    `- [Shop by Vehicle Model](${SITE_URL}/shop-by-model): Filter spare parts by Perodua and Proton model`,
    `- [About Us](${SITE_URL}/about): History since ${FOUNDED_YEAR} and leadership`,
    `- [Contact & Branches](${SITE_URL}/contact): Store addresses, phone, WhatsApp, and part inquiry form`,
    `- [Track Your Order](${SITE_URL}/tracking): Prompt Xpress parcel tracking`,
    `- [Warranty & Returns](${SITE_URL}/legal/warranty-policy): Manufacturer warranty and 7-day exchange guidelines`,
    '',
    '## Supported Vehicle Models',
    ...models.map(
      (m) =>
        `- [${m.brand} ${m.name}](${SITE_URL}/models/${m.slug}) (${m.generationYears}): ${m.description}`
    ),
    '',
    '## Genuine Spare Parts Listed Online',
    ...parts.map(
      (p) =>
        `- [${p.name}](${SITE_URL}/parts/${p._id}) — ${p.brand} | ${p.category} | Models: ${p.vehicleModels.join(', ')} | ${p.stock > 0 ? 'In Stock' : 'Available on Order'}`
    ),
    '',
    '## Frequently Asked Questions',
    ...HOME_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
