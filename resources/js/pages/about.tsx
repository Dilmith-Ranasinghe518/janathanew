import React, { useState } from 'react';
import Link from '@/components/Link';
import Image from '@/components/Image';
import {
  ShieldCheck,
  Award,
  Truck,
  Users,
  CheckCircle2,
  Car,
  Wrench,
  Building,
  ArrowRight,
  Phone,
  Search,
  Clock,
  MapPin,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { QuickInquiryModal } from '@/components/QuickInquiryModal';

const FOUNDED_YEAR = 1978;

export default function AboutPage() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const yearsInBusiness = new Date().getFullYear() - FOUNDED_YEAR;

  const stats = [
    {
      value: `${yearsInBusiness}+`,
      title: 'Years of Excellence',
      desc: `Panchikawatta counter since ${FOUNDED_YEAR}`,
      badge: 'Heritage',
      icon: Award,
    },
    {
      value: '100,000+',
      title: 'Happy Customers',
      desc: 'Served across Sri Lanka',
      badge: 'Trusted',
      icon: Users,
    },
    {
      value: 'Island-Wide',
      title: 'Delivery Available',
      desc: 'Doorstep courier to every district',
      badge: 'Delivery',
      icon: Truck,
    },
    {
      value: '100%',
      title: 'Genuine Fitment',
      desc: 'Zero fake components guarantee',
      badge: 'Verified',
      icon: ShieldCheck,
    },
  ];

  const pillars = [
    {
      icon: ShieldCheck,
      title: '100% Genuine Parts Guarantee',
      desc: 'Every single component sold across our counter is direct factory-imported from Malaysia and Japan with manufacturer serial verification. Zero counterfeit parts.',
    },
    {
      icon: Wrench,
      title: 'Chassis-Matched Technical Precision',
      desc: 'Our master parts specialists cross-verify your vehicle chassis number and engine code with official technical EPC diagrams before dispatch to ensure 100% fitment accuracy.',
    },
    {
      icon: Truck,
      title: 'Prompt Island-Wide Courier Network',
      desc: 'Same-day dispatch from our Panchikawatta central warehouse. Guaranteed door-to-door prompt courier service across all 25 districts in Sri Lanka.',
    },
    {
      icon: Users,
      title: 'Trusted Workshop & Fleet Partner',
      desc: 'Supplying over 350+ certified automobile workshops, authorized collision centers, and commercial fleet managers throughout the island with bulk genuine supplies.',
    },
  ];

  const milestones = [
    {
      year: String(FOUNDED_YEAR),
      title: 'Janatha Motors Founded',
      desc: 'The late Mr. Nelson Perera opens Janatha Motors on Panchikawatta Road, Colombo 10, the heart of Sri Lanka\'s motor spare parts trade.',
    },
    {
      year: '2012',
      title: 'Dedicated Perodua & Proton Import Lines',
      desc: 'Expanded direct partnership with certified genuine parts suppliers in Malaysia, securing complete inventory access for Kelisa, Kenari, Viva, Wira, and Gen 2.',
    },
    {
      year: '2018',
      title: 'Modern Fleet & Next-Gen Support',
      desc: 'Integrated full inventory for current-generation Perodua Axia, Bezza, Myvi Gen 3, and Proton Saga / Persona / Preve models.',
    },
    {
      year: 'Present',
      title: 'Digital Ordering & Island-Wide Logistics',
      desc: 'Led by Managing Director Mr. Thushara Perera, serving customers nationwide with instant WhatsApp parts lookup, chassis fitment verification, and rapid courier delivery.',
    },
  ];

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-[#0B0E14] text-white py-10 sm:py-18 overflow-hidden border-b border-gray-800">
        {/* Background Subtle Gradient & Ambient Glow */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute -right-40 -top-40 w-96 h-96 bg-[#E51D24]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Content */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-left">
              {/* Tagline Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-gray-200 text-xs font-semibold backdrop-blur-md">
                <span className="text-red-400 font-bold uppercase tracking-wider text-[11px]">
                  Established {FOUNDED_YEAR}
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-300 text-[11px]">Colombo, Sri Lanka</span>
              </div>

              {/* Main Title */}
              <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2]">
                Sri Lanka&apos;s Trusted{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E51D24] via-[#FF5555] to-amber-400">
                  Spare Parts Partner
                </span>{' '}
                Since {FOUNDED_YEAR}
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-base text-gray-300 leading-relaxed max-w-2xl font-normal">
                Since {FOUNDED_YEAR}, Janatha Motors has served Sri Lankan motorists from Panchikawatta, growing into a leading direct importer and stockist of 100% factory-original Malaysian automotive components. We bridge the gap between manufacturer precision and island-wide vehicle owners.
              </p>

              {/* Quick Action CTAs */}
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 pt-2">
                <Link
                  href="/parts"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#E51D24] to-[#C8141A] hover:from-[#f02830] hover:to-[#db1b21] text-white text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all shadow-lg shadow-red-900/30 active:scale-98 text-center"
                >
                  <span>Browse Parts</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" />
                </Link>
                <a
                  href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20learn%20more%20about%20your%20genuine%20spare%20parts%20availability"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all shadow-md shadow-emerald-900/20 active:scale-98 text-center"
                >
                  <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Logo Showcase Card (Displayed elegantly on desktop) */}
            <div className="hidden lg:flex lg:col-span-5 items-center justify-center">
              <div className="relative w-full max-w-sm rounded-3xl bg-white/[0.04] border border-white/10 p-8 shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center text-center group">
                {/* Background Ambient Spotlight Glow */}
                <div className="absolute inset-0 bg-[#E51D24]/15 rounded-3xl blur-2xl pointer-events-none transition-all group-hover:bg-[#E51D24]/20" />

                {/* Janatha Motors Logo Emblem */}
                <div className="relative z-10 p-5 rounded-2xl bg-white shadow-xl transform group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <Logo size="lg" className="pointer-events-none" />
                </div>

                {/* Subtitle Badge */}
                <div className="relative z-10 pt-4 mt-3 border-t border-white/10 w-full space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    Janatha Motors (Pvt) Ltd
                  </span>
                  <span className="text-[11px] text-gray-400 block">
                    Sri Lanka&apos;s Trusted Spare Parts Importer
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Redesigned Stats Section */}
      <section className="relative bg-[#F9FAFB] py-8 sm:py-12 border-b border-gray-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {stats.map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-sm hover:shadow-md hover:border-red-300 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-red-500/10 border border-red-500/20 text-[#E51D24] flex items-center justify-center group-hover:bg-[#E51D24] group-hover:text-white transition-colors duration-200">
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                      {s.badge}
                    </span>
                  </div>

                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight group-hover:text-[#E51D24] transition-colors duration-200">
                      {s.value}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-gray-900 mt-1 leading-snug">
                      {s.title}
                    </div>
                    <p className="text-[11px] sm:text-xs text-gray-500 font-medium mt-0.5 leading-normal">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E51D24]">
                <Building className="w-4 h-4" />
                <span>Our Heritage & Origin</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
                Born in Panchikawatta. Built on Authenticity and Trust.
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                <p>
                  Panchikawatta Road in Colombo 10 has always been the heart of Sri Lanka&apos;s motor spare parts industry. In {FOUNDED_YEAR}, the late <strong>Mr. Nelson Perera</strong> opened <strong>Janatha Motors</strong> here with a straightforward standard: genuine parts, fair prices, and honest advice for every customer.
                </p>
                <p>
                  Over the decades the shop grew into a dedicated specialist for Malaysian vehicles. Today, under Managing Director <strong>Mr. Thushara Perera</strong>, Janatha Motors carries that same founding standard forward for a new generation of Perodua and Proton owners.
                </p>
                <p>
                  As Perodua and Proton models became Sri Lanka&apos;s most reliable daily drivers — from economical <em>Kelisa</em> and <em>Viva</em> to modern <em>Axia</em>, <em>Bezza</em>, and <em>Proton Saga</em> — the need for verified genuine components became critical. Substandard timing belts, counterfeit brake pads, and inferior suspension arms cause premature mechanical failures.
                </p>
                <p>
                  At Janatha Motors, every part on our shelf is sourced directly from certified original equipment manufacturers. When you purchase from us, you receive the exact component designed for your vehicle&apos;s factory specifications.
                </p>
              </div>

              {/* Bullet Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Direct Factory Import from Malaysia & Japan',
                  'Chassis Serial Verification for Guaranteed Fit',
                  'Counter Sales & 24h Island-Wide Courier',
                  'Dedicated Perodua & Proton EPC System',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-bold text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-[#E51D24] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Leadership */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-6">
                {[
                  {
                    role: 'Founder',
                    name: 'Late Mr. Nelson Perera',
                    note: `Founded Janatha Motors in ${FOUNDED_YEAR}`,
                    initials: 'NP',
                    image: '/images/leadership/nelson-perera.jpg',
                  },
                  {
                    role: 'Managing Director',
                    name: 'Mr. Thushara Perera',
                    note: 'Leading Janatha Motors today',
                    initials: 'TP',
                    image: '/images/leadership/thushara-perera.jpg',
                  },
                ].map((person) => (
                  <div
                    key={person.role}
                    className="flex items-center gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-gray-50/90 border border-gray-200/90 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200"
                  >
                    {person.image ? (
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#E51D24]/20 shadow-md shadow-red-900/10">
                        <Image
                          src={person.image}
                          alt={person.name}
                          widths={[160]}
                          className="object-cover object-top scale-105"
                          sizes="(max-width: 640px) 64px, 80px"
                        />
                      </div>
                    ) : (
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#E51D24] to-[#B3141A] text-white text-lg sm:text-xl font-black flex items-center justify-center flex-shrink-0 shadow-md shadow-red-900/20">
                        {person.initials}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#E51D24]">
                        {person.role}
                      </div>
                      <div className="text-base sm:text-lg font-bold text-gray-900 tracking-tight leading-snug">
                        {person.name}
                      </div>
                      <div className="text-xs sm:text-[13px] text-gray-500 mt-0.5 leading-snug">
                        {person.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Colombo Central Stores Showcase Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative bg-[#0F141C] rounded-2xl border border-gray-800 p-6 sm:p-7 shadow-2xl text-white overflow-hidden backdrop-blur-xl space-y-5">
                {/* Background ambient red glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#E51D24]/15 rounded-full blur-3xl pointer-events-none" />

                {/* Top Header Strip */}
                <div className="relative z-10 flex items-center justify-between pb-4 border-b border-gray-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-[#FF6B6B]">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        Colombo Central Stores
                      </h3>
                      <p className="text-xs text-gray-400">
                        2 Physical Counters in Colombo 10
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-[#E51D24] text-white text-[10px] font-bold uppercase tracking-wider">
                    Mon–Sat
                  </span>
                </div>

                {/* 2 Store Branch Cards */}
                <div className="relative z-10 space-y-2.5">
                  {/* Branch 1 */}
                  <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-gray-700 transition-colors">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#E51D24] text-white text-[9px] font-black uppercase tracking-wider">
                        Branch 1 (Main Store)
                      </span>
                      <span className="text-[11px] font-semibold text-gray-400">Panchikawatta</span>
                    </div>
                    <p className="text-xs text-gray-200 font-medium leading-relaxed">
                      Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Rd, Colombo 01000
                    </p>
                  </div>

                  {/* Branch 2 */}
                  <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-gray-700 transition-colors">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="px-2 py-0.5 rounded bg-gray-800 text-white text-[9px] font-black uppercase tracking-wider">
                        Branch 2
                      </span>
                      <span className="text-[11px] font-semibold text-gray-400">Mohideen Masjid</span>
                    </div>
                    <p className="text-xs text-gray-200 font-medium leading-relaxed">
                      No. 225, 25 Mohideen Masjid Rd, Colombo 01000
                    </p>
                  </div>
                </div>

                {/* Hours & Hotlines Grid */}
                <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                    <div className="flex items-center gap-1.5 text-gray-400 text-[11px] font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#E51D24]" />
                      <span>Counter Hours</span>
                    </div>
                    <div className="text-xs font-bold text-gray-100">Mon–Fri 9 AM – 5 PM</div>
                    <div className="text-[11px] font-semibold text-gray-200">Sat 9 AM – 2:30 PM</div>
                    <div className="text-[10px] text-gray-400">Closed Sunday</div>
                  </div>

                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                    <div className="flex items-center gap-1.5 text-gray-400 text-[11px] font-medium">
                      <Phone className="w-3.5 h-3.5 text-[#E51D24]" />
                      <span>Direct Hotline</span>
                    </div>
                    <a href="tel:+94713190234" className="text-xs font-bold text-[#FF6B6B] hover:underline block truncate">
                      071 319 0234
                    </a>
                    <div className="text-[10px] text-gray-400 truncate">WA: 076 132 1950</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="relative z-10 space-y-2 pt-1">
                  <button
                    onClick={() => setInquiryModalOpen(true)}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E51D24] to-[#C8141A] hover:from-[#f02830] hover:to-[#db1b21] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-red-900/30 flex items-center justify-center gap-2 active:scale-98"
                  >
                    <Search className="w-4 h-4" />
                    <span>Inquire Part Availability</span>
                  </button>
                  <a
                    href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20would%20like%20to%20check%20spare%20parts%20availability"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-gray-200 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>Quick WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Pillars of Excellence */}
      <section className="py-16 sm:py-20 bg-[#F4F5F7] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E51D24]">
              The Janatha Motors Standard
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight mt-1">
              Why Drivers & Workshops Rely On Us
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Every process at Janatha Motors is structured around authenticity, technical accuracy, and rapid dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 text-[#E51D24] flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900">{pillar.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Brand Specialization */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E51D24]">
              Specialized Manufacturer Expertise
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight mt-1">
              Complete Perodua & Proton Coverage
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              We stock the full range of genuine engine, braking, suspension, transmission, and electrical components.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Perodua Box */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-red-50 to-white border border-red-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-md bg-[#E51D24] text-white text-xs font-bold uppercase tracking-wider">
                  PERODUA GENUINE
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                Complete Perodua Model Range
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Full mechanical, body, electrical, and maintenance stock for <strong>Axia (1.0L)</strong>, <strong>Bezza (1.0L / 1.3L)</strong>, <strong>Myvi Gen 1, 2 & 3</strong>, <strong>Viva (EJ-VE / EJ-DE)</strong>, <strong>Kelisa</strong>, <strong>Kenari</strong>, and <strong>Ativa Turbo</strong>.
              </p>
              <div className="pt-2">
                <Link
                  href="/parts?brand=Perodua"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E51D24] hover:underline"
                >
                  <span>Explore All Perodua Parts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Proton Box */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-100 to-white border border-gray-300 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-md bg-[#111418] text-white text-xs font-bold uppercase tracking-wider">
                  PROTON GENUINE
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                Complete Proton Model Range
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Full mechanical, transmission, and cooling components for <strong>Proton Wira (1.3 / 1.5)</strong>, <strong>Gen 2 / Persona (1.6 CamPro)</strong>, <strong>Saga FLX / VVT</strong>, <strong>Preve Turbo</strong>, and <strong>Exora</strong>.
              </p>
              <div className="pt-2">
                <Link
                  href="/parts?brand=Proton"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 hover:text-[#E51D24] hover:underline"
                >
                  <span>Explore All Proton Parts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Milestones Timeline */}
      <section className="py-16 sm:py-20 bg-[#FAFAFA] border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E51D24]">
              Since {FOUNDED_YEAR}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight mt-1">
              Our Journey in Sri Lanka
            </h2>
          </div>

          <div className="space-y-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
              >
                <div className="flex-shrink-0">
                  <span className="inline-block px-4 py-2 rounded-xl bg-red-50 text-[#E51D24] font-black text-base sm:text-lg border border-red-200">
                    {m.year}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-gray-900">{m.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action Banner */}
      <section className="py-14 sm:py-18 bg-[#111418] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Need an Authentic Part for Your Perodua or Proton?
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Our Panchikawatta counter specialists are ready to match your part number or chassis code with factory precision.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
            <Link
              href="/parts"
              className="px-6 py-3.5 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg active:scale-98"
            >
              Explore Parts Catalog
            </Link>
            <a
              href="https://wa.me/94761321950?text=Hi%20Janatha%20Motors,%20I%20am%20looking%20for%20a%20genuine%20part%20for%20my%20vehicle"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quick Inquiry Modal */}
      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
      />
    </div>
  );
}
