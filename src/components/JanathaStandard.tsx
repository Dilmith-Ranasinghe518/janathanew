'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  Search,
  Building,
  Zap,
  Package,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { QuickInquiryModal } from './QuickInquiryModal';

export const JanathaStandard: React.FC = () => {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const deliveryRegions = [
    {
      region: 'Western Province',
      areas: 'Colombo, Gampaha, Kalutara',
      time: 'Same-Day / 3–5h Express',
      badge: 'Fastest',
      highlight: true,
    },
    {
      region: 'Central & Southern',
      areas: 'Kandy, Galle, Matara, Kurunegala',
      time: 'Next-Day 24h Courier',
      badge: 'Daily Dispatch',
      highlight: false,
    },
    {
      region: 'Island-Wide Delivery',
      areas: 'Jaffna, Anuradhapura, Badulla & island-wide',
      time: '24–48h Doorstep Delivery',
      badge: 'Island-Wide',
      highlight: false,
    },
  ];

  return (
    <section className="w-full py-16 sm:py-20 bg-[#F9FAFB] bg-tech-grid border-t border-gray-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Prop Content & 3 Cards */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-mono tracking-wider uppercase border border-gray-300">
              The Janatha Standard
            </div>

            {/* Main Section Heading */}
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
              Engineered for Reliability. <br className="hidden sm:inline" />
              Delivered with Precision.
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-600 font-normal leading-relaxed max-w-xl">
              We don&apos;t just sell parts; we provide peace of mind. Our rigorous verification process ensures that every component meets original equipment manufacturer (OEM) specifications.
            </p>

            {/* 3 Feature Cards */}
            <div className="space-y-3.5 pt-2">
              {/* Card 1: 100% Genuine Parts */}
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-white border border-gray-200/90 shadow-sm transition-all duration-200 hover:border-red-200 hover:shadow-md">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center text-white shadow-sm shadow-red-500/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900">
                    100% Genuine Parts
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5 leading-normal">
                    Sourced directly from authorized manufacturers in Malaysia & Japan to ensure perfect compatibility and longevity.
                  </p>
                </div>
              </div>

              {/* Card 2: Expert Support */}
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-white border border-gray-200/90 shadow-sm transition-all duration-200 hover:border-gray-300 hover:shadow-md">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900">
                    Expert Support
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5 leading-normal">
                    Our master technical team cross-references your vehicle chassis number with official manufacturer EPC diagrams.
                  </p>
                </div>
              </div>

              {/* Card 3: Fast Shipping */}
              <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-white border border-gray-200/90 shadow-sm transition-all duration-200 hover:border-gray-300 hover:shadow-md">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900">
                    Fast Island-Wide Shipping
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5 leading-normal">
                    Same-day dispatch from our Panchikawatta central store island-wide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Colombo Branches & Island-Wide Delivery Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#0F141C] rounded-2xl border border-gray-800 p-6 sm:p-7 shadow-2xl text-white overflow-hidden backdrop-blur-xl space-y-5">
              {/* Background ambient red glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#E51D24]/15 rounded-full blur-3xl pointer-events-none" />

              {/* Top Header Strip */}
              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-gray-800/80">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-[#FF6B6B]">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      Colombo Hub &amp; Branches
                    </h3>
                    <p className="text-xs text-gray-400">
                      2 Central Stores in Colombo 10
                    </p>
                  </div>
                </div>
              </div>

              {/* 2 Colombo Store Branches */}
              <div className="relative z-10 space-y-2.5">
                {/* Branch 1 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-gray-700 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2 py-0.5 rounded bg-[#E51D24] text-white text-[9px] font-black uppercase tracking-wider">
                      Branch 1 (Main)
                    </span>
                    <span className="text-[11px] font-semibold text-gray-400">Panchikawatta</span>
                  </div>
                  <p className="text-xs text-gray-200 font-medium">
                    Federal Motors Bldg, No. 155 Panchikawatta Rd, Colombo 01000
                  </p>
                </div>

                {/* Branch 2 */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-gray-700 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2 py-0.5 rounded bg-gray-800 text-white text-[9px] font-black uppercase tracking-wider">
                      Branch 2
                    </span>
                    <span className="text-[11px] font-semibold text-gray-400">Mohideen Masjid</span>
                  </div>
                  <p className="text-xs text-gray-200 font-medium">
                    No. 225, 25 Mohideen Masjid Rd, Colombo 01000
                  </p>
                </div>
              </div>

              {/* Island-Wide Delivery Matrix */}
              <div className="relative z-10 space-y-2.5 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#E51D24]" />
                    <span>Island-Wide Delivery</span>
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold">
                    Doorstep Express
                  </span>
                </div>

                <div className="space-y-2">
                  {deliveryRegions.map((reg, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-white/15 transition-all text-xs flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-100 text-xs">
                            {reg.region}
                          </span>
                          <span
                            className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                              reg.highlight
                                ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                                : 'bg-white/10 text-gray-300'
                            }`}
                          >
                            {reg.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 truncate">{reg.areas}</p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className="font-bold text-white text-xs block">
                          {reg.time}
                        </span>
                        <span className="text-[10px] text-gray-400">Direct Courier</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action CTAs */}
              <div className="relative z-10 pt-2 flex flex-col sm:flex-row items-center gap-2.5">
                <a
                  href="tel:+94713190234"
                  className="w-full sm:w-1/2 py-3 px-3 rounded-xl border border-gray-700 bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 text-center"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E51D24]" />
                  <span>Call: 071 319 0234</span>
                </a>

                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20spare%20parts%20availability."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 py-3 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md shadow-emerald-900/30 text-center"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
      />
    </section>
  );
};
