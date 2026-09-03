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
      region: 'Island-Wide All Districts',
      areas: 'Jaffna, Anuradhapura, Badulla & all 25 districts',
      time: '24–48h Doorstep Delivery',
      badge: 'All 25 Districts',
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
                    Same-day dispatch from our Panchikawatta central store across all 25 districts.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Option 3 - Panchikawatta Central Hub & Island-Wide Delivery Matrix */}
          <div className="lg:col-span-5">
            <div className="relative bg-gradient-to-b from-[#111418] to-[#181C22] rounded-2xl border border-gray-800 p-5 sm:p-6 shadow-2xl text-white overflow-hidden">
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#E51D24]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Top Header Strip */}
              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#E51D24]/20 border border-[#E51D24]/40 flex items-center justify-center text-[#E51D24]">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white">
                      Colombo Central Hub
                    </h3>
                    <p className="text-[10px] text-gray-400 font-mono">
                      FEDERAL MOTORS BLDG, PANCHIKAWATTA RD, COLOMBO 01000
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Counter Open</span>
                </div>
              </div>

              {/* Panchikawatta Store Card */}
              <div className="relative z-10 my-4 p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-[#E51D24] uppercase tracking-wider block">
                      Physical Store & Workshop Supply
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-gray-100">
                      Janatha Motors Main Counter
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-gray-300">
                    Est. 2004
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div className="flex items-center gap-1.5 text-gray-300">
                    <MapPin className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                    <span className="truncate">Federal Motors Bldg, No. 155</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-300">
                    <Clock className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                    <span>8:30 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Island-Wide Delivery Matrix */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#E51D24]" />
                    Island-Wide Delivery Matrix (25 Districts)
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    Doorstep Delivery
                  </span>
                </div>

                <div className="space-y-2">
                  {deliveryRegions.map((reg, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border transition-all text-xs flex items-center justify-between gap-3 ${
                        reg.highlight
                          ? 'bg-gradient-to-r from-red-950/40 to-transparent border-red-800/60'
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-100 text-[11px]">
                            {reg.region}
                          </span>
                          <span
                            className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                              reg.highlight
                                ? 'bg-[#E51D24] text-white font-bold'
                                : 'bg-white/10 text-gray-400'
                            }`}
                          >
                            {reg.badge}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 truncate">{reg.areas}</p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className="font-bold text-white text-[11px] block">
                          {reg.time}
                        </span>
                        <span className="text-[9px] text-gray-400">Direct Courier</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Direct CTA Buttons */}
              <div className="relative z-10 pt-4 mt-4 border-t border-gray-800 flex items-center gap-2">
                {/* Part Finder Modal Trigger */}
                <button
                  onClick={() => setInquiryModalOpen(true)}
                  className="flex-1 py-2.5 px-3 rounded-xl border border-gray-700 bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm whitespace-nowrap"
                  title="Check Part Availability"
                >
                  <Search className="w-3.5 h-3.5 text-[#E51D24]" />
                  <span>Check Parts</span>
                </button>

                {/* WhatsApp Direct Contact Button */}
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20spare%20parts%20availability%20at%20your%20Panchikawatta%20counter."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm"
                  title="Chat with Colombo Counter on WhatsApp"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp Counter</span>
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
