'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Building,
  Navigation,
  ExternalLink,
  PhoneCall,
  Car,
  Search,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { WheelSpinner } from '@/components/Loader';
import { RecaptchaNotice } from '@/components/Recaptcha';
import { getRecaptchaToken } from '@/lib/recaptchaClient';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleMake: 'Perodua',
    vehicleModel: 'Axia',
    year: '2020',
    chassisNumber: '',
    partRequired: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeMapBranch, setActiveMapBranch] = useState<'branch1' | 'branch2'>('branch1');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const recaptchaToken = await getRecaptchaToken('inquiry');
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, recaptchaToken }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || 'Failed to submit inquiry');
      }
    } catch (err) {
      setError('An error occurred. Please call us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Contact & Branches</span>
        </nav>

        {/* Page Header */}
        <div className="pb-6 border-b border-gray-200 mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">
            Contact Janatha Motors
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl leading-relaxed">
            Sri Lanka&apos;s trusted dealer for genuine Perodua &amp; Proton spare parts. Visit our two central Colombo branches or submit an inquiry below for instant stock verification.
          </p>
        </div>

        {/* Main Grid: Left Branch Info + Right Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Store Details & Branches Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 shadow-xs flex flex-col justify-between">
              <div>
                {/* Header Strip */}
                <div className="flex items-center gap-3 pb-5 border-b border-gray-100">
                  <div className="p-2.5 rounded-xl bg-red-50 text-[#E51D24] flex-shrink-0">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-gray-900">
                      Colombo Store Branches
                    </h2>
                    <p className="text-xs text-gray-500">2 Convenient Central Locations</p>
                  </div>
                </div>

                {/* Branches List */}
                <div className="space-y-3.5 my-5">
                  {/* Branch 1 */}
                  <div className="p-4 rounded-xl bg-gray-50/80 border border-gray-200/80 hover:border-gray-300 transition-colors space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#E51D24] text-white text-[10px] font-black uppercase tracking-wider">
                        Branch 1 (Main)
                      </span>
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=6.9318718,79.8649674"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E51D24] hover:underline"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 pt-0.5">
                      Panchikawatta Main Store
                    </h3>
                    <div className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed">
                      <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                      <span>Federal Motors Building, 153 1/4, 1st Floor, No. 155 Panchikawatta Road, Colombo 01000</span>
                    </div>
                  </div>

                  {/* Branch 2 */}
                  <div className="p-4 rounded-xl bg-gray-50/80 border border-gray-200/80 hover:border-gray-300 transition-colors space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-gray-900 text-white text-[10px] font-black uppercase tracking-wider">
                        Branch 2
                      </span>
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=6.9325814,79.8624211"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E51D24] hover:underline"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 pt-0.5">
                      Mohideen Masjid Branch
                    </h3>
                    <div className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed">
                      <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                      <span>No. 225, 25 Mohideen Masjid Road, Colombo 01000</span>
                    </div>
                  </div>
                </div>

                {/* Contact & Hours Info Tiles */}
                <div className="space-y-2.5 pt-3 border-t border-gray-100 text-xs">
                  {/* Phone Hotline Tile */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50/80 border border-gray-200/70 hover:border-red-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-50 text-[#E51D24] flex items-center justify-center flex-shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                          Direct Hotline
                        </span>
                        <a
                          href="tel:+94713190234"
                          className="font-bold text-gray-900 hover:text-[#E51D24] text-sm tracking-wide"
                        >
                          071 319 0234
                        </a>
                      </div>
                    </div>
                    <a
                      href="tel:+94713190234"
                      className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-[#E51D24] text-[#E51D24] text-xs font-bold transition-all shadow-2xs hover:bg-red-50"
                    >
                      Call
                    </a>
                  </div>

                  {/* WhatsApp Support Tile */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50/80 border border-gray-200/70 hover:border-emerald-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#25D366] flex items-center justify-center flex-shrink-0">
                        <WhatsAppIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                          Official WhatsApp
                        </span>
                        <a
                          href="https://wa.me/94761321950"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-gray-900 hover:text-emerald-600 text-sm tracking-wide"
                        >
                          076 132 1950
                        </a>
                      </div>
                    </div>
                    <a
                      href="https://wa.me/94761321950"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-2xs"
                    >
                      Chat
                    </a>
                  </div>

                  {/* Operating Hours Tile */}
                  <div className="p-3 rounded-xl bg-gray-50/80 border border-gray-200/70 space-y-1">
                    <div className="flex items-center gap-2 text-gray-800 font-bold">
                      <Clock className="w-3.5 h-3.5 text-gray-500" />
                      <span>Counter Operating Hours</span>
                    </div>
                    <div className="pl-5 text-xs text-gray-600 space-y-0.5">
                      <p>
                        Monday – Friday:{' '}
                        <span className="font-semibold text-gray-900">9:00 AM – 5:00 PM</span>
                      </p>
                      <p>
                        Saturday:{' '}
                        <span className="font-semibold text-gray-900">9:00 AM – 2:30 PM</span>
                      </p>
                      <p className="text-gray-400 text-[11px]">Closed on Sunday</p>
                    </div>
                  </div>

                  {/* Email Tile */}
                  <div className="p-3 rounded-xl bg-gray-50/80 border border-gray-200/70 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs">
                      <Mail className="w-3.5 h-3.5 text-gray-500" />
                      <span className="text-gray-500 font-medium">Email:</span>
                      <a
                        href="mailto:sales@janathamotors.lk"
                        className="font-bold text-gray-900 hover:text-[#E51D24] transition-colors"
                      >
                        sales@janathamotors.lk
                      </a>
                    </div>
                  </div>

                  {/* Social & Marketplace Links */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href="https://web.facebook.com/janathamotors/?_rdc=1&_rdr#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/20 text-[#1877F2] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://ikman.lk/en/shops/janatha-motors"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[#009845]/10 hover:bg-[#009845]/20 border border-[#009845]/20 text-[#009845] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <img
                        src="/logos/ikman.png"
                        alt="ikman.lk"
                        className="w-4 h-4 rounded-sm object-contain"
                      />
                      <span>ikman.lk Shop</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom WhatsApp Button */}
              <div className="pt-6 mt-5 border-t border-gray-100">
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20have%20an%20inquiry%20regarding%20genuine%20spare%20parts."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md shadow-emerald-900/20 active:scale-98"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat with Technician on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Part Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-xs">
              <div className="mb-6 pb-4 border-b border-gray-100">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  Direct Spare Part Inquiry &amp; Price Quote
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Fill in your vehicle details below and our parts specialists will verify warehouse stock and pricing for you.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Inquiry Sent Successfully!</h3>
                  <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                    Thank you! Our technical sales team has received your request for{' '}
                    <strong>{formData.vehicleMake} {formData.vehicleModel}</strong> parts and will call or message you on <strong>{formData.phone}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#E51D24] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#C8141A] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2 border border-red-200">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1.5">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priyantha Silva"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1.5">
                        Phone / WhatsApp Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 077 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1.5">
                        Vehicle Make <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.vehicleMake}
                        onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs bg-white text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none font-medium transition-all"
                      >
                        <option value="Perodua">Perodua</option>
                        <option value="Proton">Proton</option>
                        <option value="Toyota">Toyota</option>
                        <option value="Daihatsu">Daihatsu</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1.5">
                        Vehicle Model <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Axia / Bezza / Wira"
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1.5">
                        Manufacture Year
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2020"
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1.5">
                      Part Required &amp; Details <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Front shock absorbers (pair), Timing belt kit, Water pump"
                      value={formData.partRequired}
                      onChange={(e) => setFormData({ ...formData, partRequired: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1.5">
                      Chassis / Frame Number (Recommended)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. B201R-123456 (Found on vehicle revenue license / under hood)"
                      value={formData.chassisNumber}
                      onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value.toUpperCase() })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 font-mono focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1.5">
                      Additional Notes / Garage Address
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any specific engine code (e.g., 1KR-VE, CamPro), questions or delivery notes..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 focus:border-[#E51D24] focus:ring-2 focus:ring-red-500/10 focus:outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md shadow-red-900/30 active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading && <WheelSpinner size={18} className="text-white" />}
                    {loading ? 'Submitting...' : 'Submit Part Inquiry to Janatha Motors'}
                  </button>
                  <RecaptchaNotice className="text-center" />
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Embedded Store Location Section with Branch Tabs */}
        <div className="mt-12 bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs">
          {/* Branch Switcher Tab Bar */}
          <div className="p-4 sm:p-5 bg-gray-50/90 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Store Location:
              </span>
              <div className="inline-flex rounded-xl bg-gray-200/80 p-1">
                <button
                  type="button"
                  onClick={() => setActiveMapBranch('branch1')}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeMapBranch === 'branch1'
                      ? 'bg-[#E51D24] text-white shadow-sm'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  Branch 1: Panchikawatta
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMapBranch('branch2')}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeMapBranch === 'branch2'
                      ? 'bg-[#E51D24] text-white shadow-sm'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  Branch 2: Mohideen Masjid Rd
                </button>
              </div>
            </div>

            <a
              href={
                activeMapBranch === 'branch1'
                  ? 'https://www.google.com/maps/dir/?api=1&destination=6.9318718,79.8649674'
                  : 'https://www.google.com/maps/dir/?api=1&destination=6.9325814,79.8624211'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm active:scale-95 whitespace-nowrap self-stretch sm:self-auto justify-center"
            >
              <Navigation className="w-3.5 h-3.5 text-[#E51D24]" />
              <span>Get Driving Directions</span>
              <ExternalLink className="w-3 h-3 text-gray-400" />
            </a>
          </div>

          {/* Active Branch Info Strip */}
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-50 text-[#E51D24] flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900">
                {activeMapBranch === 'branch1'
                  ? 'Janatha Motors — Panchikawatta Main Store (Branch 1)'
                  : 'Janatha Motors (Pvt) Ltd — Mohideen Masjid Branch (Branch 2)'}
              </h3>
              <p className="text-xs text-gray-600 mt-0.5">
                {activeMapBranch === 'branch1'
                  ? 'Federal Motors Building, 153 1/4, 1st Floor, No. 155 Panchikawatta Road, Colombo 01000'
                  : 'No. 225, 25 Mohideen Masjid Road, Colombo 01000'}
              </p>
            </div>
          </div>

          {/* Responsive Map Embed Container */}
          <div className="w-full h-[380px] sm:h-[480px] relative bg-gray-100">
            {activeMapBranch === 'branch1' ? (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.6541850577846!2d79.8649674!3d6.9318718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2591ad9ed6441%3A0x9fe9a6959d578a40!2sJanatha%20Motors!5e0!3m2!1sen!2slk!4v1788445552142!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Janatha Motors Branch 1 Google Maps Location"
                className="w-full h-full"
              />
            ) : (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.6482209524993!2d79.86242107462604!3d6.932581418275132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25900156b2279%3A0x5dddda90594afc98!2sJanatha%20Motors%20(Pvt)%20Ltd!5e0!3m2!1sen!2slk!4v1788445730350!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Janatha Motors Branch 2 Google Maps Location"
                className="w-full h-full"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
