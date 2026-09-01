'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import {
  ShieldCheck,
  Check,
  ShoppingCart,
  MessageCircle,
  Truck,
  RotateCcw,
  Tag,
  Car,
  ChevronRight,
  AlertCircle,
  Plus,
  Minus,
} from 'lucide-react';
import { QuickInquiryModal } from '@/components/QuickInquiryModal';

interface PartDetail {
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
  specifications?: Record<string, string>;
  isGenuine: boolean;
  warranty: string;
}

export default function PartDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [part, setPart] = useState<PartDetail | null>(null);
  const [related, setRelated] = useState<PartDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    async function loadPart() {
      try {
        const res = await fetch(`/api/parts/${id}`);
        const json = await res.json();
        if (json.success && json.data) {
          setPart(json.data);
          setRelated(json.related || []);
        }
      } catch (err) {
        console.error('Failed to load part', err);
      } finally {
        setLoading(false);
      }
    }
    loadPart();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#E51D24]" />
      </div>
    );
  }

  if (!part) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-gray-900">Part Not Found</h2>
        <p className="text-sm text-gray-500 mt-2">
          The requested spare part could not be located in our database.
        </p>
        <Link
          href="/parts"
          className="mt-4 inline-flex px-6 py-2.5 bg-[#E51D24] text-white text-xs font-bold uppercase rounded-lg"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(
      {
        partId: part._id,
        name: part.name,
        partNumber: part.partNumber,
        priceLKR: part.priceLKR,
        image: part.image,
        brand: part.brand,
        vehicleModels: part.vehicleModels,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const specs = part.specifications || {};

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <span>/</span>
          <Link href="/parts" className="hover:text-gray-900">Genuine Parts</Link>
          <span>/</span>
          <span className="text-gray-500">{part.brand}</span>
          <span>/</span>
          <span className="text-gray-900 font-bold truncate max-w-xs">{part.name}</span>
        </nav>

        {/* Product Details Main Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden p-6 sm:p-8 lg:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left: Image Box */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square w-full rounded-2xl bg-gray-100 border border-gray-200 overflow-hidden shadow-inner">
                <img
                  src={part.image}
                  alt={part.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-gray-900 shadow-md border border-gray-200">
                    <ShieldCheck className="w-4 h-4 text-[#E51D24]" />
                    100% Genuine OEM
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-3 py-1 rounded-md bg-black/80 text-white text-xs font-bold uppercase tracking-wider">
                    {part.brand} Original
                  </span>
                </div>
              </div>

              {/* Confidence Micro-Badges */}
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-gray-600">
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200">
                  <Truck className="w-4 h-4 mx-auto text-[#E51D24] mb-1" />
                  <span className="font-semibold block">Island-wide</span>
                  <span className="text-gray-400 text-[10px]">Colombo 24h</span>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200">
                  <ShieldCheck className="w-4 h-4 mx-auto text-[#E51D24] mb-1" />
                  <span className="font-semibold block">OEM Certified</span>
                  <span className="text-gray-400 text-[10px]">{part.warranty}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200">
                  <RotateCcw className="w-4 h-4 mx-auto text-[#E51D24] mb-1" />
                  <span className="font-semibold block">Easy Fitment</span>
                  <span className="text-gray-400 text-[10px]">Chassis Verified</span>
                </div>
              </div>
            </div>

            {/* Right: Info & Actions */}
            <div className="lg:col-span-7 space-y-6">
              {/* OEM and Category Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-3 py-1 bg-red-50 text-[#E51D24] rounded-lg border border-red-200">
                  OEM Part #: {part.partNumber}
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  Category: <strong className="text-gray-800">{part.category}</strong>
                </span>
              </div>

              {/* Main Name */}
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                {part.name}
              </h1>

              {/* Pricing Strip */}
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 block">Retail Price (Inc. Tax)</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-black text-gray-900">
                      LKR {part.priceLKR.toLocaleString()}
                    </span>
                    {part.originalPriceLKR && (
                      <span className="text-sm text-gray-400 line-through">
                        LKR {part.originalPriceLKR.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    {part.stock > 0 ? `In Stock (${part.stock} units)` : 'Special Order'}
                  </span>
                  <span className="text-[10px] text-gray-500 block mt-1">
                    Ready for courier dispatch
                  </span>
                </div>
              </div>

              {/* Compatible Vehicle Models */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2 flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-[#E51D24]" />
                  Guaranteed Compatible Models
                </h3>
                <div className="flex flex-wrap gap-2">
                  {part.vehicleModels.map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1 rounded-lg bg-red-50/70 border border-red-200 text-xs font-bold text-gray-800"
                    >
                      {part.brand} {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Product Overview
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {part.description}
                </p>
              </div>

              {/* Quantity & Add to Cart Controls */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                {/* Quantity adjuster */}
                <div className="flex items-center border border-gray-300 rounded-xl bg-white p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={handleAdd}
                  className={`flex-1 w-full sm:w-auto py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#E51D24] hover:bg-[#C8141A] text-white shadow-red-900/30 active:scale-98'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added to Your Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      <span>Add to Cart (LKR {(part.priceLKR * quantity).toLocaleString()})</span>
                    </>
                  )}
                </button>

                {/* Direct WhatsApp button */}
                <a
                  href={`https://wa.me/94771234567?text=${encodeURIComponent(
                    `Hi Janatha Motors, I want to order ${quantity}x ${part.name} (OEM: ${part.partNumber}) for LKR ${(part.priceLKR * quantity).toLocaleString()}. My delivery location is:`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto p-3.5 rounded-xl border border-emerald-500 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider"
                  title="Instant Order on WhatsApp"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                  <span>WhatsApp Order</span>
                </a>
              </div>

              {/* Need Help link */}
              <div className="pt-2 flex items-center justify-between text-xs text-gray-500 border-t border-gray-100">
                <span>Not sure if this fits your year?</span>
                <button
                  onClick={() => setInquiryModalOpen(true)}
                  className="text-[#E51D24] font-bold hover:underline"
                >
                  Verify Fitment with Chassis #
                </button>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          {Object.keys(specs).length > 0 && (
            <div className="mt-10 pt-8 border-t border-gray-200">
              <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#E51D24]" />
                Technical Specifications & Fitment
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs"
                  >
                    <span className="font-semibold text-gray-600">{key}</span>
                    <span className="font-mono font-bold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Components */}
        {related.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 tracking-tight">
              Related Genuine Components for {part.brand}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel._id}
                  href={`/parts/${rel._id}`}
                  className="group bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="h-36 rounded-lg bg-gray-100 overflow-hidden mb-3">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400">OEM: {rel.partNumber}</span>
                    <h4 className="text-xs font-bold text-gray-900 group-hover:text-[#E51D24] line-clamp-2 mt-0.5">
                      {rel.name}
                    </h4>
                  </div>
                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">
                      LKR {rel.priceLKR.toLocaleString()}
                    </span>
                    <span className="text-[11px] font-bold text-[#E51D24]">View Part →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
      />
    </div>
  );
}
