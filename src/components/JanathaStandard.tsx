'use client';

import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Users,
  Truck,
  Store,
  Phone,
  Zap,
  MapPin,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { QuickInquiryModal } from './QuickInquiryModal';

const branches = [
  {
    name: 'Panchikawatta',
    address: 'Federal Motors Bldg, No. 155 Panchikawatta Rd, Colombo 01000',
    mapQuery: 'Federal Motors Building, 155 Panchikawatta Road, Colombo 10, Sri Lanka',
    primary: true,
  },
  {
    name: 'Mohideen Masjid',
    address: 'No. 225, 25 Mohideen Masjid Rd, Colombo 01000',
    mapQuery: '225 Mohideen Masjid Road, Colombo 10, Sri Lanka',
    primary: false,
  },
];

const openingHours = [
  { days: 'Mon – Fri', hours: '9 AM – 5 PM' },
  { days: 'Saturday', hours: '9 AM – 2:30 PM' },
  { days: 'Sunday', hours: 'Closed' },
];

// Opening windows in minutes since midnight, Sri Lanka time (0 = Sunday)
const OPENING_WINDOWS: Record<number, [number, number] | null> = {
  0: null,
  1: [9 * 60, 17 * 60],
  2: [9 * 60, 17 * 60],
  3: [9 * 60, 17 * 60],
  4: [9 * 60, 17 * 60],
  5: [9 * 60, 17 * 60],
  6: [9 * 60, 14 * 60 + 30],
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getStoreStatus(now: Date): { open: boolean; label: string } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = WEEKDAYS.indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const window = OPENING_WINDOWS[day];

  if (window && minutes >= window[0] && minutes < window[1]) {
    return { open: true, label: 'Open now' };
  }
  return { open: false, label: 'Closed now' };
}

export const JanathaStandard: React.FC = () => {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  // Computed on the client only so server and client markup match
  const [storeStatus, setStoreStatus] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    const update = () => setStoreStatus(getStoreStatus(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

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
              We don&apos;t just sell parts; we provide peace of mind. Our rigorous verification process ensures that every component meets authentic factory specifications.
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
                    Sourced directly from authorized manufacturers in Malaysia &amp; Japan to ensure perfect compatibility and longevity.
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
                    Expert Technical Support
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

          {/* Right Column: Store Locations, Hours & Delivery Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#0F141C] rounded-3xl border border-gray-800 shadow-2xl text-white overflow-hidden">
              {/* Background ambient red glow */}
              <div className="absolute -top-16 -right-16 w-56 h-56 bg-[#E51D24]/20 rounded-full blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="relative z-10 flex items-start justify-between gap-3 p-5 sm:p-6 pb-4 sm:pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E51D24] to-[#B3141A] flex items-center justify-center shadow-lg shadow-red-900/40">
                    <Store className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Visit Our Stores
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">2 branches in Colombo 10</p>
                  </div>
                </div>

                {storeStatus && (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border ${
                      storeStatus.open
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        storeStatus.open ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'
                      }`}
                    />
                    {storeStatus.label}
                  </span>
                )}
              </div>

              {/* Branches */}
              <ol className="relative z-10 px-5 sm:px-6 space-y-1">
                {branches.map((branch, index) => (
                  <li key={branch.name} className="relative flex gap-3.5">
                    {/* Timeline marker */}
                    <div className="flex flex-col items-center">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black flex-shrink-0 ${
                          branch.primary
                            ? 'bg-[#E51D24] text-white shadow-md shadow-red-900/40'
                            : 'bg-white/[0.08] text-gray-200 border border-white/10'
                        }`}
                      >
                        {index + 1}
                      </span>
                      {index < branches.length - 1 && (
                        <span className="w-px flex-1 my-1 bg-gradient-to-b from-white/20 to-white/5" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 pb-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-sm font-bold text-white truncate">{branch.name}</span>
                          {branch.primary && (
                            <span className="px-1.5 py-0.5 rounded-md bg-[#E51D24]/15 border border-[#E51D24]/30 text-[#FF6B6B] text-[9px] font-black uppercase tracking-wider flex-shrink-0">
                              Main
                            </span>
                          )}
                        </div>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-gray-400 hover:text-white transition-colors flex-shrink-0"
                        >
                          Directions
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <p className="mt-1 text-xs text-gray-400 leading-relaxed flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 mt-px text-gray-500 flex-shrink-0" />
                        <span>{branch.address}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Opening Hours */}
              <div className="relative z-10 mx-5 sm:mx-6 rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#E51D24]" />
                  Opening Hours
                </div>
                <dl className="grid grid-cols-3 divide-x divide-white/10 text-center">
                  {openingHours.map((slot) => (
                    <div key={slot.days} className="px-1">
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                        {slot.days}
                      </dt>
                      <dd
                        className={`mt-0.5 text-xs font-bold ${
                          slot.hours === 'Closed' ? 'text-gray-500' : 'text-white'
                        }`}
                      >
                        {slot.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Island-Wide Delivery */}
              <div className="relative z-10 px-5 sm:px-6 pt-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#E51D24]" />
                    Island-Wide Delivery
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Daily Express
                  </span>
                </div>

                <div className="rounded-2xl border border-white/[0.07] divide-y divide-white/[0.07] overflow-hidden">
                  <div className="flex items-center gap-3 p-3 bg-white/[0.02]">
                    <span className="w-8 h-8 rounded-xl bg-[#E51D24]/15 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-[#FF6B6B]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white">Western Province</div>
                      <div className="text-[11px] text-gray-400 truncate">Colombo, Gampaha &amp; Kalutara</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-black text-white">3–5 hrs</div>
                      <div className="text-[10px] text-gray-500">Express</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-white/[0.02]">
                    <span className="w-8 h-8 rounded-xl bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                      <Truck className="w-4 h-4 text-emerald-400" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white">All Other Districts</div>
                      <div className="text-[11px] text-gray-400 truncate">Direct express courier</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-black text-white">24 hrs</div>
                      <div className="text-[10px] text-gray-500">Doorstep</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action CTAs */}
              <div className="relative z-10 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href="tel:+94713190234"
                  className="py-3 px-3 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white text-sm font-bold transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Phone className="w-4 h-4 text-[#FF6B6B]" />
                  <span>071 319 0234</span>
                </a>

                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20spare%20parts%20availability."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-emerald-900/30"
                >
                  <WhatsAppIcon className="w-4 h-4" />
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
