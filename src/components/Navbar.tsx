'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT US', href: '/about' },
    { name: 'SHOP BY MODEL', href: '/shop-by-model' },
    { name: 'PARTS CATALOG', href: '/parts' },
    { name: 'CONTACT US', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top micro bar for quick support */}
      <div className="bg-[#111418] text-gray-300 text-xs py-1.5 px-3 sm:px-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Slogan visible on sm+ screens */}
          <div className="hidden sm:flex items-center gap-2 truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
            <span className="text-xs text-gray-300 truncate">
              Official Genuine Perodua & Proton Specialist in Sri Lanka
            </span>
          </div>

          {/* Left on mobile: Quick phone number */}
          <div className="flex sm:hidden items-center gap-1 text-[11px] text-gray-300">
            <Phone className="w-3 h-3 text-[#E51D24]" />
            <a href="tel:+94112345678" className="font-mono hover:text-white">
              +94 11 234 5678
            </a>
          </div>

          {/* Right side contact links */}
          <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0 ml-auto">
            <a
              href="tel:+94112345678"
              className="hidden sm:flex items-center gap-1 text-xs text-gray-300 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#E51D24]" />
              <span className="hidden md:inline">Call Us:</span>
              <span className="font-mono">+94 11 234 5678</span>
            </a>
            <a
              href="https://wa.me/94771234567?text=Hi%20Janatha%20Motors,%20I%20need%20assistance%20with%20spare%20parts"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:text-emerald-400 transition-colors flex items-center gap-1 text-[11px] sm:text-xs font-semibold"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full bg-white transition-shadow ${
          isScrolled ? 'shadow-md border-b border-gray-200' : 'border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-18">
            {/* Left: Brand Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Logo size="md" />
            </div>

            {/* Center: Desktop Nav Links */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative py-2 text-xs lg:text-sm font-semibold tracking-wider transition-colors duration-150 ${
                      isActive
                        ? 'text-[#E51D24] font-bold'
                        : 'text-gray-700 hover:text-[#E51D24]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E51D24] rounded-full transition-all duration-300" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <a
                href="https://wa.me/94771234567?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20parts"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xs:inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Inquire on WhatsApp</span>
              </a>

              {/* Mobile menu toggle button */}
              <div className="flex md:hidden">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2.5 rounded-xl text-gray-700 hover:text-[#E51D24] hover:bg-gray-100 focus:outline-none transition-colors"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-1.5 shadow-xl animate-fadeIn">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3.5 py-3 rounded-xl text-sm font-bold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-red-50 text-[#E51D24]'
                      : 'text-gray-800 hover:bg-gray-50 hover:text-[#E51D24]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="https://wa.me/94771234567?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20parts"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#25D366] text-white text-xs font-bold shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp (+94 77 123 4567)</span>
              </a>
              <a
                href="tel:+94112345678"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-gray-100 text-gray-800 text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5 text-[#E51D24]" />
                <span>Call Hotline (+94 11 234 5678)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
