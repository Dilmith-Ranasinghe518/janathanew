'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Car,
  MapPin,
  Truck,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0B0E14] text-white overflow-hidden border-b border-gray-800">
      {/* Background Lighting & Matrix Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Ambient Spotlights */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#E51D24]/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-red-600/10 rounded-full blur-[120px]" />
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

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-24 pb-16 sm:pb-24 text-center">
        {/* Live Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-gray-200 text-xs font-semibold backdrop-blur-md shadow-inner mb-6">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E51D24]" />
          </span>
          <span className="text-red-400 font-bold uppercase tracking-wider text-[11px]">
            Sri Lanka&apos;s #1 Perodua &amp; Proton Specialist
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="hidden sm:inline text-gray-300 text-[11px]">100% Factory Direct Genuine</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] mb-5">
          Genuine Perodua &amp; Proton{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E51D24] via-[#FF5555] to-amber-400">
            Spare Parts
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base lg:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto mb-9">
          Direct factory importer of 100% authentic Malaysian replacement components with official serial verification. In-stock at our Colombo branches for same-day dispatch and island-wide express delivery.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-3xl mx-auto">
          <Link
            href="/parts"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#E51D24] to-[#C8141A] hover:from-[#f02830] hover:to-[#db1b21] text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 shadow-xl shadow-red-900/40 active:scale-98 group text-center"
          >
            <span>Explore Parts Catalog</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
          </Link>

          <Link
            href="#shop-by-model"
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 backdrop-blur-md active:scale-98 text-center"
          >
            <Car className="w-4 h-4 text-gray-300" />
            <span>Shop by Model</span>
          </Link>

          <a
            href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 shadow-lg shadow-emerald-900/30 active:scale-98 text-center"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Bottom Features Ticker Bar */}
      <div className="w-full bg-black/50 border-t border-gray-800/80 py-3.5 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-6 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E51D24]" />
            <span className="text-gray-300 font-medium">100% Factory Sealed Malaysian Genuine Parts</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#E51D24]" />
            <span className="text-gray-300 font-medium">2 Physical Counters in Colombo 01000</span>
          </div>
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#E51D24]" />
            <span className="text-gray-300 font-medium">Island-Wide Doorstep Courier in 24 Hours</span>
          </div>
        </div>
      </div>
    </section>
  );
};
