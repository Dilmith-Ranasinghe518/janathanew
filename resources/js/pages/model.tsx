import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Car, PhoneCall, ShieldCheck, Truck } from 'lucide-react';
import { HomeFaq } from '@/components/HomeFaq';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { getPublicModelBySlug, getPublicModels } from '@/lib/seoParts';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  jsonLdString,
  pageMetadata,
} from '@/lib/site';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

function buildModelFaqs(brand: string, name: string, years: string) {
  return [
    {
      question: `Are ${brand} ${name} spare parts at Janatha Motors 100% genuine?`,
      answer: `Yes. Janatha Motors supplies genuine factory-imported ${brand} ${name} (${years}) components with manufacturer serial verification from our Colombo 10 counters.`,
    },
    {
      question: `How can I verify a part fits my ${brand} ${name} before ordering?`,
      answer: `Send your ${brand} ${name} chassis number or year via WhatsApp (+94 76 132 1950) or call 071 319 0234. Our Panchikawatta specialists cross-check official EPC diagrams before dispatch.`,
    },
    {
      question: `Do you deliver ${brand} ${name} spare parts outside Colombo?`,
      answer: `Yes. We dispatch genuine ${brand} ${name} parts island-wide across all 25 districts in Sri Lanka via Prompt Xpress courier with online order tracking.`,
    },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPublicModelBySlug(slug);
  if (!result) {
    return { title: 'Model Not Found', robots: { index: false, follow: true } };
  }

  const { model, parts } = result;
  const title = `${model.brand} ${model.name} Spare Parts in Sri Lanka`;
  const description = `Shop genuine ${model.brand} ${model.name} (${model.generationYears}) spare parts at Janatha Motors, Panchikawatta, Colombo 10. ${parts.length > 0 ? `${parts.length}+ verified parts` : 'Full range'} with island-wide courier delivery.`;
  const base = pageMetadata({ title, description, path: `/models/${model.slug}` });
  const ogImage = model.image ? { url: absoluteUrl(model.image), alt: title } : DEFAULT_OG_IMAGE;

  return {
    ...base,
    keywords: [
      `${model.brand} ${model.name} spare parts Sri Lanka`,
      `${model.name} genuine parts Colombo`,
      `${model.name} parts Panchikawatta`,
      `Janatha Motors ${model.name}`,
    ],
    openGraph: { ...base.openGraph, images: [ogImage] },
    twitter: { ...base.twitter, images: [ogImage.url] },
  };
}

export default async function ModelDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getPublicModelBySlug(slug);
  if (!result) notFound();

  const { model, parts } = result;
  const faqs = buildModelFaqs(model.brand, model.name, model.generationYears);
  const url = absoluteUrl(`/models/${model.slug}`);
  const isPerodua = model.brand === 'Perodua';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${model.brand} ${model.name} Genuine Spare Parts`,
        description: model.description,
        url,
        isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: parts.slice(0, 24).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: absoluteUrl(`/parts/${p._id}`),
            name: p.name,
          })),
        },
      },
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Shop by Model', path: '/shop-by-model' },
        { name: `${model.brand} ${model.name}`, path: `/models/${model.slug}` },
      ]),
      faqSchema(faqs),
    ],
  };

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }} />

      {/* Hero Header */}
      <section className="bg-[#0B0E14] text-white border-b border-gray-800 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/shop-by-model" className="hover:text-white">Shop by Model</Link>
            <span>/</span>
            <span className="text-white font-semibold">{model.brand} {model.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 text-xs font-bold uppercase tracking-wider">
                <Car className="w-3.5 h-3.5 text-[#E51D24]" />
                <span>{model.brand} Genuine Fitment · {model.generationYears}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                {model.brand} {model.name}{' '}
                <span className="text-[#E51D24]">Spare Parts</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                {model.description} Available at {SITE_NAME}, Panchikawatta, Colombo 10 with chassis-verified fitment and island-wide delivery across Sri Lanka.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/94761321950?text=${encodeURIComponent(
                    `Hi Janatha Motors, I am looking for genuine spare parts for ${model.brand} ${model.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Inquire {model.name} Parts on WhatsApp</span>
                </a>
                <a
                  href="tel:+94713190234"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-[#FF6B6B]" />
                  <span>071 319 0234</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#E51D24] flex-shrink-0" />
                  <span>100% Genuine Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Island-Wide Courier</span>
                </div>
              </div>
            </div>

            {model.image && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-gray-900 shadow-2xl">
                  <img
                    src={model.image}
                    alt={`${model.brand} ${model.name} genuine spare parts`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-3 py-1 rounded-md text-xs font-bold text-white uppercase tracking-wider ${
                        isPerodua ? 'bg-[#E51D24]' : 'bg-[#0F2C59]'
                      }`}
                    >
                      {model.brand}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Matching Genuine Parts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Verified Parts for {model.brand} {model.name}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {parts.length > 0
                ? `${parts.length} matching genuine components listed online—more stock available at our Colombo 10 counters.`
                : 'Our full counter stock is available via WhatsApp or phone inquiry with chassis verification.'}
            </p>
          </div>
          <Link
            href={`/parts?model=${encodeURIComponent(model.name)}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E51D24] hover:underline"
          >
            <span>Open in Full Parts Filter</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {parts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parts.map((part) => (
              <Link
                key={part._id}
                href={`/parts/${part._id}`}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-48 bg-white border-b border-gray-100 flex items-center justify-center p-4">
                    <img
                      src={part.image}
                      alt={part.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        part.stock > 0 ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                      }`}
                    >
                      {part.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-medium text-gray-500">{part.category}</span>
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#E51D24] line-clamp-2 mt-1">
                      {part.name}
                    </h3>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#E51D24]">
                  <span className="text-gray-600 font-semibold">{part.warranty}</span>
                  <span>View Part →</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-gray-200 p-8 text-center space-y-4">
            <p className="text-sm font-bold text-gray-900">
              Need a specific {model.brand} {model.name} part right now?
            </p>
            <p className="text-xs text-gray-600 max-w-xl mx-auto">
              Not every counter item is published online. Message our Panchikawatta parts desk on WhatsApp with your chassis number or part description for instant stock verification.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-[#E51D24] text-white text-xs font-bold uppercase tracking-wider"
              >
                Send Part Inquiry
              </Link>
              <Link
                href="/parts"
                className="px-5 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-800 text-xs font-bold uppercase tracking-wider"
              >
                Browse All Parts
              </Link>
            </div>
          </div>
        )}
      </section>

      <HomeFaq
        items={faqs}
        heading={`${model.brand} ${model.name} Spare Parts FAQ`}
        subheading={`Answers for ${model.brand} ${model.name} owners and workshops across Sri Lanka.`}
      />
    </div>
  );
}
