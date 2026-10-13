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
    imgClass: 'scale-[1.38] sm:scale-[1.42]',
  },
  {
    name: 'PROTON',
    slug: 'proton',
    logoSrc: '/logos/proton.svg',
    imgClass: 'scale-[1.38] sm:scale-[1.42]',
  },
  {
    name: 'TOYOTA',
    slug: 'toyota',
    logoSrc: '/logos/toyota.png',
    imgClass: 'scale-[1.28] sm:scale-[1.35]',
  },
  {
    name: 'DAIHATSU',
    slug: 'daihatsu',
    logoSrc: '/logos/daihatsu.png',
  },
  {
    name: 'AISIN',
    slug: 'aisin',
    logoSrc: '/logos/aisin.png',
  },
  {
    name: 'KYB',
    slug: 'kyb',
    logoSrc: '/logos/kyb.png',
  },
  {
    name: 'HONDA',
    slug: 'honda',
    logoSrc: '/logos/honda.png',
    imgClass: 'scale-[1.12] sm:scale-[1.18]',
  },
  {
    name: 'MITSUBISHI',
    slug: 'mitsubishi',
    logoSrc: '/logos/mitsubishi.png',
    imgClass: 'scale-[1.12] sm:scale-[1.18]',
  },
  {
    name: 'BOSCH',
    slug: 'bosch',
    logoSrc: '/logos/bosch.png',
  },
  {
    name: 'DENSO',
    slug: 'denso',
    logoSrc: '/logos/denso.png',
  },
  {
    name: 'APM',
    slug: 'apm',
    logoSrc: '/logos/apm.png',
  },
  {
    name: 'LUCAS',
    slug: 'lucas',
    logoSrc: '/logos/lucas.png',
  },
  {
    name: 'NGK',
    slug: 'ngk',
    logoSrc: '/logos/ngk.svg',
    imgClass: 'scale-[1.3] sm:scale-[1.38]',
  },
  {
    name: 'NTN',
    slug: 'ntn',
    logoSrc: '/logos/ntn.svg',
  },
  {
    name: 'NSK',
    slug: 'nsk',
    logoSrc: '/logos/nsk.svg',
  },
  {
    name: 'J PLUS',
    slug: 'jplus',
    logoSrc: '/logos/jplus.png',
  },
  {
    name: 'GAB',
    slug: 'gab',
    logoSrc: '/logos/gab.png',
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
                  className={`max-h-7 sm:max-h-8 max-w-[110px] w-auto object-contain ${brand.imgClass || ''}`}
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
