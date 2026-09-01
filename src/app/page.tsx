'use client';

import React, { useState } from 'react';
import { Hero } from '@/components/Hero';
import { BrandTicker } from '@/components/BrandTicker';
import { ShopByModel } from '@/components/ShopByModel';
import { JanathaStandard } from '@/components/JanathaStandard';
import { FeaturedParts } from '@/components/FeaturedParts';
import { QuickInquiryModal } from '@/components/QuickInquiryModal';
import { Search, ShieldCheck, ArrowRight, Wrench, PhoneCall, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Section matching mockup */}
      <Hero />

      {/* 2. Brand Partner / Ticker Bar */}
      <BrandTicker />

      {/* 3. Shop by Model Component matching mockup */}
      <ShopByModel />

      {/* 4. The Janatha Standard & FIG. 1 / SCHEMATIC Blueprint matching mockup */}
      <JanathaStandard />

      {/* 5. Certified Stock Genuine Parts Showcase (Connected to MongoDB) */}
      <FeaturedParts />

      {/* 6. Technical Help & Chassis Part Finder Banner */}
      <section className="w-full py-12 bg-[#111418] text-white border-t border-gray-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 p-8 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700/60 shadow-2xl">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-[#FF6B6B] text-xs font-bold uppercase tracking-wider border border-red-500/30">
                <Wrench className="w-3.5 h-3.5" />
                <span>OEM Technical Assistance</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Can&apos;t Find Your Exact OEM Part Number?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300">
                Provide your vehicle chassis / frame number and our certified automotive parts specialists in Panchikawatta will cross-reference the original factory EPC parts catalog for you.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <button
                onClick={() => setInquiryModalOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-red-900/40 active:scale-95"
              >
                Inquire with Chassis #
              </button>

              <a
                href="tel:+94112345678"
                className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider border border-gray-600 transition-all text-center flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#E51D24]" />
                <span>+94 11 234 5678</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Inquiry Modal */}
      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
      />
    </div>
  );
}
