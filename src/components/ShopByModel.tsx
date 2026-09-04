'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Car,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { initialVehicleModels } from '@/lib/seedData';

export interface VehicleModelItem {
  _id?: string;
  brand: 'Perodua' | 'Proton';
  name: string;
  slug: string;
  generationYears: string;
  popularPartsCount?: number;
  actualPartsCount?: number;
  description: string;
  image: string;
  accentColor?: string;
  badge?: string;
  isVisible?: boolean;
}

const modelBadges: Record<string, string> = {
  Axia: 'Popular',
  Bezza: 'Top Seller',
  'Myvi / Viva': 'Most Popular',
  Viva: 'Most Popular',
  Aruz: '7-Seater SUV',
  Ativa: 'Turbo SUV',
  Wira: 'Classic Legend',
  'Saga / Persona': 'Top Seller',
};

interface ShopByModelProps {
  onSelectModel?: (model: string) => void;
  selectedModel?: string;
}

export const ShopByModel: React.FC<ShopByModelProps> = ({
  onSelectModel,
  selectedModel,
}) => {
  const [models, setModels] = useState<VehicleModelItem[]>(
    initialVehicleModels.map((m) => ({
      ...m,
      brand: m.brand as 'Perodua' | 'Proton',
      badge: modelBadges[m.name],
    }))
  );
  const [activeBrand, setActiveBrand] = useState<'all' | 'Perodua' | 'Proton'>('all');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadModels() {
      try {
        const res = await fetch(`/api/models?_t=${Date.now()}`, {
          cache: 'no-store',
        });
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setModels(
            json.data.map((m: VehicleModelItem) => ({
              ...m,
              badge: modelBadges[m.name] || m.badge,
            }))
          );
        }
      } catch (err) {
        console.error('Failed to fetch vehicle models', err);
      }
    }
    loadModels();
  }, []);

  const visibleModels = models.filter((m) => m.isVisible !== false);
  const filteredModels =
    activeBrand === 'all'
      ? visibleModels
      : visibleModels.filter((m) => m.brand.toLowerCase() === activeBrand.toLowerCase());

  const checkScrollability = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScrollability();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollability);
      return () => el.removeEventListener('scroll', checkScrollability);
    }
  }, [filteredModels]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const { clientWidth } = scrollRef.current;
    const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleModelClick = (modelName: string) => {
    if (onSelectModel) {
      onSelectModel(modelName);
    }
  };

  return (
    <section id="shop-by-model" className="w-full py-12 sm:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-100 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E51D24] mb-1">
              <Car className="w-3.5 h-3.5" />
              <span>Direct Genuine Fitment Guaranteed</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Shop by Model
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 font-normal">
              Select your vehicle model to explore guaranteed compatible genuine spare parts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Pills */}
            <div className="flex items-center bg-gray-100 p-1 rounded-xl">
              {(['all', 'Perodua', 'Proton'] as const).map((brand) => (
                <button
                  key={brand}
                  onClick={() => {
                    setActiveBrand(brand);
                    if (scrollRef.current) {
                      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeBrand === brand
                      ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {brand === 'all' ? 'All Models' : `${brand}`}
                </button>
              ))}
            </div>

            {/* Carousel Navigation Buttons */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                aria-label="Previous models"
                className={`p-2 rounded-lg border transition-all ${
                  canScrollLeft
                    ? 'border-gray-300 text-gray-800 hover:bg-gray-100 active:scale-95'
                    : 'border-gray-200 text-gray-300 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                aria-label="Next models"
                className={`p-2 rounded-lg border transition-all ${
                  canScrollRight
                    ? 'border-gray-300 text-gray-800 hover:bg-gray-100 active:scale-95'
                    : 'border-gray-200 text-gray-300 cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* View All Models Link */}
            <Link
              href="/shop-by-model"
              className="inline-flex items-center text-xs sm:text-sm font-bold text-[#E51D24] hover:text-[#C8141A] transition-colors ml-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </Link>
          </div>
        </div>

        {/* Horizontal Scrollable Carousel Container */}
        <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-4 pt-1 snap-x snap-mandatory no-scrollbar"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {filteredModels.map((model) => {
              const isSelected = selectedModel === model.name;
              const isPerodua = model.brand === 'Perodua';

              return (
                <Link
                  key={model.name}
                  href={`/parts?model=${encodeURIComponent(model.name)}`}
                  onClick={() => handleModelClick(model.name)}
                  className={`flex-shrink-0 w-[260px] xs:w-[280px] sm:w-[300px] lg:w-[320px] snap-start group relative bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl ${
                    isSelected
                      ? 'border-[#E51D24] ring-2 ring-red-100'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {/* Top Image Container */}
                  <div>
                    <div className="relative w-full h-44 bg-gray-100 overflow-hidden">
                      <img
                        src={model.image}
                        alt={model.name}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                        loading="lazy"
                      />

                      {/* Brand Badge */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold text-white shadow-sm uppercase tracking-wider ${
                            isPerodua ? 'bg-[#E51D24]' : 'bg-[#0F2C59]'
                          }`}
                        >
                          {model.brand}
                        </span>
                        {model.badge && (
                          <span className="px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-bold text-gray-900 shadow-sm border border-gray-200">
                            {model.badge}
                          </span>
                        )}
                      </div>

                      {/* Parts Available Badge */}
                      <div className="absolute bottom-3 right-3">
                        <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm text-[10px] font-bold text-white shadow-sm">
                          {model.actualPartsCount || model.popularPartsCount || 30}+ Genuine Parts
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-[#E51D24] transition-colors">
                          {model.brand} {model.name}
                        </h3>
                      </div>

                      <div className="text-[11px] font-mono font-semibold text-[#E51D24] mb-2 line-clamp-1">
                        {model.generationYears}
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                        {model.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="px-5 py-3.5 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-800 group-hover:text-[#E51D24] transition-colors">
                    <span>Browse {model.name} Parts</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Left/Right Gradient fade for carousel edge indicators */}
          {canScrollLeft && (
            <div className="hidden sm:block absolute left-0 top-0 bottom-4 w-12 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          )}
          {canScrollRight && (
            <div className="hidden sm:block absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          )}
        </div>
      </div>
    </section>
  );
};
