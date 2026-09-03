'use client';

import React, { useState } from 'react';
import { Hero } from '@/components/Hero';
import { BrandTicker } from '@/components/BrandTicker';
import { ShopByModel } from '@/components/ShopByModel';
import { JanathaStandard } from '@/components/JanathaStandard';
import { FeaturedParts } from '@/components/FeaturedParts';
import { QuickInquiryModal } from '@/components/QuickInquiryModal';
import { Wrench, PhoneCall } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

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

      {/* 6. Technical Support & Parts Inquiry Banner */}
      <section className="w-full py-12 bg-[#111418] text-white border-t border-gray-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-gray-900 via-[#151921] to-gray-900 border border-gray-800 shadow-2xl">
            <div className="space-y-2 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-wider border border-red-500/20">
                <Wrench className="w-3.5 h-3.5 text-[#E51D24]" />
                <span>Technical Support & Assistance</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Can&apos;t Find Your Spare Part?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Contact our Panchikawatta counter specialists directly. We verify part compatibility and warehouse availability instantly for all Perodua and Proton models.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto flex-shrink-0">
              <a
                href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20need%20assistance%20finding%20a%20spare%20part"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 whitespace-nowrap active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="tel:+94713190234"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold uppercase tracking-wider border border-white/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap active:scale-95 shadow-sm"
              >
                <PhoneCall className="w-4 h-4 text-[#E51D24]" />
                <span>+94 71 319 0234</span>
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
