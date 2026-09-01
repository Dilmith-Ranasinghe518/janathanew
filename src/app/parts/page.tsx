'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { Search, Filter, ShieldCheck, ShoppingCart, Check, MessageCircle, X, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { Suspense } from 'react';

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

const vehicleModelList = [
  'All Models',
  'Axia',
  'Bezza',
  'Myvi / Viva',
  'Kelisa',
  'Kenari',
  'Ativa',
  'Wira',
  'Gen 2',
  'Saga / Persona',
];

interface PartItem {
  _id: string;
  name: string;
  partNumber: string;
  brand: 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu';
  vehicleModels: string[];
  category: string;
  priceLKR: number;
  originalPriceLKR?: number;
  stock: number;
  image: string;
  description: string;
  isGenuine: boolean;
  warranty: string;
}

function PartsCatalogContent() {
  const searchParams = useSearchParams();
  const initialModel = searchParams.get('model') || 'All Models';
  const initialBrand = searchParams.get('brand') || 'All Brands';

  const [parts, setParts] = useState<PartItem[]>([]);
  const [loading, setLoading] = useState(true);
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
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'name_asc'>('featured');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchCatalog() {
      setLoading(true);
      try {
        const res = await fetch('/api/parts?limit=100');
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setParts(json.data);
        }
      } catch (e) {
        console.error('Failed to fetch catalog', e);
      } finally {
        setLoading(false);
      }
    }
    fetchCatalog();
  }, []);

  const filteredParts = useMemo(() => {
    return parts.filter((part) => {
      // Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = part.name.toLowerCase().includes(q);
        const matchOEM = part.partNumber.toLowerCase().includes(q);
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

      // Model filter
      if (selectedModel !== 'All Models') {
        const hasModel = part.vehicleModels.some((v) =>
          v.toLowerCase().includes(selectedModel.toLowerCase())
        );
        if (!hasModel) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.priceLKR - b.priceLKR;
      if (sortBy === 'price_desc') return b.priceLKR - a.priceLKR;
      if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [parts, searchQuery, selectedBrand, selectedCategory, selectedModel, sortBy]);

  const handleAddToCart = (part: PartItem) => {
    addToCart({
      partId: part._id,
      name: part.name,
      partNumber: part.partNumber,
      priceLKR: part.priceLKR,
      image: part.image,
      brand: part.brand,
      vehicleModels: part.vehicleModels,
    });
    setAddedIds((prev) => ({ ...prev, [part._id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [part._id]: false }));
    }, 2000);
  };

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
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by part name or OEM code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 my-6 shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Brand Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Make / Manufacturer
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                <option value="All Brands">All Brands (Perodua & Proton)</option>
                <option value="Perodua">Perodua Only</option>
                <option value="Proton">Proton Only</option>
              </select>
            </div>

            {/* Vehicle Model Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Vehicle Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                {vehicleModelList.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Part Category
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
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                value={sortBy}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full p-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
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
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 font-semibold border border-gray-200">
                  Keyword: {searchQuery}
                  <button onClick={() => setSearchQuery('')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={handleClearFilters}
                className="text-xs text-red-600 hover:underline font-bold ml-auto"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Parts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="h-80 bg-gray-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredParts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-50 text-[#E51D24] flex items-center justify-center mx-auto">
              <SlidersHorizontal className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No matching spare parts found</h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
              We may still have this part in our physical warehouse at Panchikawatta. Reach out directly with your chassis number.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 rounded-lg border border-gray-300 text-xs font-bold uppercase tracking-wider"
              >
                Clear Search
              </button>
              <a
                href="https://wa.me/94771234567?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20a%20part%20not%20listed%20in%20the%20catalog"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider shadow-sm"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredParts.map((part) => (
              <div
                key={part._id}
                className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
                    <img
                      src={part.image}
                      alt={part.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-2.5 left-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-white/95 backdrop-blur-sm text-[11px] font-bold text-gray-900 shadow-sm border border-gray-200">
                        <ShieldCheck className="w-3 h-3 text-[#E51D24]" />
                        OEM Genuine
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-2.5">
                      <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-bold text-white uppercase">
                        {part.brand}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 font-mono mb-1.5">
                      <span>OEM: {part.partNumber}</span>
                      <span className="text-gray-400">{part.category}</span>
                    </div>

                    <Link
                      href={`/parts/${part._id}`}
                      className="block text-sm font-bold text-gray-900 group-hover:text-[#E51D24] transition-colors line-clamp-2"
                    >
                      {part.name}
                    </Link>

                    <div className="mt-2.5 flex flex-wrap gap-1">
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

                <div className="p-4 sm:p-5 pt-0 border-t border-gray-100 flex items-center justify-between gap-2 mt-2">
                  <div>
                    <div className="text-base font-black text-gray-900">
                      LKR {part.priceLKR.toLocaleString()}
                    </div>
                    {part.originalPriceLKR && (
                      <div className="text-[11px] text-gray-400 line-through">
                        LKR {part.originalPriceLKR.toLocaleString()}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={`https://wa.me/94771234567?text=${encodeURIComponent(
                        `Hi Janatha Motors, I want to order ${part.name} (OEM: ${part.partNumber}) for LKR ${part.priceLKR}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                      title="Direct WhatsApp order"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>

                    <button
                      onClick={() => handleAddToCart(part)}
                      className={`inline-flex items-center justify-center p-2.5 sm:px-3 sm:py-2 rounded-lg text-xs font-bold transition-all ${
                        addedIds[part._id]
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#E51D24] hover:bg-[#C8141A] text-white shadow-sm shadow-red-900/20 active:scale-95'
                      }`}
                    >
                      {addedIds[part._id] ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span className="hidden sm:inline ml-1">Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span className="hidden sm:inline ml-1">Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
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
