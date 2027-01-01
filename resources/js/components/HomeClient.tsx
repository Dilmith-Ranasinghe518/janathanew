'use client';

import React, { useState } from 'react';
import { Hero } from '@/components/Hero';
import { BrandTicker } from '@/components/BrandTicker';
import { ShopByModel, type VehicleModelItem } from '@/components/ShopByModel';
import { JanathaStandard } from '@/components/JanathaStandard';
import { FeaturedParts, type PartItem } from '@/components/FeaturedParts';
import { Testimonials } from '@/components/Testimonials';
import { HomeFaq } from '@/components/HomeFaq';
import { QuickInquiryModal } from '@/components/QuickInquiryModal';
import { HOME_FAQS } from '@/lib/site';
import { PhoneCall, ShieldCheck, Zap, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export default function HomeClient({
  initialParts,
  initialModels,
}: {
  initialParts: PartItem[];
  initialModels: VehicleModelItem[];
}) {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Section matching mockup */}
      <Hero />

      {/* 2. Brand Partner / Ticker Bar */}
      <BrandTicker />

      {/* 3. Shop by Model Component matching mockup */}
      <ShopByModel initialModels={initialModels} />

      {/* 4. The Janatha Standard & FIG. 1 / SCHEMATIC Blueprint matching mockup */}
      <JanathaStandard />

      {/* 5. Certified Stock Genuine Parts Showcase (SSR + Live Sync) */}
      <FeaturedParts initialParts={initialParts} />

      {/* 6. Redesigned Technical Support & Parts Inquiry Banner */}
      <section className="w-full py-12 sm:py-16 bg-[#0B0E14] text-white border-t border-gray-800 relative overflow-hidden">
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 h-80 bg-[#E51D24]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#131722] via-[#0E121A] to-[#0A0D13] border border-gray-800/90 shadow-2xl backdrop-blur-xl space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
              <div className="space-y-3 max-w-2xl text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-gray-200 text-[11px] font-semibold backdrop-blur-md">
                  <span className="text-red-400 font-bold uppercase tracking-wider">
                    Technical Support &amp; Counter Assistance
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                  Can&apos;t Find Your Spare Part?{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E51D24] via-[#FF5555] to-amber-400">
                    We Verify Instantly.
                  </span>
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl font-normal">
                  Contact our Panchikawatta counter specialists directly. We verify part compatibility and check real-time stock across our Colombo branches.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto flex-shrink-0">
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20need%20assistance%20finding%20a%20spare%20part"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2.5 whitespace-nowrap active:scale-98 text-center"
                >
                  <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+94713190234"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs sm:text-sm font-bold uppercase tracking-wider border border-white/15 transition-all flex items-center justify-center gap-2 whitespace-nowrap active:scale-98 shadow-sm backdrop-blur-md text-center"
                >
                  <PhoneCall className="w-4 h-4 text-[#FF6B6B] flex-shrink-0" />
                  <span>071 319 0234</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-800/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                <span>Instant 5–10 Min WhatsApp Response</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                <span>Chassis Number &amp; EPC Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>2 Physical Counters in Colombo 10</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <Testimonials />

      {/* 8. Frequently Asked Questions */}
      <HomeFaq items={HOME_FAQS} />

      {/* Quick Inquiry Modal */}
      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
      />
    </div>
  );
}
