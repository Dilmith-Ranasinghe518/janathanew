'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (error?.digest) {
      console.error('Janatha Motors route error:', error.digest);
    }
  }, [error]);

  return (
    <section className="relative overflow-hidden bg-[#0B0E14] text-white py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#E51D24]/20 blur-[120px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Temporary Page Error</span>
        </span>

        <h1 className="mt-6 text-3xl sm:text-5xl font-black tracking-tight">
          Something interrupted <span className="text-[#E51D24]">this view.</span>
        </h1>
        <p className="mt-4 max-w-lg mx-auto text-sm sm:text-base text-gray-300 leading-relaxed">
          Please retry loading the page. If you need spare parts assistance right away, our Colombo 10 counter team is ready on WhatsApp.
        </p>

        {error?.digest && (
          <p className="mt-4 inline-block rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-gray-400">
            Reference: #{error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 px-6 py-3 rounded-xl bg-[#E51D24] hover:bg-[#c8141a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <a
            href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20need%20help%20checking%20a%20spare%20part."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp Support</span>
          </a>
        </div>
      </div>
    </section>
  );
}
