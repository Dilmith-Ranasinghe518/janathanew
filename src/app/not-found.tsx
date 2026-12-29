import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Car, Home, Search, Wrench } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description: 'The requested page or spare part could not be found on Janatha Motors.',
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-[#0B0E14] text-white py-20 sm:py-28">
      <div className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#E51D24]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-bold uppercase tracking-wider text-red-400">
          <Wrench className="w-3.5 h-3.5" />
          <span>404 · Route Not Found</span>
        </span>

        <h1 className="mt-6 text-4xl sm:text-6xl font-black tracking-tight">
          We couldn&apos;t find that <span className="text-[#E51D24]">part or page.</span>
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-300 leading-relaxed">
          The item may have moved or is only available at our Panchikawatta counters. Browse our genuine catalog below or message our counter specialists on WhatsApp.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E51D24] hover:bg-[#c8141a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/parts"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Browse Parts Catalog</span>
          </Link>
          <a
            href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20a%20spare%20part."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <Link
            href="/shop-by-model"
            className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#E51D24]/60 transition-colors"
          >
            <Car className="w-5 h-5 text-[#E51D24]" />
            <h2 className="mt-3 text-sm font-bold text-white">Shop by Model</h2>
            <p className="mt-1 text-xs text-gray-400">Perodua Axia, Bezza, Viva, Kelisa &amp; Proton lineup.</p>
          </Link>
          <Link
            href="/tracking"
            className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#E51D24]/60 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-emerald-400" />
            <h2 className="mt-3 text-sm font-bold text-white">Track Order</h2>
            <p className="mt-1 text-xs text-gray-400">Check live Prompt Xpress courier status.</p>
          </Link>
          <Link
            href="/contact"
            className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#E51D24]/60 transition-colors"
          >
            <Wrench className="w-5 h-5 text-amber-400" />
            <h2 className="mt-3 text-sm font-bold text-white">Colombo 10 Stores</h2>
            <p className="mt-1 text-xs text-gray-400">Panchikawatta Rd &amp; Mohideen Masjid Rd branches.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
