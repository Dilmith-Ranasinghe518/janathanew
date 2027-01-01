import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'How Janatha Motors collects, uses and protects your details when you send a spare part inquiry or order.',
  path: '/legal/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> / <span>Privacy Policy</span>
      </nav>
      <h1 className="text-3xl font-black mb-6 text-gray-900">Privacy Policy</h1>
      <div className="space-y-4 text-sm text-gray-700 leading-relaxed bg-white p-8 rounded-2xl border border-gray-200 shadow-xs">
        <p>
          At <strong>Janatha Motors</strong> (Federal Motors Building, Panchikawatta, Colombo 01000), we are committed to protecting the privacy of our customers and website visitors.
        </p>
        <h2 className="text-base font-bold text-gray-900 pt-2">1. Information We Collect</h2>
        <p>
          When you place an order or submit a spare part inquiry on our website, we collect your name, phone number, delivery address, and vehicle details (including optional chassis numbers) to verify part fitment and complete courier dispatch.
        </p>
        <h2 className="text-base font-bold text-gray-900 pt-2">2. How We Use Your Information</h2>
        <p>
          Your information is solely used for order processing, logistics coordination with courier partners across Sri Lanka, and technical parts consultation. We never sell or share your data with third-party advertisers.
        </p>
        <h2 className="text-base font-bold text-gray-900 pt-2">3. Data Security</h2>
        <p>
          All order records are securely stored within our encrypted database with access restricted to authorized Janatha Motors sales and fulfillment personnel.
        </p>
        <h2 className="text-base font-bold text-gray-900 pt-2">4. Analytics &amp; Spam Protection</h2>
        <p>
          We use Google Analytics to understand how visitors use our website, and Google reCAPTCHA to protect our inquiry
          and login forms from spam and abuse. These services may collect device and usage information and are subject
          to the Google{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#E51D24] underline">
            Privacy Policy
          </a>{' '}
          and{' '}
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-[#E51D24] underline">
            Terms of Service
          </a>
          .
        </p>
      </div>
    </div>
  );
}
