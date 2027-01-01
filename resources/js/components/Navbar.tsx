'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import {
  Menu,
  X,
  Phone,
  ShieldCheck,
  Home,
  Info,
  Car,
  Package,
  MapPin,
  Clock,
  ChevronRight,
  PackageSearch,
} from 'lucide-react';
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

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About Us', href: '/about', icon: Info },
    { name: 'Shop by Model', href: '/shop-by-model', icon: Car },
    { name: 'Parts Catalog', href: '/parts', icon: Package },
    { name: 'Contact Stores', href: '/contact', icon: MapPin },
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
              Your trusted spare parts partner
            </span>
          </div>

          {/* Left on mobile: Quick phone number */}
          <div className="flex sm:hidden items-center gap-1 text-[11px] text-gray-300">
            <Phone className="w-3 h-3 text-[#E51D24]" />
            <a href="tel:+94713190234" className="font-mono hover:text-white">
              071 319 0234
            </a>
          </div>

          {/* Right side contact links */}
          <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0 ml-auto">
            <Link
              href="/tracking"
              className="flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-gray-200 hover:text-white transition-colors"
            >
              <PackageSearch className="w-3.5 h-3.5 text-[#E51D24]" />
              <span>Track Order</span>
            </Link>

            <a
              href="tel:+94713190234"
              className="hidden sm:flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#E51D24]" />
              <span className="font-mono">071 319 0234</span>
            </a>

            <a
              href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20genuine%20spare%20parts"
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
          <div className="flex items-center justify-between h-16 sm:h-22">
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
                    className={`relative py-2 text-xs lg:text-sm font-semibold tracking-wider uppercase transition-colors duration-150 ${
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
                href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20parts"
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
                  onClick={() => setMobileMenuOpen(true)}
                  className="p-2.5 rounded-xl text-gray-700 hover:text-[#E51D24] hover:bg-gray-100 focus:outline-none transition-colors active:scale-95"
                  aria-label="Open mobile menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Mobile Slide-Out Sidebar Drawer */}
      {/* Overlay Backdrop */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-out Sidebar Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[84%] max-w-sm bg-white text-gray-900 shadow-2xl border-l border-gray-200 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Top Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 border border-gray-200 flex items-center justify-center shadow-xs">
              <img
                src="/logo.png"
                alt="Janatha Motors"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-xs font-bold text-gray-900 block leading-tight">
                Janatha Motors
              </span>
              <span className="text-[10px] text-[#E51D24] font-semibold block">
                Genuine Spare Parts
              </span>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors active:scale-95"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-4 no-scrollbar">
          {/* Main Links */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-3 block mb-1">
              Menu
            </span>
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              const IconComp = link.icon;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-red-50 text-[#E51D24] font-bold border border-red-100'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp
                      className={`w-4 h-4 ${isActive ? 'text-[#E51D24]' : 'text-gray-400'}`}
                    />
                    <span>{link.name}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                </Link>
              );
            })}
          </div>

          {/* Quick Vehicle Brand Shortcuts */}
          <div className="p-3 rounded-xl bg-gray-50 border border-gray-200/80 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
              Vehicle Catalog
            </span>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/shop-by-model?brand=perodua"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-white border border-gray-200 hover:border-red-300 text-center text-xs font-bold text-gray-800 hover:text-[#E51D24] transition-colors shadow-2xs"
              >
                Perodua
              </Link>
              <Link
                href="/shop-by-model?brand=proton"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-white border border-gray-200 hover:border-red-300 text-center text-xs font-bold text-gray-800 hover:text-[#E51D24] transition-colors shadow-2xs"
              >
                Proton
              </Link>
            </div>
          </div>

          {/* Store Location Card */}
          <div className="p-3 rounded-xl bg-gray-50 border border-gray-200/80 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                Colombo Stores
              </span>
              <span className="text-[10px] text-[#E51D24] font-semibold">Open Mon–Sat</span>
            </div>
            <p className="text-[11px] text-gray-600 font-medium">
              Panchikawatta &amp; Mohideen Masjid Rd, Colombo 10
            </p>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-3.5 border-t border-gray-100 bg-gray-50/50 space-y-2">
          <a
            href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20inquire%20about%20parts"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-xs active:scale-98"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href="tel:+94713190234"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-gray-800 text-xs font-bold transition-all active:scale-98 shadow-2xs"
          >
            <Phone className="w-3.5 h-3.5 text-[#E51D24]" />
            <span>Call: 071 319 0234</span>
          </a>

          {/* Social Links */}
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <a
              href="https://web.facebook.com/janathamotors/?_rdc=1&_rdr#"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 px-2 rounded-lg bg-[#1877F2]/10 text-[#1877F2] text-[11px] font-semibold flex items-center justify-center gap-1.5 border border-[#1877F2]/20"
            >
              <svg className="w-3 h-3 fill-currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href="https://ikman.lk/en/shops/janatha-motors"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 px-2 rounded-lg bg-[#009845]/10 text-[#009845] text-[11px] font-semibold flex items-center justify-center gap-1.5 border border-[#009845]/20"
            >
              <img
                src="/logos/ikman.png"
                alt="ikman.lk"
                className="w-3 h-3 rounded-xs object-contain"
              />
              <span>ikman.lk</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
