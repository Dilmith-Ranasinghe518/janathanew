'use client';

import React, { useState } from 'react';
import { ShieldCheck, Users, Truck, CheckCircle2, Cog, Activity, Compass, Cpu } from 'lucide-react';

export const JanathaStandard: React.FC = () => {
  const [activeHotspot, setActiveHotspot] = useState<number>(0);

  const hotspots = [
    {
      id: 0,
      title: 'Precision OEM Tolerance (±0.02mm)',
      desc: 'All cylinder head gaskets, piston rings, and valve train parts match factory micron tolerances.',
      coords: 'top-[35%] left-[25%]',
      spec: '99.8% Factory Match',
    },
    {
      id: 1,
      title: 'Dynamic Thermal Endurance Test',
      desc: 'Tested under high tropical humidity and stop-and-go Colombo road stress.',
      coords: 'top-[65%] right-[25%]',
      spec: 'ISO 9001 / OEM Certified',
    },
    {
      id: 2,
      title: 'Anti-Counterfeit Hologram Verification',
      desc: 'Each Perodua & Proton component carries genuine verifiable holographic security seal.',
      coords: 'top-[20%] right-[30%]',
      spec: '100% Guaranteed Original',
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

            {/* 3 Feature Cards matching screenshot */}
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
                    Sourced directly from authorized manufacturers to ensure perfect compatibility and longevity.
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
                    Our technical team is ready to assist you in identifying the exact part required for your specific model year.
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
                    Fast Shipping
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5 leading-normal">
                    Streamlined logistics to get critical components to your garage as quickly as possible.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: FIG. 1 / SCHEMATIC Technical Blueprint matching mockup */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-lg shadow-gray-100">
              {/* Outer Blueprint Container */}
              <div className="relative bg-[#F3F4F6] rounded-xl border border-gray-300/80 p-5 sm:p-7 min-h-[380px] sm:min-h-[420px] flex flex-col justify-between overflow-hidden">
                {/* Subtle blueprint grid overlay */}
                <div
                  className="absolute inset-0 opacity-40 pointer-events-none"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* Technical Header */}
                <div className="relative z-10 flex items-center justify-between pb-3 border-b border-gray-300/70">
                  <span className="font-mono text-[11px] font-bold text-gray-700 tracking-wider">
                    FIG. 1 / SCHEMATIC
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="font-mono text-[10px] text-gray-500 font-semibold">
                      VERIFIED OEM SPEC
                    </span>
                  </div>
                </div>

                {/* Central Wireframe Schematic Structure */}
                <div className="relative z-10 flex-1 my-4 flex flex-col items-center justify-center">
                  {/* Top Schematic Box with Cog icon matching screenshot */}
                  <div className="w-full max-w-[280px] h-24 bg-white/80 rounded-lg border border-gray-300 flex items-center justify-center mb-6 shadow-sm backdrop-blur-sm relative group">
                    <div className="p-3 rounded-full bg-gray-100 text-gray-400 group-hover:text-[#E51D24] transition-colors">
                      <Cog className="w-8 h-8 animate-spin" style={{ animationDuration: '16s' }} />
                    </div>
                    <span className="absolute bottom-1 right-2 text-[9px] font-mono text-gray-400">
                      MOD-1KR-VE // 0.02mm
                    </span>
                  </div>

                  {/* Bottom Schematic Box with Car / Engine Wireframe matching screenshot */}
                  <div className="w-full max-w-[260px] h-28 bg-white rounded-lg border-2 border-gray-300/90 ml-auto mr-4 flex flex-col items-center justify-center p-3 relative shadow-sm">
                    {/* Pulsing red accent node indicator matching screenshot */}
                    <button
                      onClick={() => setActiveHotspot(1)}
                      className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#E51D24] text-white flex items-center justify-center shadow-md shadow-red-500/40 hover:scale-110 transition-transform cursor-pointer"
                      title="Inspect Thermal Spec"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                    </button>

                    <div className="text-[#E51D24] flex items-center justify-center mb-1">
                      {/* Car chassis icon matching mockup */}
                      <svg
                        className="w-10 h-10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 10.9 2 11.2 2 11.5V16c0 .6.4 1 1 1h2" />
                        <circle cx="7" cy="17" r="2" />
                        <path d="M9 17h6" />
                        <circle cx="17" cy="17" r="2" />
                      </svg>
                    </div>

                    <span className="text-[10px] font-mono font-bold text-gray-800">
                      PERODUA / PROTON OEM FIT
                    </span>
                    <span className="text-[9px] text-gray-500 font-mono">
                      CHASSIS SPEC: COMPLIANT
                    </span>
                  </div>
                </div>

                {/* Hotspot details banner */}
                <div className="relative z-10 bg-white/90 rounded-md p-2.5 border border-gray-200 mb-3 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-bold text-gray-800">
                    <span>{hotspots[activeHotspot].title}</span>
                    <span className="text-[#E51D24] font-mono text-[10px]">
                      {hotspots[activeHotspot].spec}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-0.5">
                    {hotspots[activeHotspot].desc}
                  </p>
                </div>

                {/* Progress bar matching mockup bottom bar */}
                <div className="relative z-10 pt-2 border-t border-gray-300/70">
                  <div className="flex items-center justify-between text-[9px] font-mono text-gray-500 mb-1">
                    <span>OEM TOLERANCE CALIBRATION</span>
                    <span className="font-bold text-gray-700">100%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-300 rounded-full overflow-hidden flex">
                    <div className="h-full bg-stone-400 w-4/5" />
                    <div className="h-full bg-gray-900 w-1/5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
