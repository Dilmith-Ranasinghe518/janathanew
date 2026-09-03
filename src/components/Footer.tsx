'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#080A0F] border-t border-gray-800/80 text-gray-400 text-xs pt-10 sm:pt-14 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top: Clean Brand & Hotline Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-800/60">
          {/* Brand Info */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-sm">
              <img
                src="/logo.png"
                alt="Janatha Motors Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                Janatha Motors (Pvt) Ltd
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-400">
                Official Genuine Perodua &amp; Proton Spare Parts Specialist
              </p>
            </div>
          </div>

          {/* Social Links & Quick Contact */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Facebook Link */}
            <a
              href="https://web.facebook.com/janathamotors/?_rdc=1&_rdr#"
              target="_blank"
              rel="noopener noreferrer"
              title="Janatha Motors Facebook Page"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2]/15 hover:bg-[#1877F2]/25 border border-[#1877F2]/30 text-[#4b97f7] transition-colors font-medium"
            >
              <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                <path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </a>

            {/* Ikman Link */}
            <a
              href="https://ikman.lk/en/shops/janatha-motors"
              target="_blank"
              rel="noopener noreferrer"
              title="Janatha Motors on ikman.lk"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#009845]/15 hover:bg-[#009845]/25 border border-[#009845]/30 text-[#00c853] hover:text-emerald-300 transition-colors font-medium"
            >
              <img
                src="/logos/ikman.png"
                alt="ikman.lk"
                className="w-4 h-4 rounded-sm object-contain"
              />
              <span>ikman.lk</span>
            </a>

            {/* Phone Hotline */}
            <a
              href="tel:+94713190234"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-gray-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E51D24]" />
              <span className="font-mono">071 319 0234</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 text-emerald-400 transition-colors font-medium"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>076 132 1950</span>
            </a>
          </div>
        </div>

        {/* Middle: Clean 4-Column Minimal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Branch 1 */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
              Branch 1 (Main Store)
            </span>
            <p className="text-gray-400 leading-relaxed text-[11px] sm:text-xs">
              Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Rd, Colombo 01000
            </p>
          </div>

          {/* Branch 2 */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
              Branch 2
            </span>
            <p className="text-gray-400 leading-relaxed text-[11px] sm:text-xs">
              No. 225, 25 Mohideen Masjid Rd, Colombo 01000
            </p>
          </div>

          {/* Operating Hours */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
              Store Hours
            </span>
            <p className="text-gray-400 leading-relaxed text-[11px] sm:text-xs">
              Mon – Sat: 8:30 AM – 6:00 PM <br />
              <span className="text-gray-500">Closed Sundays &amp; Poya Days</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
              Quick Links
            </span>
            <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-gray-600">•</span>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <span className="text-gray-600">•</span>
              <Link href="/shop-by-model" className="hover:text-white transition-colors">Models</Link>
              <span className="text-gray-600">•</span>
              <Link href="/parts" className="hover:text-white transition-colors">Catalog</Link>
              <span className="text-gray-600">•</span>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        {/* Bottom: Minimal Copyright & Attribution */}
        <div className="pt-6 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-500 text-center sm:text-left sm:pr-20 lg:pr-24">
          <p>© {new Date().getFullYear()} Janatha Motors (Pvt) Ltd. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-gray-400">
            <span>Developed by</span>
            <a
              href="https://calcify-int.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white font-semibold underline decoration-gray-600 hover:decoration-white transition-colors"
            >
              Calcify Int
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
