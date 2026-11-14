'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Clock, ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/shop-by-model', label: 'Shop by Model' },
  { href: '/parts', label: 'Parts Catalog' },
  { href: '/tracking', label: 'Track Your Order' },
  { href: '/contact', label: 'Contact Stores' },
];

const branches = [
  {
    name: 'Branch 1 (Main Store)',
    address: 'Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Rd, Colombo 01000',
  },
  {
    name: 'Branch 2',
    address: 'No. 225, 25 Mohideen Masjid Rd, Colombo 01000',
  },
];

const headingClass = 'text-[11px] font-bold text-white uppercase tracking-wider mb-4';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#080A0F] border-t border-gray-800/80 text-gray-400 text-xs pt-12 sm:pt-16 pb-24 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-gray-800/60">
          {/* 1. Brand */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.png" alt="Janatha Motors Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">Janatha Motors (Pvt) Ltd</h3>
                <p className="text-[11px] text-gray-500">Your trusted spare parts partner since 1978</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed max-w-sm">
              Genuine spare parts, fair prices and honest advice from our Panchikawatta counters, with
              island-wide delivery.
            </p>

            {/* Social */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://web.facebook.com/janathamotors/?_rdc=1&_rdr#"
                target="_blank"
                rel="noopener noreferrer"
                title="Janatha Motors on Facebook"
                aria-label="Janatha Motors on Facebook"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center hover:bg-[#1877F2] hover:border-[#1877F2] text-gray-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://ikman.lk/en/shops/janatha-motors"
                target="_blank"
                rel="noopener noreferrer"
                title="Janatha Motors on ikman.lk"
                aria-label="Janatha Motors on ikman.lk"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center hover:bg-white/[0.12] transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/ikman.png" alt="" className="w-4 h-4 rounded-xs object-contain" />
              </a>
              <a
                href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                aria-label="Chat with Janatha Motors on WhatsApp"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] text-gray-300 hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-2">
            <h4 className={headingClass}>Quick Links</h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-[#E51D24] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Stores */}
          <div className="lg:col-span-3">
            <h4 className={headingClass}>Our Stores</h4>
            <ul className="space-y-4">
              {branches.map((branch) => (
                <li key={branch.name} className="flex gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-200">{branch.name}</div>
                    <p className="mt-0.5 leading-relaxed">{branch.address}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & Hours */}
          <div className="lg:col-span-3">
            <h4 className={headingClass}>Contact &amp; Hours</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+94713190234"
                  className="inline-flex items-center gap-2.5 text-gray-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E51D24] flex-shrink-0" />
                  <span className="font-mono">071 319 0234</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-gray-300 hover:text-[#25D366] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 flex-shrink-0 text-[#25D366]" />
                  <span>076 132 1950</span>
                </a>
              </li>
              <li className="flex gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                <dl className="space-y-1 leading-relaxed">
                  <div className="flex gap-2">
                    <dt className="text-gray-300 w-16">Mon – Fri</dt>
                    <dd>9:00 AM – 5:00 PM</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-gray-300 w-16">Saturday</dt>
                    <dd>9:00 AM – 2:30 PM</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-gray-300 w-16">Sunday</dt>
                    <dd className="text-gray-500">Closed</dd>
                  </div>
                </dl>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom: Copyright & Attribution */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-500 text-center sm:text-left sm:pr-24 lg:pr-28 relative z-20">
          <p>© {new Date().getFullYear()} Janatha Motors (Pvt) Ltd. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-gray-400 relative z-30 pointer-events-auto">
            <span>Developed by</span>
            <a
              href="https://calcify-int.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#E51D24] font-semibold underline decoration-gray-600 hover:decoration-[#E51D24] transition-colors inline-block py-1 px-1 cursor-pointer"
            >
              Calcify Int
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
