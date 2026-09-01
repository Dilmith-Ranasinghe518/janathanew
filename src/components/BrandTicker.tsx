import React from 'react';
import Link from 'next/link';

interface BrandItem {
  name: string;
  slug: string;
  tagline: string;
}

const brands: BrandItem[] = [
  { name: 'PERODUA', slug: 'perodua', tagline: 'OEM Specialist' },
  { name: 'PROTON', slug: 'proton', tagline: 'Genuine Components' },
  { name: 'TOYOTA', slug: 'toyota', tagline: 'Certified Parts' },
  { name: 'DAIHATSU', slug: 'daihatsu', tagline: 'Factory Genuine' },
  { name: 'NISSAN', slug: 'nissan', tagline: 'Replacement Line' },
  { name: 'MAZDA', slug: 'mazda', tagline: 'Original Spares' },
  { name: 'HONDA', slug: 'honda', tagline: 'OEM Maintenance' },
  { name: 'MITSUBISHI', slug: 'mitsubishi', tagline: 'Performance Spares' },
];

export const BrandTicker: React.FC = () => {
  return (
    <div className="w-full bg-[#F3F4F6] border-y border-gray-200 py-4 sm:py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 overflow-x-auto no-scrollbar py-1">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/parts?brand=${brand.slug}`}
              className="flex-shrink-0 flex flex-col items-center justify-center px-4 py-1.5 group transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black tracking-widest text-gray-700 group-hover:text-[#E51D24] transition-colors">
                  {brand.name}
                </span>
              </div>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-gray-600 group-hover:text-gray-900">
                {brand.tagline}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
