import React from 'react';
import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> / <span>Terms of Service</span>
      </nav>
      <h1 className="text-3xl font-black mb-6 text-gray-900">Terms of Service</h1>
      <div className="space-y-4 text-sm text-gray-700 leading-relaxed bg-white p-8 rounded-2xl border border-gray-200 shadow-xs">
        <h2 className="text-base font-bold text-gray-900">1. Authenticity of Components</h2>
        <p>
          Janatha Motors guarantees that all genuine spare parts cataloged with OEM numbers are 100% factory original components imported directly from authorized manufacturer channels in Malaysia and Japan.
        </p>
        <h2 className="text-base font-bold text-gray-900 pt-2">2. Pricing and Payment</h2>
        <p>
          All prices are listed in Sri Lankan Rupees (LKR) and reflect counter/online retail pricing. Delivery charges are calculated based on destination district. Cash on Delivery (COD) is available across all 25 districts.
        </p>
        <h2 className="text-base font-bold text-gray-900 pt-2">3. Fitment Responsibility</h2>
        <p>
          While our technical team assists in verifying vehicle compatibility, customers and mechanics are encouraged to provide their vehicle chassis/frame number for 100% accurate OEM fitment.
        </p>
      </div>
    </div>
  );
}
