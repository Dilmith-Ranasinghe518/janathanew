<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class GoogleReviews
{
    private const API = 'https://places.googleapis.com/v1';

    public function configured(): bool
    {
        return (bool) config('janatha.places.api_key');
    }

    /** Reviews are kept for 6 hours to keep API usage (and cost) low. Null when the business isn't found. */
    public function load(): ?array
    {
        return Cache::remember('google-reviews', now()->addHours(6), function () {
            $placeId = config('janatha.places.place_id') ?: $this->request('places.id')
                ->post(self::API.'/places:searchText', ['textQuery' => config('janatha.places.query')])
                ->throw()->json('places.0.id');
            if (! $placeId) {
                return null;
            }
            $place = $this->request('displayName,rating,userRatingCount,googleMapsUri,reviews')
                ->get(self::API."/places/{$placeId}")->throw()->json();

            return [
                'placeName' => $place['displayName']['text'] ?? null,
                'rating' => $place['rating'] ?? null,
                'totalReviews' => $place['userRatingCount'] ?? null,
                'mapsUrl' => $place['googleMapsUri'] ?? null,
                'reviews' => collect($place['reviews'] ?? [])->map(fn ($review) => [
                    'authorName' => $review['authorAttribution']['displayName'] ?? 'Google user',
                    'authorUri' => $review['authorAttribution']['uri'] ?? null,
                    'authorPhoto' => $review['authorAttribution']['photoUri'] ?? null,
                    'rating' => $review['rating'] ?? 0,
                    'text' => $review['text']['text'] ?? $review['originalText']['text'] ?? '',
                    'relativeTime' => $review['relativePublishTimeDescription'] ?? '',
                    'publishTime' => $review['publishTime'] ?? null,
                ])->filter(fn ($review) => trim($review['text']) !== '')->values()->all(),
            ];
        });
    }

    private function request(string $fields)
    {
        return Http::timeout(10)->withHeaders([
            'X-Goog-Api-Key' => config('janatha.places.api_key'), 'X-Goog-FieldMask' => $fields,
        ]);
    }
}
