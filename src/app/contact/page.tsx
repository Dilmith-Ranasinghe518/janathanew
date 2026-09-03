'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Building,
  Car,
  HelpCircle,
  Navigation,
  ExternalLink,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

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
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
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
    <div className="w-full bg-[#FAFAFA] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Contact Us & Store Location</span>
        </nav>

        {/* Header */}
        <div className="pb-8 border-b border-gray-200 mb-10">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Contact Janatha Motors
          </h1>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Sri Lanka&apos;s trusted dealer for genuine Perodua and Proton automotive components. Visit our main store in Panchikawatta or reach our technicians directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Store Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main Location Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                <div className="p-2.5 rounded-xl bg-red-50 text-[#E51D24]">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Colombo Store Branches</h2>
                  <p className="text-xs text-gray-500">2 Convenient Central Locations</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                {/* Branch 1 */}
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/70 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#E51D24] text-white text-[10px] font-bold uppercase">
                      Branch 1 (Main)
                    </span>
                    <strong className="text-gray-900 text-xs sm:text-sm">Panchikawatta Main Store</strong>
                  </div>
                  <div className="flex items-start gap-2 pt-1 text-xs text-gray-600">
                    <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                    <span>Federal Motors Building, 153 1/4, 1st Floor, No. 155 Panchikawatta Road, Colombo 01000</span>
                  </div>
                </div>

                {/* Branch 2 */}
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/70 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-gray-900 text-white text-[10px] font-bold uppercase">
                      Branch 2
                    </span>
                    <strong className="text-gray-900 text-xs sm:text-sm">Mohideen Masjid Branch</strong>
                  </div>
                  <div className="flex items-start gap-2 pt-1 text-xs text-gray-600">
                    <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                    <span>No. 225, 25 Mohideen Masjid Road, Colombo 01000</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Phone className="w-5 h-5 text-[#E51D24] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 mb-0.5">Direct Hotlines & WhatsApp:</strong>
                    <div className="space-y-0.5">
                      <a href="tel:+94713190234" className="text-[#E51D24] hover:underline font-semibold block">
                        +94 71 319 0234 (Counter Sales & Hotline)
                      </a>
                      <a href="https://wa.me/94761321950" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:underline block">
                        +94 76 132 1950 (Official WhatsApp Support)
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#E51D24] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 mb-0.5">Business Hours:</strong>
                    <span>Monday – Saturday: 8:30 AM – 6:00 PM</span>
                    <span className="block text-gray-500 text-xs">Sunday & Poya Days: Closed</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#E51D24] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 mb-0.5">Email Inquiries:</strong>
                    <span className="text-gray-800">sales@janathamotors.lk</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick CTA */}
              <div className="pt-4 border-t border-gray-100">
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20have%20an%20inquiry%20regarding%20genuine%20spare%20parts."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm active:scale-98"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat with Technician on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Guarantee info */}
            <div className="p-5 rounded-2xl bg-gray-900 text-white space-y-3">
              <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Our 100% Genuine Commitment</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Janatha Motors guarantees that every Perodua and Proton component sold across our counter or delivered by courier is 100% factory original with full manufacturer warranty.
              </p>
            </div>
          </div>

          {/* Right Column: Part Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs">
              <div className="mb-6 pb-4 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">
                  Direct Spare Part Inquiry & Price Quote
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
                    className="mt-4 px-6 py-2.5 rounded-lg bg-[#E51D24] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs flex items-center gap-2 border border-red-200">
                      <AlertCircle className="w-4 h-4" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priyantha Silva"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Phone / WhatsApp Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="071 319 0234"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Vehicle Make <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.vehicleMake}
                        onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none font-medium"
                      >
                        <option value="Perodua">Perodua</option>
                        <option value="Proton">Proton</option>
                        <option value="Toyota">Toyota</option>
                        <option value="Daihatsu">Daihatsu</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Vehicle Model <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Axia / Bezza / Wira"
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-1">
                        Manufacture Year
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2017"
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Part Required & Details <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Front shock absorbers (pair), Timing belt kit, Water pump"
                      value={formData.partRequired}
                      onChange={(e) => setFormData({ ...formData, partRequired: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Chassis / Frame Number (Recommended)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. B201R-123456 (Found on vehicle revenue license / under hood)"
                      value={formData.chassisNumber}
                      onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-mono uppercase focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-1">
                      Additional Notes / Garage Address
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any specific engine code (e.g., 1KR-VE, CamPro), questions or delivery notes..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md shadow-red-900/30 active:scale-98 disabled:opacity-50"
                  >
                    {loading ? 'Submitting...' : 'Submit Part Inquiry to Janatha Motors'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Embedded Store Location Section with Branch Tabs */}
        <div className="mt-12 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
          {/* Branch Switcher Tab Bar */}
          <div className="p-4 sm:p-5 bg-gray-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Select Location:</span>
              <div className="inline-flex rounded-xl bg-gray-200/80 p-1">
                <button
                  type="button"
                  onClick={() => setActiveMapBranch('branch1')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeMapBranch === 'branch1'
                      ? 'bg-[#E51D24] text-white shadow-sm'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  Branch 1: Panchikawatta Main Store
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMapBranch('branch2')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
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
                  ? 'https://www.google.com/maps/place/Janatha+Motors/@6.9318718,79.8649674,17z'
                  : 'https://www.google.com/maps/place/Janatha+Motors+(Pvt)+Ltd/@6.9325814,79.8624211,17z'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm active:scale-95 whitespace-nowrap"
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
              <h3 className="text-base font-bold text-gray-900">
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
