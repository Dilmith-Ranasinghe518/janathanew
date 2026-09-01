'use client';

import React from 'react';
import Link from 'next/link';

interface BrandItem {
  name: string;
  slug: string;
  logoSrc: string;
}

const brandList: BrandItem[] = [
  {
    name: 'PERODUA',
    slug: 'perodua',
    logoSrc: '/logos/perodua.svg',
  },
  {
    name: 'PROTON',
    slug: 'proton',
    logoSrc: '/logos/proton.svg',
  },
  {
    name: 'TOYOTA',
    slug: 'toyota',
    logoSrc: '/logos/toyota.svg',
  },
  {
    name: 'DAIHATSU',
    slug: 'daihatsu',
    logoSrc: '/logos/daihatsu.svg',
  },
  {
    name: 'NISSAN',
    slug: 'nissan',
    logoSrc: '/logos/nissan.svg',
  },
  {
    name: 'MAZDA',
    slug: 'mazda',
    logoSrc: '/logos/mazda.svg',
  },
  {
    name: 'HONDA',
    slug: 'honda',
    logoSrc: '/logos/honda.svg',
  },
  {
    name: 'MITSUBISHI',
    slug: 'mitsubishi',
    logoSrc: '/logos/mitsubishi.svg',
  },
  {
    name: 'SUZUKI',
    slug: 'suzuki',
    logoSrc: '/logos/suzuki.svg',
  },
];

export const BrandTicker: React.FC = () => {
  // Duplicate array 3 times for completely seamless infinite loop
  const repeatingList = [...brandList, ...brandList, ...brandList];

  return (
    <div className="relative w-full bg-[#F3F4F6] border-y border-gray-200 py-3 sm:py-4 overflow-hidden select-none">
      {/* Left and Right Edge Fade Gradients for clean transition */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F3F4F6] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F3F4F6] to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <div className="flex overflow-hidden no-scrollbar">
        <div className="animate-marquee flex items-center gap-10 sm:gap-14 pl-4">
          {repeatingList.map((brand, idx) => (
            <Link
              key={`${brand.name}-${idx}`}
              href={`/parts?brand=${brand.slug}`}
              className="flex-shrink-0 flex items-center gap-2.5 sm:gap-3 px-3 py-1 text-gray-700 hover:text-black transition-all duration-200 group hover:scale-105"
            >
              {/* Real Official Brand Emblem Logo */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center filter grayscale contrast-125 opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                <img
                  src={brand.logoSrc}
                  alt={`${brand.name} genuine spare parts`}
                  className="max-h-7 sm:max-h-8 max-w-full object-contain"
                  loading="lazy"
                />
              </div>

              {/* Brand Name Text */}
              <span className="text-xs sm:text-sm font-black tracking-wider text-gray-800 group-hover:text-[#E51D24] transition-colors uppercase whitespace-nowrap font-sans">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
