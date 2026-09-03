import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, ShieldCheck, Clock } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#FAFAFA] border-t border-gray-200 pt-12 sm:pt-16 pb-8 text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid matching exact screenshot columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-gray-200">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
              Janatha Motors
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-sm">
              Sri Lanka&apos;s premier direct importer and stockist of genuine OEM spare parts for Perodua and Proton motor vehicles. Over two decades of technical expertise and counter service.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-800">
              <ShieldCheck className="w-4 h-4 text-[#E51D24]" />
              <span>100% Genuine Components with Factory Serial Guarantee</span>
            </div>
          </div>

          {/* Column 2: Panchikawatta Counter & Workshop Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Colombo Store Branches
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-900">Branch 1:</span> Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Rd, Colombo 01000
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E51D24] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-900">Branch 2:</span> No. 225, 25 Mohideen Masjid Rd, Colombo 01000
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E51D24] flex-shrink-0" />
                <span>Hotline: +94 71 319 0234 / WhatsApp: +94 76 132 1950</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E51D24] flex-shrink-0" />
                <span>parts@janathamotors.lk</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E51D24] flex-shrink-0" />
                <span>Mon – Sat: 8:30 AM – 6:00 PM (Closed on Sunday & Poya)</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#E51D24] transition-colors">
                  About Janatha Motors
                </Link>
              </li>
              <li>
                <Link href="/parts" className="hover:text-[#E51D24] transition-colors">
                  Online Parts Catalog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E51D24] transition-colors">
                  Support & Technical Inquiry
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-emerald-700 font-semibold"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  Chat with a Technician on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar matching screenshot */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
          <p>© {new Date().getFullYear()} Janatha Motors. Genuine Spare Parts Specialist.</p>
          <p className="font-mono text-[11px] tracking-wide text-gray-500">
            Built for reliability.
          </p>
        </div>
      </div>
    </footer>
  );
};
