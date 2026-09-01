'use client';

import React from 'react';
import Link from 'next/link';

interface BrandItem {
  name: string;
  slug: string;
  svgIcon: React.ReactNode;
}

const brandList: BrandItem[] = [
  {
    name: 'PERODUA',
    slug: 'perodua',
    svgIcon: (
      <svg viewBox="0 0 100 60" className="w-10 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="30" rx="42" ry="24" stroke="currentColor" strokeWidth="4" />
        <ellipse cx="44" cy="30" rx="26" ry="16" stroke="currentColor" strokeWidth="3.5" />
        <path d="M 44 14 C 58 14 68 22 68 30 C 68 38 58 46 44 46" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <circle cx="58" cy="30" r="3.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'PROTON',
    slug: 'proton',
    svgIcon: (
      <svg viewBox="0 0 100 80" className="w-9 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 50 6 L 86 24 L 76 68 L 50 78 L 24 68 L 14 24 Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="50" cy="42" r="18" stroke="currentColor" strokeWidth="3" />
        <path d="M 38 42 L 50 28 L 62 42 L 50 56 Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'TOYOTA',
    slug: 'toyota',
    svgIcon: (
      <svg viewBox="0 0 100 65" className="w-10 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="32" rx="44" ry="28" stroke="currentColor" strokeWidth="4" />
        <ellipse cx="50" cy="22" rx="24" ry="11" stroke="currentColor" strokeWidth="3.5" />
        <ellipse cx="50" cy="36" rx="12" ry="24" stroke="currentColor" strokeWidth="3.5" />
      </svg>
    ),
  },
  {
    name: 'DAIHATSU',
    slug: 'daihatsu',
    svgIcon: (
      <svg viewBox="0 0 100 70" className="w-10 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 25 15 L 62 15 C 80 15 88 24 88 35 C 88 46 80 55 62 55 L 25 55 Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        <path d="M 25 15 L 56 35 L 25 55" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'NISSAN',
    slug: 'nissan',
    svgIcon: (
      <svg viewBox="0 0 100 60" className="w-10 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="30" r="26" stroke="currentColor" strokeWidth="4" />
        <rect x="12" y="24" width="76" height="12" rx="2" fill="currentColor" />
        <text x="50" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="1">NISSAN</text>
      </svg>
    ),
  },
  {
    name: 'MAZDA',
    slug: 'mazda',
    svgIcon: (
      <svg viewBox="0 0 100 65" className="w-10 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="32" rx="42" ry="28" stroke="currentColor" strokeWidth="4" />
        <path d="M 20 28 C 36 40 44 42 50 34 C 56 42 64 40 80 28" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'HONDA',
    slug: 'honda',
    svgIcon: (
      <svg viewBox="0 0 100 70" className="w-9 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 18 12 L 82 12 C 86 12 88 15 86 24 L 78 58 C 76 64 72 66 66 66 L 34 66 C 28 66 24 64 22 58 L 14 24 C 12 15 14 12 18 12 Z" stroke="currentColor" strokeWidth="4" />
        <path d="M 32 20 L 40 58 M 68 20 L 60 58 M 36 38 L 64 38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'MITSUBISHI',
    slug: 'mitsubishi',
    svgIcon: (
      <svg viewBox="0 0 100 70" className="w-10 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,10 62,28 50,46 38,28" fill="currentColor" />
        <polygon points="65,34 77,52 65,70 53,52" fill="currentColor" />
        <polygon points="35,34 47,52 35,70 23,52" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'SUZUKI',
    slug: 'suzuki',
    svgIcon: (
      <svg viewBox="0 0 100 70" className="w-8 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 72 15 L 34 15 L 28 32 L 68 36 L 28 55 L 66 55" stroke="currentColor" strokeWidth="5.5" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
    ),
  },
];

export const BrandTicker: React.FC = () => {
  // Duplicate the array to create a seamless infinite looping slideshow
  const doubleList = [...brandList, ...brandList];

  return (
    <div className="relative w-full bg-[#F3F4F6] border-y border-gray-200 py-3 sm:py-4 overflow-hidden select-none">
      {/* Left and Right Edge Fade Gradients for clean fade-in/out */}
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#F3F4F6] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#F3F4F6] to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <div className="flex overflow-hidden no-scrollbar">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12 pl-4">
          {doubleList.map((brand, idx) => (
            <Link
              key={`${brand.name}-${idx}`}
              href={`/parts?brand=${brand.slug}`}
              className="flex-shrink-0 flex items-center gap-3 px-3 py-1.5 text-gray-500 hover:text-gray-900 transition-all duration-200 group hover:scale-105"
            >
              <div className="text-gray-500 group-hover:text-[#E51D24] transition-colors flex items-center justify-center">
                {brand.svgIcon}
              </div>
              <span className="text-xs sm:text-sm font-black tracking-widest text-gray-700 group-hover:text-[#E51D24] transition-colors uppercase whitespace-nowrap">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
