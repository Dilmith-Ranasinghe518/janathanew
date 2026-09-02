'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';

interface Slide {
  badge: string;
  titlePrefix: string;
  highlightText: string;
  titleSuffix: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  backgroundImage: string;
}

const slides: Slide[] = [
  {
    badge: '100% Genuine Parts Guaranteed',
    titlePrefix: "Sri Lanka's number one Perodua",
    highlightText: 'Genuine',
    titleSuffix: 'Spare Parts Dealer',
    subtitle:
      'Specializing in precision-engineered components for Perodua and Proton vehicles. Keep your engine running at peak performance with our certified parts.',
    primaryCtaText: 'SHOP BY MODEL',
    primaryCtaLink: '#shop-by-model',
    secondaryCtaText: 'BROWSE CATALOG',
    secondaryCtaLink: '/parts',
    backgroundImage:
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=1600&auto=format&fit=crop&q=85',
  },
  {
    badge: 'Direct OEM Certified Importer',
    titlePrefix: 'Authorized Proton & Daihatsu',
    highlightText: 'Factory',
    titleSuffix: 'Replacement Components',
    subtitle:
      'Engineered to meet exact Malaysian OEM specifications for Wira, Gen 2, Saga, Persona, and the complete Daihatsu platform.',
    primaryCtaText: 'VIEW PROTON PARTS',
    primaryCtaLink: '/shop-by-model?brand=Proton',
    secondaryCtaText: 'CHECK COMPATIBILITY',
    secondaryCtaLink: '/contact',
    backgroundImage:
      'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=1600&auto=format&fit=crop&q=85',
  },
  {
    badge: 'Island-wide Express Garage Delivery',
    titlePrefix: 'Fast Dispatch Across All',
    highlightText: 'Sri Lanka',
    titleSuffix: 'Districts & Service Centers',
    subtitle:
      'From Colombo to Kandy, Galle, and Jaffna. Same-day dispatch on in-stock genuine brake pads, timing belts, suspension, and filters.',
    primaryCtaText: 'EXPLORE AXIA & BEZZA',
    primaryCtaLink: '/shop-by-model?model=Axia',
    secondaryCtaText: 'GET A QUOTE',
    secondaryCtaLink: '/contact',
    backgroundImage:
      'https://images.unsplash.com/photo-1600793575654-910699b5e4d4?w=1600&auto=format&fit=crop&q=85',
  },
];

export const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto carousel slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex items-center bg-[#0d1117] overflow-hidden">
      {/* Background with Dark Automotive Workbench Overlay matching screenshot */}
      <div className="absolute inset-0 z-0">
        {slides.map((s, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Dark mechanical workbench photo */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-10000"
              style={{
                backgroundImage: `url(${s.backgroundImage})`,
              }}
            />
            {/* Cinematic Gradient Overlays for high legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-black/40" />
          </div>
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24">
        <div className="max-w-2xl lg:max-w-3xl space-y-3.5 sm:space-y-6">
          {/* 100% Genuine Parts Guaranteed Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#E51D24] text-white text-[10px] sm:text-xs font-bold tracking-wide uppercase shadow-lg shadow-red-900/40 border border-red-400/30 animate-fadeIn">
            <ShieldCheck className="w-3.5 h-3.5 text-white flex-shrink-0" />
            <span className="truncate">{slide.badge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.2]">
            {slide.titlePrefix}{' '}
            <span className="text-[#FF6B6B] drop-shadow-sm font-black">
              {slide.highlightText}
            </span>{' '}
            {slide.titleSuffix}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-base lg:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl line-clamp-3 sm:line-clamp-none">
            {slide.subtitle}
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
            <Link
              href={slide.primaryCtaLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-md bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 shadow-lg shadow-red-900/40 active:scale-95 group text-center"
            >
              <span>{slide.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
            </Link>

            <Link
              href={slide.secondaryCtaLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-md bg-black/40 hover:bg-black/60 text-white text-xs sm:text-sm font-bold tracking-wider uppercase border border-gray-500/50 hover:border-gray-300 transition-all duration-200 backdrop-blur-sm active:scale-95 text-center"
            >
              <span>{slide.secondaryCtaText}</span>
            </Link>
          </div>

          {/* Feature Micro-Pills */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 sm:pt-4 text-[11px] sm:text-xs text-gray-300 sm:text-gray-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
              Direct Factory OEM Import
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
              Colombo 24hr Dispatch
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E51D24] flex-shrink-0" />
              Chassis Fitment Guarantee
            </span>
          </div>
        </div>
      </div>

      {/* Carousel Indicators at bottom */}
      <div className="absolute bottom-3.5 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full focus:outline-none ${
              idx === currentSlide
                ? 'w-7 sm:w-9 h-1 sm:h-1.5 bg-[#E51D24]'
                : 'w-4 sm:w-6 h-1 sm:h-1.5 bg-gray-500/50 hover:bg-gray-400'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
