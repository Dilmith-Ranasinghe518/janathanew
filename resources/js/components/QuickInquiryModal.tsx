'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, X, CheckCircle2, Phone, Search, Car, HelpCircle } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { WheelSpinner } from './Loader';
import { RecaptchaNotice } from './Recaptcha';
import { getRecaptchaToken } from '@/lib/recaptchaClient';

export const QuickInquiryModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  initialPart?: string;
  initialMake?: string;
  initialModel?: string;
}> = ({ isOpen, onClose, initialPart = '', initialMake = 'Perodua', initialModel = 'Axia' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleMake: initialMake,
    vehicleModel: initialModel,
    year: '2019',
    chassisNumber: '',
    partRequired: initialPart,
    message: '',
  });

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        vehicleMake: initialMake || prev.vehicleMake,
        vehicleModel: initialModel || prev.vehicleModel,
        partRequired: initialPart || prev.partRequired,
      }));
    }
  }, [isOpen, initialPart, initialMake, initialModel]);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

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
        setError(data.error || 'Failed to send inquiry. Please try again or contact us on WhatsApp.');
      }
    } catch (err) {
      console.error('Inquiry submission error', err);
      setError('Something went wrong. Please try again or contact us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-scaleUp max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 bg-[#111418] text-white flex-shrink-0">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-[#E51D24] flex-shrink-0" />
            <div>
              <h3 className="text-sm font-bold">Part & Chassis Finder</h3>
              <p className="text-[10px] sm:text-[11px] text-gray-400">
                Can&apos;t find your part? Let our master technicians check the parts catalogue.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 text-center space-y-4 overflow-y-auto">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-gray-900">Inquiry Received!</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Our technical team in Panchikawatta is verifying part availability for your{' '}
              <strong className="text-gray-900">{formData.vehicleMake} {formData.vehicleModel}</strong>.
              We will contact you via WhatsApp / Phone shortly.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg bg-[#E51D24] text-white text-xs font-bold uppercase tracking-wider"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 overflow-y-auto flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Nimal"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="071 319 0234"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Make *
                </label>
                <select
                  value={formData.vehicleMake}
                  onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                  className="w-full px-2 py-2.5 rounded-lg border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                >
                  <option value="Perodua">Perodua</option>
                  <option value="Proton">Proton</option>
                  <option value="Toyota">Toyota</option>
                  <option value="Daihatsu">Daihatsu</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Model *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Axia"
                  value={formData.vehicleModel}
                  onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                  className="w-full px-2.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Year
                </label>
                <input
                  type="text"
                  placeholder="2018"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-2.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Part Required / Description *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Steering rack assembly, Front bumper, Cylinder head"
                value={formData.partRequired}
                onChange={(e) => setFormData({ ...formData, partRequired: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#E51D24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Chassis / Frame Number (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. B201R-123456"
                value={formData.chassisNumber}
                onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs font-mono focus:ring-2 focus:ring-[#E51D24] focus:outline-none uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 shadow-md active:scale-98 flex items-center justify-center gap-2"
            >
              {loading && <WheelSpinner size={16} className="text-white" />}
              {loading ? 'Submitting...' : 'Send Inquiry to Janatha Motors'}
            </button>
            {error && (
              <p role="alert" className="text-xs font-semibold text-[#E51D24] text-center">
                {error}
              </p>
            )}
            <RecaptchaNotice className="text-center" />
          </form>
        )}
      </div>
    </div>
  );
};

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center pointer-events-none group">
      <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none absolute right-16 bg-gray-900/95 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-xl shadow-xl border border-gray-800 whitespace-nowrap">
        Need help finding parts? Chat on WhatsApp
      </div>
      <a
        href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl shadow-emerald-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        aria-label="WhatsApp Us"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 fill-white" />
      </a>
    </div>
  );
};
