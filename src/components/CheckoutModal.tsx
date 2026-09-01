'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { X, CheckCircle2, ShieldCheck, Truck, CreditCard, Banknote, Building, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const sriLankanDistricts = [
  'Colombo',
  'Gampaha',
  'Kalutara',
  'Kandy',
  'Matale',
  'Nuwara Eliya',
  'Galle',
  'Matara',
  'Hambantota',
  'Jaffna',
  'Kilinochchi',
  'Mannar',
  'Vavuniya',
  'Mullaitivu',
  'Batticaloa',
  'Ampara',
  'Trincomalee',
  'Kurunegala',
  'Puttalam',
  'Anuradhapura',
  'Polonnaruwa',
  'Badulla',
  'Monaragala',
  'Ratnapura',
  'Kegalle',
];

interface CheckoutModalProps {
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose }) => {
  const { cart, subtotalLKR, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    district: 'Colombo',
    deliveryAddress: '',
    paymentMethod: 'cash_on_delivery' as 'cash_on_delivery' | 'bank_transfer' | 'online_card',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [createdOrderNumber, setCreatedOrderNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const isColombo = formData.district.toLowerCase() === 'colombo';
  const deliveryFee = isColombo ? 450 : 650;
  const totalAmount = subtotalLKR + deliveryFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage('');

    try {
      const payload = {
        ...formData,
        items: cart,
        subtotalLKR,
        deliveryFeeLKR: deliveryFee,
        totalLKR: totalAmount,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (json.success) {
        setCreatedOrderNumber(json.data.orderNumber);
        setOrderComplete(true);
        clearCart();
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } else {
        setErrorMessage(json.error || 'Failed to place order. Please try again.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error';
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden my-8 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#E51D24] text-white">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {orderComplete ? 'Order Confirmed' : 'Delivery & Order Details'}
              </h2>
              <p className="text-xs text-gray-500">
                {orderComplete
                  ? 'Your genuine spare parts are reserved'
                  : 'Fast courier delivery across all 25 Sri Lankan districts'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-200/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Complete Success View */}
        {orderComplete ? (
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-gray-900">
                Thank You for Choosing Janatha Motors!
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                Your order reference is{' '}
                <span className="font-mono font-bold text-[#E51D24] text-base px-2 py-0.5 bg-red-50 rounded border border-red-200">
                  {createdOrderNumber}
                </span>
                . Our fulfillment team is preparing your package for dispatch.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-left text-xs text-gray-700 space-y-2 max-w-lg mx-auto">
              <div className="flex justify-between font-semibold border-b border-gray-200 pb-1">
                <span>Customer:</span>
                <span>{formData.customerName} ({formData.phone})</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Address:</span>
                <span>{formData.deliveryAddress}, {formData.district}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="capitalize">{formData.paymentMethod.replace(/_/g, ' ')}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-gray-200">
                <span>Total Amount:</span>
                <span className="text-[#E51D24]">LKR {totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/94771234567?text=${encodeURIComponent(
                  `Hi Janatha Motors, I just placed order ${createdOrderNumber} for LKR ${totalAmount.toLocaleString()}. Please confirm dispatch time.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#25D366] hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                Track on WhatsApp (+94 77 123 4567)
              </a>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          /* Order Form */
          <form onSubmit={handleSubmitOrder} className="p-6 space-y-5">
            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Full Name / Garage Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kasun Perera"
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({ ...formData, customerName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E51D24] focus:border-transparent"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Phone / WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="077 123 4567"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E51D24] focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* District */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Delivery District <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.district}
                  onChange={(e) =>
                    setFormData({ ...formData, district: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E51D24] focus:border-transparent bg-white"
                >
                  {sriLankanDistricts.map((d) => (
                    <option key={d} value={d}>
                      {d} {d === 'Colombo' ? '(LKR 450)' : '(LKR 650)'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="kasun@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E51D24] focus:border-transparent"
                />
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Full Street Delivery Address <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={2}
                placeholder="House / Workshop number, Street name, City"
                value={formData.deliveryAddress}
                onChange={(e) =>
                  setFormData({ ...formData, deliveryAddress: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E51D24] focus:border-transparent"
              />
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-2">
                Select Payment Method
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    id: 'cash_on_delivery',
                    label: 'Cash on Delivery',
                    desc: 'Pay courier when received',
                    icon: Banknote,
                  },
                  {
                    id: 'bank_transfer',
                    label: 'Direct Bank Transfer',
                    desc: 'Commercial / Sampath Bank',
                    icon: Building,
                  },
                  {
                    id: 'online_card',
                    label: 'Card / Online',
                    desc: 'Visa, Master & Genie',
                    icon: CreditCard,
                  },
                ].map((m) => (
                  <label
                    key={m.id}
                    className={`flex flex-col p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.paymentMethod === m.id
                        ? 'border-[#E51D24] bg-red-50/50 shadow-xs'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <m.icon
                        className={`w-4 h-4 ${
                          formData.paymentMethod === m.id
                            ? 'text-[#E51D24]'
                            : 'text-gray-500'
                        }`}
                      />
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={m.id}
                        checked={formData.paymentMethod === m.id}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            paymentMethod: m.id as any,
                          })
                        }
                        className="text-[#E51D24] focus:ring-[#E51D24]"
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-900">
                      {m.label}
                    </span>
                    <span className="text-[10px] text-gray-500">{m.desc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Order Summary Strip */}
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Total Items in Cart:</span>
                <span className="font-semibold text-gray-900">
                  {cart.reduce((a, b) => a + b.quantity, 0)} parts
                </span>
              </div>
              <div className="flex justify-between">
                <span>Parts Subtotal:</span>
                <span>LKR {subtotalLKR.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Courier Delivery ({formData.district}):</span>
                <span>LKR {deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                <span>Total Payable:</span>
                <span className="text-[#E51D24]">
                  LKR {totalAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-4 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] disabled:opacity-50 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-md shadow-red-900/30 active:scale-98"
            >
              {submitting ? 'Placing Order in MongoDB...' : 'Confirm & Place Order'}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E51D24]" />
              <span>100% Genuine Certified Parts • Safe & Secure Order</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
