import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, MessageSquare, ShieldCheck, Clock } from 'lucide-react';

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
              Your Trusted Source for Genuine Spare Parts. Specializing in Perodua and Proton components.
            </p>

            <div className="pt-2 space-y-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                <span>No. 128, Panchikawatta Road, Colombo 10, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                <span>Hotline: +94 11 234 5678 / +94 77 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
                <span>Mon - Sat: 8:30 AM - 6:00 PM | Sunday: Closed</span>
              </div>
            </div>
          </div>

          {/* Column 2: Legal */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/legal/privacy-policy"
                  className="hover:text-[#E51D24] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/terms-of-service"
                  className="hover:text-[#E51D24] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/warranty-policy"
                  className="hover:text-[#E51D24] transition-colors"
                >
                  Warranty & Return Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/contact" className="hover:text-[#E51D24] transition-colors">
                  Store Locations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E51D24] transition-colors">
                  Support & Technical Inquiry
                </Link>
              </li>
              <li>
                <Link href="/shop-by-model" className="hover:text-[#E51D24] transition-colors">
                  Perodua & Proton Vehicle Directory
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/94771234567?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-emerald-700 font-semibold"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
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
