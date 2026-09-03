'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Sparkles, Search } from 'lucide-react';
import { QuickInquiryModal } from './QuickInquiryModal';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface PartItem {
  _id: string;
  name: string;
  partNumber: string;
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
  isFeatured?: boolean;
}

export const FeaturedParts: React.FC = () => {
  const [parts, setParts] = useState<PartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'Perodua' | 'Proton'>('all');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedPartForInquiry, setSelectedPartForInquiry] = useState<PartItem | null>(null);

  useEffect(() => {
    async function fetchParts() {
      try {
        const res = await fetch('/api/parts?limit=8');
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setParts(json.data);
        }
      } catch (err) {
        console.error('Failed to load featured parts', err);
      } finally {
        setLoading(false);
      }
    }
    fetchParts();
  }, []);

  const filteredParts =
    activeTab === 'all'
      ? parts
      : parts.filter(
          (p) => p.brand.toLowerCase() === activeTab.toLowerCase()
        );

  return (
    <section className="w-full py-14 sm:py-18 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header and Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E51D24] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Certified Stock Available in Colombo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Featured Genuine Components
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Guaranteed OEM fitment with manufacturer serial verification.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl self-start">
            {(['all', 'Perodua', 'Proton'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all ${
                  activeTab === tab
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'all' ? 'All Brands' : `${tab} Parts`}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-80 bg-gray-100 animate-pulse rounded-xl border border-gray-200"
              />
            ))}
          </div>
        ) : filteredParts.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <p className="text-sm text-gray-500">No parts found matching this filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredParts.map((part) => (
              <div
                key={part._id}
                className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
                    <img
                      src={part.image}
                      alt={part.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Top OEM Tag */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-white/95 backdrop-blur-sm text-[11px] font-bold text-gray-900 shadow-sm border border-gray-200">
                        <ShieldCheck className="w-3 h-3 text-[#E51D24]" />
                        OEM Genuine
                      </span>
                    </div>

                    {/* Stock Status Badge */}
                    <div className="absolute top-2.5 right-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded backdrop-blur-sm text-[10px] font-bold shadow-sm ${
                          part.stock > 0
                            ? 'bg-emerald-600/90 text-white'
                            : 'bg-rose-600/90 text-white'
                        }`}
                      >
                        {part.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>

                    {/* Brand Pill */}
                    <div className="absolute bottom-2.5 left-2.5">
                      <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-bold text-white uppercase tracking-wider">
                        {part.brand}
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 sm:p-5">
                    {/* OEM Part Number */}
                    <div className="flex items-center justify-between text-[11px] text-gray-500 font-mono mb-1.5">
                      <span>OEM: {part.partNumber}</span>
                      <span className="text-gray-400">{part.category}</span>
                    </div>

                    {/* Product Name */}
                    <Link
                      href={`/parts/${part._id}`}
                      className="block text-sm font-bold text-gray-900 group-hover:text-[#E51D24] transition-colors line-clamp-2"
                      title={part.name}
                    >
                      {part.name}
                    </Link>

                    {/* Compatible Vehicles */}
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {part.vehicleModels.slice(0, 3).map((v) => (
                        <span
                          key={v}
                          className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium"
                        >
                          {v}
                        </span>
                      ))}
                      {part.vehicleModels.length > 3 && (
                        <span className="text-[10px] text-gray-400 self-center">
                          +{part.vehicleModels.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Inquire & WhatsApp Action Buttons (No prices) */}
                <div className="p-4 sm:p-5 pt-0 border-t border-gray-100 flex items-center gap-2 mt-3">
                  {/* Inquire Button */}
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

                  {/* WhatsApp Button */}
                  <a
                    href={`https://wa.me/94761321950?text=${encodeURIComponent(
                      `Hi Janatha Motors, I want to inquire about ${part.name} (OEM: ${part.partNumber}, Brand: ${part.brand})`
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

        {/* View All Button */}
        <div className="mt-10 text-center">
          <Link
            href="/parts"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 shadow-sm"
          >
            <span>Explore Complete Genuine Spare Parts Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        initialPart={
          selectedPartForInquiry
            ? `${selectedPartForInquiry.name} (OEM: ${selectedPartForInquiry.partNumber})`
            : ''
        }
        initialMake={selectedPartForInquiry?.brand || 'Perodua'}
        initialModel={selectedPartForInquiry?.vehicleModels[0] || 'Axia'}
      />
    </section>
  );
};
