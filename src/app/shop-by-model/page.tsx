'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Car, ChevronRight, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

interface VehicleModelData {
  _id: string;
  brand: 'Perodua' | 'Proton';
  name: string;
  slug: string;
  generationYears: string;
  actualPartsCount: number;
  description: string;
  image: string;
  accentColor: string;
  isVisible?: boolean;
}

export default function ShopByModelPage() {
  const [models, setModels] = useState<VehicleModelData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState<'all' | 'Perodua' | 'Proton'>('all');

  useEffect(() => {
    async function loadModels() {
      try {
        const res = await fetch(`/api/models?_t=${Date.now()}`, {
          cache: 'no-store',
        });
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setModels(json.data);
        }
      } catch (e) {
        console.error('Failed to load models', e);
      } finally {
        setLoading(false);
      }
    }
    loadModels();
  }, []);

  const visibleModels = models.filter((m) => m.isVisible !== false);
  const filteredModels =
    selectedBrand === 'all'
      ? visibleModels
      : visibleModels.filter((m) => m.brand === selectedBrand);

  const peroduaList = visibleModels.filter((m) => m.brand === 'Perodua');
  const protonList = visibleModels.filter((m) => m.brand === 'Proton');

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Shop by Model</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gray-200">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                Select Your Vehicle Model
              </h1>
              <p className="text-sm text-gray-600 mt-1 max-w-2xl">
                Browse precision-engineered genuine OEM spare parts guaranteed to fit your exact vehicle generation and chassis.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 bg-gray-200/70 p-1 rounded-xl">
              {(['all', 'Perodua', 'Proton'] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    selectedBrand === b
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {b === 'all' ? 'All Vehicles' : `${b} Lineup`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {/* PERODUA SECTION */}
            {(selectedBrand === 'all' || selectedBrand === 'Perodua') && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-2 h-7 bg-[#E51D24] rounded-full" />
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                    Perodua Vehicles
                  </h2>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-50 text-[#E51D24] font-bold border border-red-200">
                    100% Genuine Daihatsu / Perodua OEM
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {peroduaList.map((model) => (
                    <Link
                      key={model.name}
                      href={`/parts?model=${encodeURIComponent(model.name)}`}
                      className="group bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs hover:shadow-xl hover:border-[#E51D24] transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 rounded-xl bg-gray-100 overflow-hidden mb-4">
                          <img
                            src={model.image}
                            alt={model.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 left-2">
                            <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-bold text-white uppercase">
                              {model.brand}
                            </span>
                          </div>
                          <div className="absolute bottom-2 right-2">
                            <span className="px-2.5 py-1 rounded bg-[#E51D24] text-white text-[11px] font-bold shadow-sm">
                              {model.actualPartsCount}+ Parts
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#E51D24] transition-colors">
                          Perodua {model.name}
                        </h3>
                        <p className="text-xs font-medium text-[#E51D24] mt-0.5">
                          {model.generationYears}
                        </p>
                        <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                          {model.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-900 group-hover:text-[#E51D24]">
                        <span>Browse {model.name} Parts</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* PROTON SECTION */}
            {(selectedBrand === 'all' || selectedBrand === 'Proton') && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-2 h-7 bg-[#0F2C59] rounded-full" />
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                    Proton Vehicles
                  </h2>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0F2C59] font-bold border border-blue-200">
                    CamPro & Mitsubishi Platforms
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {protonList.map((model) => (
                    <Link
                      key={model.name}
                      href={`/parts?model=${encodeURIComponent(model.name)}`}
                      className="group bg-white rounded-2xl border border-gray-200 p-5 shadow-xs hover:shadow-xl hover:border-[#0F2C59] transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 rounded-xl bg-gray-100 overflow-hidden mb-4">
                          <img
                            src={model.image}
                            alt={model.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 left-2">
                            <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-bold text-white uppercase">
                              {model.brand}
                            </span>
                          </div>
                          <div className="absolute bottom-2 right-2">
                            <span className="px-2.5 py-1 rounded bg-[#0F2C59] text-white text-[11px] font-bold shadow-sm">
                              {model.actualPartsCount}+ Parts
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0F2C59] transition-colors">
                          Proton {model.name}
                        </h3>
                        <p className="text-xs font-medium text-[#0F2C59] mt-0.5">
                          {model.generationYears}
                        </p>
                        <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                          {model.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-900 group-hover:text-[#0F2C59]">
                        <span>Browse {model.name} Parts</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
