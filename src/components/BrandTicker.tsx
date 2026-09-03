'use client';

import React from 'react';
import Link from 'next/link';

interface BrandItem {
  name: string;
  slug: string;
  logoSrc: string;
  imgClass?: string;
}

const brandList: BrandItem[] = [
  {
    name: 'PERODUA',
    slug: 'perodua',
    logoSrc: '/logos/perodua.svg',
    imgClass: 'h-8 sm:h-10 max-w-[130px] sm:max-w-[150px]',
  },
  {
    name: 'PROTON',
    slug: 'proton',
    logoSrc: '/logos/proton.svg',
    imgClass: 'h-8 sm:h-10 max-w-[130px] sm:max-w-[150px]',
  },
  {
    name: 'TOYOTA',
    slug: 'toyota',
    logoSrc: '/logos/toyota.svg',
    imgClass: 'h-7 sm:h-9 max-w-[110px]',
  },
  {
    name: 'DAIHATSU',
    slug: 'daihatsu',
    logoSrc: '/logos/daihatsu.png',
    imgClass: 'h-7 sm:h-9 max-w-[120px]',
  },
  {
    name: 'AISIN',
    slug: 'aisin',
    logoSrc: '/logos/aisin.png',
    imgClass: 'h-6 sm:h-8 max-w-[120px]',
  },
  {
    name: 'NISSAN',
    slug: 'nissan',
    logoSrc: '/logos/nissan.svg',
    imgClass: 'h-7 sm:h-9 max-w-[110px]',
  },
  {
    name: 'MAZDA',
    slug: 'mazda',
    logoSrc: '/logos/mazda.svg',
    imgClass: 'h-7 sm:h-9 max-w-[110px]',
  },
  {
    name: 'HONDA',
    slug: 'honda',
    logoSrc: '/logos/honda.svg',
    imgClass: 'h-7 sm:h-9 max-w-[110px]',
  },
  {
    name: 'MITSUBISHI',
    slug: 'mitsubishi',
    logoSrc: '/logos/mitsubishi.svg',
    imgClass: 'h-7 sm:h-9 max-w-[110px]',
  },
  {
    name: 'SUZUKI',
    slug: 'suzuki',
    logoSrc: '/logos/suzuki.svg',
    imgClass: 'h-7 sm:h-9 max-w-[110px]',
  },
];

export const BrandTicker: React.FC = () => {
  // Duplicate array 3 times for completely seamless infinite loop
  const repeatingList = [...brandList, ...brandList, ...brandList];

  return (
    <div className="relative w-full bg-[#F3F4F6] border-y border-gray-200 py-4 sm:py-5 overflow-hidden select-none">
      {/* Left and Right Edge Fade Gradients for clean transition */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F3F4F6] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F3F4F6] to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <div className="flex overflow-hidden no-scrollbar">
        <div className="animate-marquee flex items-center gap-12 sm:gap-16 pl-4">
          {repeatingList.map((brand, idx) => (
            <Link
              key={`${brand.name}-${idx}`}
              href={`/parts?brand=${brand.slug}`}
              title={`${brand.name} Genuine Spare Parts`}
              className="flex-shrink-0 flex items-center justify-center px-3 py-1 transition-all duration-200 group hover:scale-110"
            >
              {/* Real Official Brand Emblem / Logo only */}
              <div className="h-8 sm:h-10 min-w-[44px] flex items-center justify-center filter grayscale contrast-125 opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                <img
                  src={brand.logoSrc}
                  alt={`${brand.name} genuine spare parts`}
                  className={`${brand.imgClass || 'h-7 sm:h-8 max-w-[110px]'} w-auto object-contain`}
                  loading="lazy"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
