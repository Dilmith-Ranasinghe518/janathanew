import { NextResponse } from 'next/server';

// Re-fetch reviews from Google at most every 6 hours to keep API usage (and cost) low
export const revalidate = 21600;

const PLACES_API = 'https://places.googleapis.com/v1';
const DEFAULT_SEARCH_QUERY = 'Janatha Motors, Panchikawatta Road, Colombo 10, Sri Lanka';

interface GooglePlaceReview {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  publishTime?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
}

interface GooglePlaceDetails {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlaceReview[];
}

async function resolvePlaceId(apiKey: string): Promise<string | null> {
  if (process.env.GOOGLE_PLACE_ID) return process.env.GOOGLE_PLACE_ID;

  const res = await fetch(`${PLACES_API}/places:searchText`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id',
    },
    body: JSON.stringify({
      textQuery: process.env.GOOGLE_PLACE_QUERY || DEFAULT_SEARCH_QUERY,
    }),
    next: { revalidate },
  });

  if (!res.ok) {
    console.error('Google Places text search failed:', res.status, await res.text());
    return null;
  }

  const data: { places?: { id: string }[] } = await res.json();
  return data.places?.[0]?.id ?? null;
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ success: true, configured: false, reviews: [] });
  }

  try {
    const placeId = await resolvePlaceId(apiKey);
    if (!placeId) {
      return NextResponse.json(
        { success: false, configured: true, error: 'Business not found on Google Maps', reviews: [] },
        { status: 404 }
      );
    }

    const res = await fetch(`${PLACES_API}/places/${placeId}`, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
      },
      next: { revalidate },
    });

    if (!res.ok) {
      console.error('Google Place details failed:', res.status, await res.text());
      return NextResponse.json(
        { success: false, configured: true, error: 'Failed to load Google reviews', reviews: [] },
        { status: 502 }
      );
    }

    const place: GooglePlaceDetails = await res.json();

    const reviews = (place.reviews ?? [])
      .map((review) => ({
        authorName: review.authorAttribution?.displayName ?? 'Google user',
        authorUri: review.authorAttribution?.uri ?? null,
        authorPhoto: review.authorAttribution?.photoUri ?? null,
        rating: review.rating ?? 0,
        text: review.text?.text ?? review.originalText?.text ?? '',
        relativeTime: review.relativePublishTimeDescription ?? '',
        publishTime: review.publishTime ?? null,
      }))
      .filter((review) => review.text.trim().length > 0);

    return NextResponse.json({
      success: true,
      configured: true,
      placeName: place.displayName?.text ?? null,
      rating: place.rating ?? null,
      totalReviews: place.userRatingCount ?? null,
      mapsUrl: place.googleMapsUri ?? null,
      reviews,
    });
  } catch (error) {
    console.error('Error loading Google reviews:', error);
    return NextResponse.json(
      { success: false, configured: true, error: 'Failed to load Google reviews', reviews: [] },
      { status: 500 }
    );
  }
}
