<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\GoogleReviews;
use Illuminate\Http\JsonResponse;
use Throwable;

class ReviewController extends Controller
{
    public function __invoke(GoogleReviews $google): JsonResponse
    {
        if (! $google->configured()) {
            return response()->json(['success' => true, 'configured' => false, 'reviews' => []]);
        }
        try {
            $place = $google->load();
        } catch (Throwable $e) {
            report($e);

            return response()->json(['success' => false, 'configured' => true, 'error' => 'Failed to load Google reviews', 'reviews' => []], 502);
        }

        return $place
            ? response()->json(['success' => true, 'configured' => true] + $place)
            : response()->json(['success' => false, 'configured' => true, 'error' => 'Business not found on Google Maps', 'reviews' => []], 404);
    }
}
