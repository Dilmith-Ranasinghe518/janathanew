'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight, Car, Sparkles, Check } from 'lucide-react';

interface ModelItem {
  name: string;
  slug: string;
  badge?: string;
}

const peroduaModels: ModelItem[] = [
  { name: 'Axia', slug: 'Axia', badge: 'Popular' },
  { name: 'Bezza', slug: 'Bezza', badge: 'Top Seller' },
  { name: 'Myvi / Viva', slug: 'Myvi / Viva' },
  { name: 'Kelisa', slug: 'Kelisa' },
  { name: 'Kenari', slug: 'Kenari' },
  { name: 'Ativa', slug: 'Ativa', badge: 'Turbo' },
];

const protonModels: ModelItem[] = [
  { name: 'Wira', slug: 'Wira', badge: 'Classic' },
  { name: 'Gen 2', slug: 'Gen 2' },
  { name: 'Saga / Persona', slug: 'Saga / Persona', badge: 'Popular' },
];

interface ShopByModelProps {
  onSelectModel?: (model: string) => void;
  selectedModel?: string;
}

export const ShopByModel: React.FC<ShopByModelProps> = ({
  onSelectModel,
  selectedModel,
}) => {
  const [activeHover, setActiveHover] = useState<string | null>(null);

  const handleModelClick = (modelName: string) => {
    if (onSelectModel) {
      onSelectModel(modelName);
    }
  };

  return (
    <section id="shop-by-model" className="w-full py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching exact screenshot */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-3 border-b border-gray-100 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Shop by Model
            </h2>
            <p className="text-sm text-gray-600 mt-1 font-normal">
              Select your vehicle to find guaranteed compatible parts.
            </p>
          </div>

          <Link
            href="/shop-by-model"
            className="inline-flex items-center text-xs sm:text-sm font-bold text-[#E51D24] hover:text-[#C8141A] transition-colors group"
          >
            <span>View All Models</span>
            <ChevronRight className="w-4 h-4 ml-0.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Model Selection Grid: 2 Large Cards matching layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* 1. PERODUA CARD */}
          <div className="relative bg-white rounded-xl border border-gray-200/90 shadow-sm p-6 sm:p-7 hover:shadow-md transition-all duration-300">
            {/* Red Accent Bar Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-1.5 h-6 bg-[#E51D24] rounded-full" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
                Perodua
              </h3>
              <span className="text-xs px-2.5 py-0.5 bg-red-50 text-[#E51D24] font-semibold rounded-full border border-red-100 ml-auto">
                Official OEM Line
              </span>
            </div>

            {/* Perodua Model Pills matching mockup */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {peroduaModels.map((m) => {
                const isSelected = selectedModel === m.name;
                return (
                  <Link
                    key={m.name}
                    href={`/parts?model=${encodeURIComponent(m.slug)}`}
                    onClick={() => handleModelClick(m.name)}
                    onMouseEnter={() => setActiveHover(m.name)}
                    onMouseLeave={() => setActiveHover(null)}
                    className={`inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                      isSelected
                        ? 'bg-[#E51D24] text-white border-[#E51D24] shadow-sm'
                        : 'bg-white text-gray-800 border-gray-300 hover:border-[#E51D24] hover:text-[#E51D24] hover:bg-red-50/50'
                    }`}
                  >
                    <span>{m.name}</span>
                    {m.badge && (
                      <span
                        className={`ml-2 text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          isSelected
                            ? 'bg-white text-[#E51D24]'
                            : 'bg-red-100 text-[#E51D24]'
                        }`}
                      >
                        {m.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Quick Helper */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
              <span className="flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-[#E51D24]" />
                Oil filters, brake kits, suspension, spark plugs & engine belts
              </span>
            </div>
          </div>

          {/* 2. PROTON CARD */}
          <div className="relative bg-white rounded-xl border border-gray-200/90 shadow-sm p-6 sm:p-7 hover:shadow-md transition-all duration-300">
            {/* Navy/Dark Blue Accent Bar Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-1.5 h-6 bg-[#0F2C59] rounded-full" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
                Proton
              </h3>
              <span className="text-xs px-2.5 py-0.5 bg-blue-50 text-[#0F2C59] font-semibold rounded-full border border-blue-100 ml-auto">
                CamPro & Mitsubishi Platform
              </span>
            </div>

            {/* Proton Model Stack / Pills */}
            <div className="space-y-2.5 sm:space-y-3">
              {protonModels.map((m) => {
                const isSelected = selectedModel === m.name;
                return (
                  <Link
                    key={m.name}
                    href={`/parts?model=${encodeURIComponent(m.slug)}`}
                    onClick={() => handleModelClick(m.name)}
                    className={`flex items-center justify-between w-full px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                      isSelected
                        ? 'bg-[#0F2C59] text-white border-[#0F2C59] shadow-sm'
                        : 'bg-white text-gray-800 border-gray-300 hover:border-[#0F2C59] hover:text-[#0F2C59] hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{m.name}</span>
                      {m.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#0F2C59]">
                          {m.badge}
                        </span>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0F2C59] transition-transform group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </div>

            {/* Quick Helper */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#0F2C59]" />
                Timing belt kits, clutch sets, ignition coils & cooling parts
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
