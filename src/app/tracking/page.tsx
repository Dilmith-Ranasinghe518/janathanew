'use client';

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CircleAlert,
  CircleCheck,
  Clock,
  Copy,
  MapPin,
  Package,
  PackageCheck,
  PackageSearch,
  Search,
  Truck,
} from 'lucide-react';
import { WheelSpinner, PageLoader } from '@/components/Loader';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { RecaptchaNotice } from '@/components/Recaptcha';
import { getRecaptchaToken } from '@/lib/recaptchaClient';
import { formatLkDateTime } from '@/lib/datetime';

interface TrackingEvent {
  status: string;
  branchName: string;
  statusDate: string | null;
}

type Lookup =
  | { state: 'idle' }
  | { state: 'loading'; trackingNo: string }
  | { state: 'found'; trackingNo: string; events: TrackingEvent[] }
  | { state: 'error'; trackingNo: string; message: string; notFound: boolean };

type Tone = 'delivered' | 'problem' | 'moving';

// Classify a courier status text for colour + icon
function toneOf(status: string): Tone {
  const s = status.toLowerCase();
  if (/(deliver(ed)?$|delivered|completed|handed over)/.test(s) && !/(un|not|fail|attempt)/.test(s)) return 'delivered';
  if (/(return|fail|undeliver|not deliver|reject|cancel|hold|damag|lost|wrong|refus)/.test(s)) return 'problem';
  return 'moving';
}

