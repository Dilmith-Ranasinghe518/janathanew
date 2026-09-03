'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Car,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0B0E14] text-white overflow-hidden border-b border-gray-800">
      {/* Background Lighting & Matrix Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Ambient Top Glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] sm:w-[700px] h-[400px] sm:h-[500px] bg-[#E51D24]/15 rounded-full blur-[120px] sm:blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] sm:w-[400px] h-[200px] sm:h-[300px] bg-red-600/10 rounded-full blur-[100px]" />
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        {/* Gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0E14]/60 to-[#0B0E14]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16 pb-8 sm:pb-14 text-center">
        {/* Live Top Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-gray-200 text-[11px] sm:text-xs font-semibold backdrop-blur-md shadow-inner mb-4 sm:mb-6">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E51D24]" />
          </span>
          <span className="text-red-400 font-bold uppercase tracking-wider">
            Sri Lanka&apos;s #1 Genuine Specialist
          </span>
          <span className="hidden xs:inline text-gray-600">•</span>
          <span className="hidden xs:inline text-gray-300">100% Factory Direct</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.2] mb-3 sm:mb-4">
          Genuine Perodua &amp; Proton{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E51D24] via-[#FF5555] to-amber-400">
            Spare Parts
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-base lg:text-lg text-gray-300 font-normal leading-relaxed max-w-xl mx-auto mb-6 sm:mb-8">
          Direct factory importer of authentic Malaysian replacement components with official serial verification. In-stock at our Colombo branches for same-day dispatch and 24h delivery.
        </p>

        {/* Action Buttons - 1 Primary + 2-Column Secondary on Mobile, 3-Inline on Desktop */}
        <div className="w-full max-w-sm sm:max-w-3xl mx-auto space-y-2.5 sm:space-y-0 sm:flex sm:items-center sm:justify-center sm:gap-3.5 mb-6 sm:mb-8">
          {/* Primary CTA Button: Full width on mobile */}
          <Link
            href="/parts"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#E51D24] to-[#C8141A] hover:from-[#f02830] hover:to-[#db1b21] text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 shadow-xl shadow-red-900/40 active:scale-98 group text-center"
          >
            <span>Explore Parts Catalog</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
          </Link>

          {/* Secondary Actions: 2 Equal Columns on Mobile */}
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3.5">
            <Link
              href="#shop-by-model"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 backdrop-blur-md active:scale-98 text-center"
            >
              <Car className="w-4 h-4 text-gray-300 flex-shrink-0" />
              <span>Shop by Model</span>
            </Link>

            <a
              href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 shadow-lg shadow-emerald-900/30 active:scale-98 text-center"
            >
              <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mobile Micro Trust Cards */}
        <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto pt-4 border-t border-gray-800/80">
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <div className="text-xs sm:text-sm font-black text-white">10,000+</div>
            <div className="text-[10px] sm:text-xs text-gray-400 font-medium">In Stock</div>
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <div className="text-xs sm:text-sm font-black text-[#E51D24]">100%</div>
            <div className="text-[10px] sm:text-xs text-gray-400 font-medium">Genuine</div>
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <div className="text-xs sm:text-sm font-black text-emerald-400">24 Hours</div>
            <div className="text-[10px] sm:text-xs text-gray-400 font-medium">Dispatch</div>
          </div>
        </div>
      </div>
    </section>
  );
};
