'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, ShieldCheck, X, ChevronDown, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { Suspense } from 'react';
import { QuickInquiryModal } from '@/components/QuickInquiryModal';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const categories = [
  'All Categories',
  'Engine',
  'Braking',
  'Suspension & Steering',
  'Transmission',
  'Electrical',
  'Filters & Fluids',
  'Cooling System',
];

interface VehicleModelItem {
  _id?: string;
  name: string;
  brand: 'Perodua' | 'Proton';
  slug?: string;
  generationYears?: string;
  isVisible?: boolean;
}

interface PartItem {
  _id: string;
  name: string;
  partNumber?: string;
  brand: 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu';
  vehicleModels: string[];
  category: string;
  priceLKR?: number;
  originalPriceLKR?: number;
  stock: number;
  image: string;
  description: string;
  isGenuine: boolean;
  warranty: string;
  isVisible?: boolean;
}

function PartsCatalogContent() {
  const searchParams = useSearchParams();
  const initialModel = searchParams.get('model') || 'All Models';
  const initialBrand = searchParams.get('brand') || 'All Brands';

  const [parts, setParts] = useState<PartItem[]>([]);
  const [dbModels, setDbModels] = useState<VehicleModelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingModels, setLoadingModels] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedModel, setSelectedModel] = useState(initialModel);
  const [selectedBrand, setSelectedBrand] = useState(
    initialBrand === 'perodua'
      ? 'Perodua'
      : initialBrand === 'proton'
      ? 'Proton'
      : 'All Brands'
  );
  const [sortBy, setSortBy] = useState<'featured' | 'name_asc'>('featured');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedPartForInquiry, setSelectedPartForInquiry] = useState<PartItem | null>(null);

  useEffect(() => {
    const m = searchParams.get('model');
    const b = searchParams.get('brand');
    if (m) setSelectedModel(m);
    if (b) {
      if (b.toLowerCase() === 'perodua') setSelectedBrand('Perodua');
      else if (b.toLowerCase() === 'proton') setSelectedBrand('Proton');
      else setSelectedBrand('All Brands');
    }
  }, [searchParams]);

  useEffect(() => {
    async function fetchCatalogAndModels() {
      setLoading(true);
      try {
        const [partsRes, modelsRes] = await Promise.all([
          fetch(`/api/parts?limit=100&_t=${Date.now()}`, { cache: 'no-store' }),
          fetch(`/api/models?_t=${Date.now()}`, { cache: 'no-store' }),
        ]);

        const [partsJson, modelsJson] = await Promise.all([
          partsRes.json(),
          modelsRes.json(),
        ]);

        if (partsJson.success && Array.isArray(partsJson.data)) {
          setParts(partsJson.data);
        }
        if (modelsJson.success && Array.isArray(modelsJson.data)) {
          setDbModels(modelsJson.data);
        }
      } catch (e) {
        console.error('Failed to fetch catalog or models', e);
      } finally {
        setLoading(false);
        setLoadingModels(false);
      }
    }
    fetchCatalogAndModels();
  }, []);

  const availableModels = useMemo(() => {
    const brandFilter = selectedBrand.toLowerCase();
    const namesSet = new Set<string>();
    const list: { name: string; brand?: string }[] = [];

    dbModels.forEach((m) => {
      if (m.isVisible === false) return;
      if (brandFilter !== 'all brands' && m.brand?.toLowerCase() !== brandFilter) {
        return;
      }
      if (m.name && !namesSet.has(m.name.toLowerCase())) {
        namesSet.add(m.name.toLowerCase());
        list.push({ name: m.name, brand: m.brand });
      }
    });

    parts.forEach((p) => {
      if (p.isVisible === false) return;
      if (brandFilter !== 'all brands' && p.brand?.toLowerCase() !== brandFilter) {
        return;
      }
      p.vehicleModels?.forEach((vm) => {
        const trimmed = vm?.trim();
        if (trimmed && !namesSet.has(trimmed.toLowerCase())) {
          namesSet.add(trimmed.toLowerCase());
          list.push({ name: trimmed, brand: p.brand });
        }
      });
    });

    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [dbModels, parts, selectedBrand]);

  const handleBrandChange = (newBrand: string) => {
    setSelectedBrand(newBrand);
    if (selectedModel !== 'All Models' && newBrand !== 'All Brands') {
      const match = dbModels.find(
        (m) => m.name.toLowerCase() === selectedModel.toLowerCase()
      );
      if (match && match.brand?.toLowerCase() !== newBrand.toLowerCase()) {
        setSelectedModel('All Models');
      }
    }
  };

  const filteredParts = useMemo(() => {
    return parts.filter((part) => {
      // Visibility filter
      if (part.isVisible === false) return false;

      // Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = part.name.toLowerCase().includes(q);
        const matchOEM = part.partNumber ? part.partNumber.toLowerCase().includes(q) : false;
        const matchDesc = part.description?.toLowerCase().includes(q);
        const matchVehicles = part.vehicleModels?.some((v) =>
          v.toLowerCase().includes(q)
        );
        if (!matchName && !matchOEM && !matchDesc && !matchVehicles) return false;
      }

      // Brand filter
      if (selectedBrand !== 'All Brands' && part.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'All Categories' && part.category !== selectedCategory) {
        return false;
      }

      // Model filter with flexible matching for DB models
      if (selectedModel !== 'All Models') {
        const target = selectedModel.toLowerCase().trim();
        const hasModel = part.vehicleModels?.some((v) => {
          const vm = v.toLowerCase().trim();
          if (vm === target) return true;
          if (vm.includes(target) || target.includes(vm)) return true;
          const vParts = vm.split(/[\/\&,]+/).map((s) => s.trim());
          const tParts = target.split(/[\/\&,]+/).map((s) => s.trim());
          return vParts.some((vp) =>
            tParts.some((tp) => vp === tp || vp.includes(tp) || tp.includes(vp))
          );
        });
        if (!hasModel) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [parts, searchQuery, selectedBrand, selectedCategory, selectedModel, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedModel('All Models');
    setSelectedBrand('All Brands');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'All Categories' ||
    selectedModel !== 'All Models' ||
    selectedBrand !== 'All Brands';

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Genuine Spare Parts Catalog</span>
        </nav>

        {/* Page Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Genuine Spare Parts Catalog
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Showing {filteredParts.length} certified OEM components with instant island-wide dispatch.
            </p>
          </div>

          {/* Quick Search input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search part name, OEM #, chassis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 bg-white text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E51D24] shadow-xs"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="my-6 p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Brand Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Vehicle Brand
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                <option value="All Brands">All Brands (Perodua & Proton)</option>
                <option value="Perodua">Perodua</option>
                <option value="Proton">Proton</option>
              </select>
            </div>

            {/* Model Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Vehicle Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                <option value="All Models">
                  {loadingModels ? 'Loading models from DB...' : 'All Models'}
                </option>
                {selectedModel !== 'All Models' &&
                  !availableModels.some(
                    (m) => m.name.toLowerCase() === selectedModel.toLowerCase()
                  ) && (
                    <option value={selectedModel}>{selectedModel}</option>
                  )}
                {availableModels.map((m) => (
                  <option key={m.name} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Component Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Sort By
              </label>
              <select
                value={sortBy}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="name_asc">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100 text-xs">
              <span className="text-gray-500 font-medium">Active Filters:</span>
              {selectedBrand !== 'All Brands' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-50 text-[#E51D24] font-semibold border border-red-200">
                  Brand: {selectedBrand}
                  <button onClick={() => setSelectedBrand('All Brands')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedModel !== 'All Models' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-50 text-[#E51D24] font-semibold border border-red-200">
                  Model: {selectedModel}
                  <button onClick={() => setSelectedModel('All Models')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedCategory !== 'All Categories' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-50 text-[#E51D24] font-semibold border border-red-200">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory('All Categories')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 font-semibold border border-gray-300">
                  Search: &quot;{searchQuery}&quot;
                  <button onClick={() => setSearchQuery('')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              <button
                onClick={handleClearFilters}
                className="text-[#E51D24] hover:underline font-bold text-xs ml-auto"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Parts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-80 bg-gray-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredParts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-base font-bold text-gray-700">No genuine components found</p>
            <p className="text-xs text-gray-500 mt-1">Try clearing your filters or changing your vehicle selection.</p>
            <button
              onClick={handleClearFilters}
              className="mt-4 px-5 py-2 bg-[#E51D24] text-white text-xs font-bold uppercase rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredParts.map((part) => (
              <div
                key={part._id}
                className="group relative bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative w-full h-48 sm:h-52 bg-white border-b border-gray-100 overflow-hidden flex items-center justify-center p-3 sm:p-4">
                    <img
                      src={part.image}
                      alt={part.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />

                    <div className="absolute top-2.5 right-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded backdrop-blur-sm text-[10px] font-bold shadow-xs ${
                          part.stock > 0
                            ? 'bg-emerald-600/90 text-white'
                            : 'bg-rose-600/90 text-white'
                        }`}
                      >
                        {part.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-2.5">
                      <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-bold text-white uppercase tracking-wider">
                        {part.brand}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 font-mono mb-1.5">
                      <span>{part.partNumber ? `OEM: ${part.partNumber}` : 'Genuine Component'}</span>
                      <span className="text-gray-400">{part.category}</span>
                    </div>

                    <Link
                      href={`/parts/${part._id}`}
                      className="block text-sm font-bold text-gray-900 group-hover:text-[#E51D24] transition-colors line-clamp-2"
                      title={part.name}
                    >
                      {part.name}
                    </Link>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {part.vehicleModels.map((v) => (
                        <span
                          key={v}
                          className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Inquire & WhatsApp Buttons */}
                <div className="p-4 sm:p-5 pt-0 border-t border-gray-100 flex items-center gap-2 mt-2">
                  <button
                    onClick={() => {
                      setSelectedPartForInquiry(part);
                      setInquiryModalOpen(true);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-xs font-bold transition-all hover:border-[#E51D24] hover:text-[#E51D24] shadow-2xs active:scale-95"
                    title="Inquire about this part"
                  >
                    <Search className="w-3.5 h-3.5 text-[#E51D24]" />
                    <span>Inquire</span>
                  </button>

                  <a
                    href={`https://wa.me/94761321950?text=${encodeURIComponent(
                      `Hi Janatha Motors, I want to inquire about ${part.name}${part.partNumber ? ` (OEM: ${part.partNumber})` : ''} (Brand: ${part.brand})`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
                    title="Chat on WhatsApp"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        initialPart={
          selectedPartForInquiry
            ? `${selectedPartForInquiry.name}${selectedPartForInquiry.partNumber ? ` (OEM: ${selectedPartForInquiry.partNumber})` : ''}`
            : ''
        }
        initialMake={selectedPartForInquiry?.brand || 'Perodua'}
        initialModel={selectedPartForInquiry?.vehicleModels[0] || 'Axia'}
      />
    </div>
  );
}

export default function PartsPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#E51D24]" />
        </div>
      }
    >
      <PartsCatalogContent />
    </Suspense>
  );
}