const TONE_STYLES: Record<Tone, { badge: string; dot: string; icon: React.ElementType; label: string }> = {
  delivered: { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', icon: PackageCheck, label: 'Delivered' },
  problem: { badge: 'bg-red-50 text-[#E51D24] border-red-200', dot: 'bg-[#E51D24]', icon: CircleAlert, label: 'Needs attention' },
  moving: { badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500', icon: Truck, label: 'On the way' },
};

// Simple journey bar derived from the furthest milestone seen in the history
const STEPS = ['Order dispatched', 'In transit', 'Out for delivery', 'Delivered'];
function journeyStep(events: TrackingEvent[]): number {
  const all = events.map((e) => e.status.toLowerCase()).join(' | ');
  if (events[0] && toneOf(events[0].status) === 'delivered') return 3;
  if (/out for deliver|with (the )?rider|on route|delivery attempt/.test(all)) return 2;
  if (/transit|sort|hub|branch|transfer|received at|arrived|dispatch(ed)? to/.test(all)) return 1;
  return 0;
}


function TrackingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialNo = searchParams.get('no') || '';

  const [input, setInput] = useState(initialNo);
  const [lookup, setLookup] = useState<Lookup>({ state: 'idle' });
  const [copied, setCopied] = useState(false);
  const autoSearched = useRef(false);

  const track = useCallback(
    async (raw: string) => {
      const trackingNo = raw.trim().toUpperCase().replace(/\s+/g, '');
      if (!trackingNo) return;
      setLookup({ state: 'loading', trackingNo });
      router.replace(`/tracking?no=${encodeURIComponent(trackingNo)}`, { scroll: false });

      try {
        const recaptchaToken = await getRecaptchaToken('tracking');
        const res = await fetch('/api/tracking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ trackingNo, recaptchaToken }),
        });
        const data = await res.json();
        if (data.success) {
          setLookup({ state: 'found', trackingNo: data.trackingNo, events: data.events });
        } else {
          setLookup({
            state: 'error',
            trackingNo,
            message: data.error || 'Could not find this tracking number.',
            notFound: Boolean(data.notFound),
          });
        }
      } catch {
        setLookup({
          state: 'error',
          trackingNo,
          message: 'Something went wrong. Please check your connection and try again.',
          notFound: false,
        });
      }
    },
    [router]
  );

  // Shareable links: /tracking?no=SP16745374 searches automatically
  useEffect(() => {
    if (initialNo && !autoSearched.current) {
      autoSearched.current = true;
      track(initialNo);
    }
  }, [initialNo, track]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    track(input);
  };

  const copyLink = async () => {
    if (lookup.state !== 'found') return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/tracking?no=${lookup.trackingNo}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) – ignore
    }
  };

  const whatsappHelp = `https://wa.me/94761321950?text=${encodeURIComponent(
    `Hi Janatha Motors, I need help with my delivery${'trackingNo' in lookup ? ` (tracking no: ${lookup.trackingNo})` : ''}.`
  )}`;

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen">
      {/* Header + search */}
      <section className="relative bg-[#0B0E14] text-white overflow-hidden border-b border-gray-800">
        <div className="absolute -top-32 -right-24 w-96 h-96 bg-[#E51D24]/15 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-bold uppercase tracking-wider text-red-400">
            <PackageSearch className="w-3.5 h-3.5" />
            Delivery Tracking
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight">Track Your Order</h1>
          <p className="mt-3 text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            Enter the tracking number we sent you to see where your spare parts are right now.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-2.5 max-w-xl mx-auto">
            <label htmlFor="tracking-no" className="sr-only">
              Tracking number
            </label>
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="tracking-no"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. SP16745374"
                autoComplete="off"
                spellCheck={false}
                maxLength={20}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-gray-900 text-sm font-semibold uppercase tracking-wider placeholder:normal-case placeholder:tracking-normal placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-[#E51D24]"
              />
            </div>
            <button
              type="submit"
              disabled={lookup.state === 'loading' || !input.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#E51D24] to-[#C8141A] hover:from-[#f02830] hover:to-[#db1b21] text-white text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-red-900/40 disabled:opacity-60 active:scale-98"
            >
              {lookup.state === 'loading' ? <WheelSpinner size={18} className="text-white" /> : <PackageSearch className="w-4 h-4" />}
              Track
            </button>
          </form>
          <RecaptchaNotice className="mt-3 !text-gray-500" />
        </div>
      </section>

      {/* Results */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {lookup.state === 'idle' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            {[
              { icon: Package, title: 'Find your number', text: 'It’s in the SMS or WhatsApp message we send after dispatch.' },
              { icon: Truck, title: 'Island-wide delivery', text: 'Your parts are delivered by our courier partner Prompt Xpress.' },
              { icon: WhatsAppIcon, title: 'Need help?', text: 'Message us on WhatsApp and we’ll check it for you.' },
            ].map((tip) => (
              <div key={tip.title} className="p-5 rounded-2xl bg-white border border-gray-200">
                <tip.icon className="w-5 h-5 mx-auto text-[#E51D24]" />
                <div className="mt-2 text-sm font-bold text-gray-900">{tip.title}</div>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">{tip.text}</p>
              </div>
            ))}
          </div>
        )}

        {lookup.state === 'loading' && (
          <PageLoader label="Checking with the courier" className="min-h-[280px] bg-white rounded-2xl border border-gray-200" />
        )}

        {lookup.state === 'error' && (
          <div role="alert" className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 text-center">
            <CircleAlert className="w-10 h-10 mx-auto text-[#E51D24]" />
            <h2 className="mt-3 text-lg font-black text-gray-900">
              {lookup.notFound ? 'Tracking number not found' : 'Tracking unavailable'}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              <span className="font-mono font-semibold text-gray-700">{lookup.trackingNo}</span>
            </p>
            <p className="mt-3 text-sm text-gray-600 max-w-md mx-auto">{lookup.message}</p>
            <a
              href={whatsappHelp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Ask us on WhatsApp
            </a>
          </div>
        )}

        {lookup.state === 'found' && (() => {
          const latest = lookup.events[0];
          const tone = TONE_STYLES[toneOf(latest.status)];
          const step = journeyStep(lookup.events);
          const isProblem = toneOf(latest.status) === 'problem';
          const LatestIcon = tone.icon;

          return (
            <div className="space-y-5">
              {/* Current status */}
              <div className="p-5 sm:p-7 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${tone.badge}`}>
                      <LatestIcon className="w-6 h-6" />
                    </span>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Current status</div>
                      <div className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">{latest.status}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                        {latest.branchName && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {latest.branchName}
                          </span>
                        )}
                        {latest.statusDate && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {formatLkDateTime(latest.statusDate)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end gap-2">
                    <span className="font-mono text-sm font-bold text-gray-900">{lookup.trackingNo}</span>
                    <button
                      type="button"
                      onClick={copyLink}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      {copied ? <CircleCheck className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Link copied' : 'Copy tracking link'}
                    </button>
                  </div>
                </div>

                {/* Journey bar (hidden when the parcel has a problem status) */}
                {!isProblem && (
                  <ol className="mt-7 grid grid-cols-4 gap-1.5" aria-label="Delivery progress">
                    {STEPS.map((label, index) => {
                      const done = index <= step;
                      return (
                        <li key={label} className="space-y-2">
                          <div className={`h-1.5 rounded-full ${done ? (step === 3 ? 'bg-emerald-500' : 'bg-[#E51D24]') : 'bg-gray-200'}`} />
                          <div className={`text-[10px] sm:text-xs font-semibold leading-tight ${done ? 'text-gray-900' : 'text-gray-400'}`}>
                            {label}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>

              {/* History timeline */}
              <div className="p-5 sm:p-7 rounded-2xl bg-white border border-gray-200">
                <div className="flex items-baseline justify-between gap-3 mb-5">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">Delivery history</h2>
                  <span className="text-[11px] text-gray-400">Sri Lanka time</span>
                </div>
                <ol className="relative">
                  {lookup.events.map((event, index) => {
                    const style = TONE_STYLES[toneOf(event.status)];
                    const isLatest = index === 0;
                    return (
                      <li key={`${event.statusDate}-${index}`} className="relative flex gap-4 pb-6 last:pb-0">
                        {index < lookup.events.length - 1 && (
                          <span className="absolute left-[7px] top-5 bottom-0 w-px bg-gray-200" aria-hidden="true" />
                        )}
                        <span
                          className={`relative mt-1 w-[15px] h-[15px] rounded-full flex-shrink-0 ring-4 ${
                            isLatest ? `${style.dot} ring-gray-100` : 'bg-gray-300 ring-white'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className={`text-sm ${isLatest ? 'font-bold text-gray-900' : 'font-semibold text-gray-700'}`}>
                            {event.status}
                          </div>
                          <div className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-gray-500">
                            {event.branchName && <span>{event.branchName}</span>}
                            {event.statusDate && <span>{formatLkDateTime(event.statusDate)}</span>}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-5 rounded-2xl bg-[#0F141C] text-white">
                <p className="text-sm text-gray-300">Question about this delivery?</p>
                <a
                  href={whatsappHelp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          );
        })()}

        <p className="mt-10 text-center text-xs text-gray-400">
          Tracking information is provided by our courier partner Prompt Xpress.{' '}
          <Link href="/contact" className="underline hover:text-gray-600">
            Contact our stores
          </Link>{' '}
          for order questions.
        </p>
      </section>
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<PageLoader label="Loading tracking" className="min-h-screen" />}>
      <TrackingContent />
    </Suspense>
  );
}
