import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Warranty Policy',
  description: 'Warranty coverage and return conditions for genuine spare parts purchased from Janatha Motors.',
  path: '/legal/warranty-policy',
});

export default function WarrantyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> / <span>Warranty & Returns</span>
      </nav>
      <div className="flex items-center gap-2 mb-2 text-[#E51D24] font-bold text-xs uppercase tracking-wider">
        <ShieldCheck className="w-4 h-4" />
        <span>Official Warranty Policy</span>
      </div>
      <h1 className="text-3xl font-black mb-6 text-gray-900">Warranty & Return Guidelines</h1>
      <div className="space-y-4 text-sm text-gray-700 leading-relaxed bg-white p-8 rounded-2xl border border-gray-200 shadow-xs">
        <p>
          Janatha Motors provides standard manufacturer warranties on all genuine spare parts:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><strong>Timing Belt Kits:</strong> 100,000 KM factory replacement warranty.</li>
          <li><strong>Brake Pads & Rotors:</strong> 12 Months / 20,000 KM manufacturing defect warranty.</li>
          <li><strong>Ignition Coils & Sensors:</strong> 6 Months electrical warranty.</li>
          <li><strong>Shock Absorbers:</strong> 1 Year hydraulic / gas seal warranty.</li>
        </ul>
        <h2 className="text-base font-bold text-gray-900 pt-2">Exchange Policy</h2>
        <p>
          Uninstalled items in original intact packaging may be exchanged within 7 days of purchase at our Panchikawatta counter or via courier return.
        </p>
      </div>
    </div>
  );
}
