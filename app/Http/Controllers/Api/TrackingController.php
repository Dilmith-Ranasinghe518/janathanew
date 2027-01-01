<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\PromptXpress;
use App\Services\Recaptcha;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Throwable;

class TrackingController extends Controller
{
    public function __invoke(Request $request, PromptXpress $courier, Recaptcha $recaptcha): JsonResponse
    {
        // 30 lookups per visitor every 10 minutes
        $key = 'tracking:'.$request->ip();
        if (! RateLimiter::attempt($key, 30, fn () => true, 10 * 60)) {
            return $this->fail('Too many tracking lookups. Please wait a few minutes and try again.', 429)
                ->header('Retry-After', (string) RateLimiter::availableIn($key));
        }
        $trackingNo = PromptXpress::normalise($request->input('trackingNo'));
        if (! $trackingNo) {
            return $this->fail('Please enter a valid tracking number (letters and numbers only).', 400);
        }
        if (! $recaptcha->passes($request, 'tracking')) {
            return $this->fail(Recaptcha::FAILED_MESSAGE, 403);
        }

        try {
            $events = $courier->history($trackingNo);
        } catch (Throwable $e) {
            report($e);

            return $this->fail('The courier tracking service is not responding right now. Please try again shortly.', 502);
        }
        if (! $events) {
            return response()->json([
                'success' => false,
                'notFound' => true,
                'trackingNo' => $trackingNo,
                'error' => 'No delivery found for this tracking number yet. Please check the number, or try again later if it was just dispatched.',
            ], 404);
        }

        return response()->json(['success' => true, 'trackingNo' => $trackingNo, 'events' => $events]);
    }
}
