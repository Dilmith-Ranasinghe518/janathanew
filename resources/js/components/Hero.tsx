import React, { useEffect, useState } from 'react';
import Link from '@/components/Link';
import Image from '@/components/Image';
import { ArrowRight, Car } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

const SLIDE_INTERVAL_MS = 5000;

const heroSlides = [
  { src: '/uploads/1788457945060-Gemini_Generated_Image_5gnxcz5gnxcz5gnx.jpeg', alt: 'Perodua Axia' },
  { src: '/uploads/1788457907670-Gemini_Generated_Image_u76plhu76plhu76p.jpeg', alt: 'Perodua Viva Elite' },
  { src: '/uploads/1788457647207-Gemini_Generated_Image_qdul5pqdul5pqdul.jpeg', alt: 'Perodua Bezza' },
  { src: '/uploads/1788457775714-Gemini_Generated_Image_tbqy3xtbqy3xtbqy.jpeg', alt: 'Perodua Kelisa' },
  { src: '/uploads/1788457977874-Gemini_Generated_Image_lqybfnlqybfnlqyb.jpeg', alt: 'Perodua Ativa' },
  { src: '/uploads/1788457866153-Gemini_Generated_Image_ye5yeeye5yeeye5y.jpeg', alt: 'Perodua Kenari' },
  { src: '/uploads/1788458288774-Gemini_Generated_Image_89ldho89ldho89ld.jpeg', alt: 'Perodua Aruz' },
  { src: '/uploads/1788458138214-Gemini_Generated_Image_2zgdbh2zgdbh2zgd.jpeg', alt: 'Proton Saga' },
];

const heroStats = [
  { value: '100,000+', label: 'Happy customers', accent: 'text-white' },
  { value: '100%', label: 'Parts quality', accent: 'text-[#FF5555]' },
  { value: 'Island-wide', label: 'Delivery', accent: 'text-emerald-400' },
];

export const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-advance the background slideshow (paused for reduced-motion users)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full bg-[#0B0E14] text-white overflow-hidden border-b border-gray-800">
      {/* Background Image Slideshow: 16:9 band on phones so the full photo is visible, full-bleed from sm up */}
      <div className="absolute inset-x-0 top-0 aspect-video sm:aspect-auto sm:inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={slide.src}
                alt=""
                widths={[828, 1920]}
                sizes="100vw"
                loading={index === 0 ? 'eager' : 'lazy'}
                className={`object-cover transition-transform duration-[6500ms] ease-linear ${
                  isActive ? 'scale-105 sm:scale-110' : 'scale-100'
                }`}
              />
            </div>
          );
        })}
        {/* Overlays: even tint on mobile, left-side fade on desktop so the car stays clear */}
        <div className="absolute inset-0 bg-[#0B0E14]/10 sm:bg-[#0B0E14]/60 lg:hidden" />
        <div className="sm:hidden absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-[#0B0E14]" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0B0E14]/95 from-10% via-[#0B0E14]/70 via-45% to-transparent to-75%" />
      </div>

      {/* Background Lighting & Dot Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[560px] h-[520px] bg-[#E51D24]/15 rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to-[#0B0E14]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-10 sm:pb-16 lg:py-0 lg:min-h-[580px] lg:flex lg:items-center">
        <div className="w-full max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
          {/* Title */}
          <h1 className="pt-[calc(56.25vw-4rem)] sm:pt-0 mb-7 sm:mb-12 text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.6)]">
            <span className="block text-xl sm:text-3xl lg:text-4xl font-light tracking-tight text-gray-200 mb-2 sm:mb-3">
              Welcome to
            </span>
            <span className="block text-[2.2rem] sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-balance">
              Janatha Motors{' '}
              <span className="whitespace-nowrap text-gray-300">(Pvt) Ltd</span>
            </span>
          </h1>

          {/* Action Buttons: inline on mobile, stacked on the right, vertically centred, on desktop */}
          <div className="w-full max-w-sm sm:max-w-none mx-auto lg:mx-0 space-y-2.5 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 mb-10 sm:mb-12 lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2 lg:w-72 lg:flex-col lg:flex-nowrap lg:items-stretch lg:mb-0">
            <Link
              href="/parts"
              className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#E51D24] to-[#C8141A] hover:from-[#f02830] hover:to-[#db1b21] text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 shadow-xl shadow-red-900/40 active:scale-98 group"
            >
              <span>Explore Parts Catalog</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3 lg:flex-col lg:items-stretch">
              <Link
                href="#shop-by-model"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] lg:bg-[#0B0E14]/60 lg:hover:bg-[#0B0E14]/80 border border-white/15 text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 backdrop-blur-md active:scale-98"
              >
                <Car className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <span>Shop by Model</span>
              </Link>

              <a
                href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20genuine%20spare%20parts"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-200 shadow-lg shadow-emerald-900/30 active:scale-98"
              >
                <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Stats */}
          <dl className="grid grid-cols-3 max-w-xl mx-auto lg:mx-0 divide-x divide-white/15 border-t border-white/15 pt-6 [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
            {heroStats.map((stat) => (
              <div key={stat.label} className="px-2 sm:px-4 lg:first:pl-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd className={`text-lg sm:text-2xl font-black tracking-tight ${stat.accent}`}>
                  {stat.value}
                </dd>
                <dd className="text-[10px] sm:text-xs text-gray-300 font-medium mt-0.5">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
