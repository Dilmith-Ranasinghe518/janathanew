'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';

interface Review {
  authorName: string;
  authorUri: string | null;
  authorPhoto: string | null;
  rating: number | null;
  text: string;
  relativeTime: string;
}

interface ReviewsResponse {
  success: boolean;
  configured: boolean;
  rating?: number | null;
  totalReviews?: number | null;
  mapsUrl?: string | null;
  reviews: Review[];
}

// Real customer reviews copied from the Janatha Motors Google Maps listing.
// Shown when the live Google Places API is not configured (or returns nothing).
// Star ratings were not included in the copy, so stars are hidden for these.
const GOOGLE_LISTING_REVIEWS: Review[] = [
  { authorName: 'Tharaka Maduranga De Zoysa', text:
    'Best place to buy the Perodua Elite genuine spare parts. They have almost all the parts for the vehicle. Very friendly team and they are well know about the parts and explain the things if you have any questions. Very supportive and friendly crew' },
  { authorName: 'Sameera Rukshan', text:
    'Best place in Sri Lanka for viva elite spare parts so far. They have really good quality ones for best prices. They also deliver in Colombo area using PickMe flash. Before that you have to call them and get pricing and bank details.' },
  { authorName: 'Vimukthi', text:
    'Geniune Perodua parts available for all perodua models. Owner is friendly and explains all. Reasonable prices and they have some genuine perodua parts even United motors find it hard to import. Highly recommeded for all you spare part needs for Perodua vehicles.' },
  { authorName: 'Hashan Eranda', text:
    'If you want to buy any part of Perodua Elite, visit or contact this place. Genuine spare parts are available. They will currier the item. I received the parcel within 24hours. The owner is friendly and supportive.' },
  { authorName: 'Mohamed Azam', text:
    'Really best service.. Price are reasonable, when i need some parts on poya leave days they are opened shop for me until i collect the parts.' },
  { authorName: 'Kanishka De Lanerolle', text:
    'Renown importer of Daihatsu and Perodua vehicle spare parts in Panchikawatte, Sri Lanka. Customer friendly service and offers island wide delivery.' },
  { authorName: 'Nuwan Kumarasinghe', text:
    'Excellent service. Friendly discussion and delivered the goods within one day. Lower price than other stores.' },
  { authorName: 'Dianne de Silva', text:
    'Excellent service and advice to customers when you purchase from them. Honest and friendly service.' },
  { authorName: 'Thusitha Hettige', text:
    'The one-stop place for your all Perodua parts.' },
  { authorName: 'Leon De Silva', text:
    'Reasonable prices and provides a quality service. Probably the best place to buy perodua products.' },
  { authorName: 'Nuwansiri Zoysa', text:
    'Excellent service provider. A trusted company for money transactions. The quality of the products is excellent.' },
  { authorName: 'Chandima Dinusha Paranagama', text:
    'One of the place in sri lanka to buy genuine perodua car spare parts with very friendly service' },
  { authorName: 'Vajindra Prarad', text:
    'One of the trusted place to buy viva elite parts, very good customer service!' },
  { authorName: 'Manoj Udenaka', text:
    'Good customer care, nice explanation on products, reasonable price, friendly people' },
  { authorName: 'Srilankan Explorer', text:
    'Small shop. But they got it all related to Perodua specially. Fast service too.' },
].map((review) => ({
  ...review,
  authorUri: null,
  authorPhoto: null,
  rating: null,
  relativeTime: '',
}));

const FALLBACK_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Janatha+Motors+Panchikawatta+Colombo';

// Minimum cards per half of the marquee so the track always overflows the screen
const MIN_TRACK_ITEMS = 8;

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export const Testimonials: React.FC = () => {
  const [data, setData] = useState<ReviewsResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((json: ReviewsResponse) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setData({ success: false, configured: false, reviews: [] });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Prefer live Google reviews; otherwise use the reviews copied from the listing
  const reviews = data && data.reviews.length > 0 ? data.reviews : GOOGLE_LISTING_REVIEWS;

  // Repeat short lists so one half of the marquee is wider than the viewport
  let half = reviews;
  while (half.length < MIN_TRACK_ITEMS) half = [...half, ...reviews];
  const track = [...half, ...half];

  const mapsUrl = data?.mapsUrl || FALLBACK_MAPS_URL;

  return (
    <section className="w-full py-14 sm:py-20 bg-white bg-tech-grid border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E51D24]">
              <Quote className="w-3.5 h-3.5" />
              Customer Stories
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Trusted by Drivers Across Sri Lanka
            </h2>
            <p className="text-sm text-gray-600 max-w-xl">
              What our customers say about Janatha Motors on Google.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-auto">
            {data?.rating && (
              <div className="text-right">
                <div className="flex items-center justify-end gap-1.5">
                  <span className="text-2xl font-black text-gray-900">{data.rating.toFixed(1)}</span>
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                {data.totalReviews && (
                  <div className="text-[11px] text-gray-500">
                    {data.totalReviews} Google reviews
                  </div>
                )}
              </div>
            )}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-xs font-bold text-gray-800 hover:border-gray-400 hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Read all on Google
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Auto-scrolling review track (pauses on hover) */}
      <div className="relative w-full overflow-hidden">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* List rendered twice so the -50% marquee loop is seamless */}
        <div className="animate-marquee items-stretch py-2" style={{ animationDuration: '70s' }}>
          {track.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[290px] sm:w-[380px] pr-4 sm:pr-5"
              aria-hidden={index >= reviews.length}
            >
              <figure className="relative h-full flex flex-col p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                <Quote className="absolute top-5 right-5 w-8 h-8 text-[#E51D24]/10" />

                {/* Rating (only when Google provides it) */}
                {item.rating !== null ? (
                  <div className="flex items-center gap-0.5 mb-4" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star < (item.rating ?? 0) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                ) : null}

                <blockquote className="pr-8 flex-1 text-sm text-gray-700 leading-relaxed line-clamp-8 sm:line-clamp-none">
                  &ldquo;{item.text}&rdquo;
                </blockquote>

                <figcaption className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
                  {item.authorPhoto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.authorPhoto}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      loading="lazy"
                    />
                  ) : (
                    <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E51D24] to-[#B3141A] text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                      {getInitials(item.authorName)}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    {item.authorUri ? (
                      <a
                        href={item.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm font-bold text-gray-900 hover:text-[#E51D24] truncate"
                      >
                        {item.authorName}
                      </a>
                    ) : (
                      <div className="text-sm font-bold text-gray-900 truncate">{item.authorName}</div>
                    )}
                    {item.relativeTime && (
                      <div className="text-xs text-gray-500 truncate">{item.relativeTime}</div>
                    )}
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
