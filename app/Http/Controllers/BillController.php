<?php

namespace App\Http\Controllers;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Symfony\Component\HttpFoundation\Response;

/**
 * Invoice links sent to customers on WhatsApp: /b/<code>.
 *
 * The bill is fetched from the CRM server-to-server with a shared key and passed on, so the
 * customer's browser only ever talks to this website. Nothing else from the CRM is passed on.
 */
class BillController extends Controller
{
    /** No 0/O, 1/I/L or U: the same letters the CRM uses for its codes. */
    private const CODE = '/^[2-9A-HJKMNP-TV-Z]{10}$/';

    public function __invoke(Request $request, string $code): Response
    {
        $url = config('janatha.crm_bills.url');
        $key = config('janatha.crm_bills.key');
        if (! $url || ! $key) {
            return $this->message(503, 'Invoice links are not available right now. Please contact us.');
        }

        $code = strtoupper($code);
        if (! preg_match(self::CODE, $code)) {
            return $this->message(404, 'This link is not valid. Please check it, or contact us for a new one.');
        }

        // Codes can't be guessed, but don't let anyone try thousands of them either.
        $limit = 'bill-link:'.$request->ip();
        if (! RateLimiter::attempt($limit, 30, fn () => true, 60)) {
            return $this->message(429, 'Too many tries. Please wait a minute and open the link again.')
                ->header('Retry-After', (string) RateLimiter::availableIn($limit));
        }

        try {
            $crm = Http::withHeaders(['X-Bill-Proxy-Key' => $key, 'Accept' => 'application/pdf'])
                ->withoutRedirecting()
                ->connectTimeout(10)
                ->timeout(45)
                ->get("{$url}/api/shared-bill/{$code}");
        } catch (ConnectionException $e) {
            Log::warning('Invoice link: the CRM could not be reached', ['error' => $e->getMessage()]);

            return $this->message(502, 'We could not load this invoice right now. Please try again in a few minutes.');
        }

        if ($crm->status() === 410) {
            return $this->message(410, 'This invoice has been cancelled. Please contact us for details.');
        }
        if ($crm->status() >= 500) {
            return $this->message(502, 'We could not load this invoice right now. Please try again in a few minutes.');
        }
        if (! $crm->ok() || ! str_starts_with((string) $crm->header('Content-Type'), 'application/pdf')) {
            return $this->message(404, 'This link has expired or is not valid. Please contact us for a new one.');
        }

        // Only the file name is kept from the CRM's headers.
        $name = 'Janatha-Motors-invoice.pdf';
        if (preg_match('/filename="?([^";]+)"?/i', (string) $crm->header('Content-Disposition'), $m)) {
            $name = preg_replace('/[^A-Za-z0-9._ -]/', '_', $m[1]);
        }

        return response($crm->body(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$name.'"',
            'Cache-Control' => 'private, no-store',
            'X-Robots-Tag' => 'noindex, nofollow',
            'Referrer-Policy' => 'no-referrer',
        ]);
    }

    private function message(int $status, string $text): Response
    {
        return response()->view('bill-message', ['text' => $text], $status)
            ->header('Cache-Control', 'no-store')
            ->header('X-Robots-Tag', 'noindex, nofollow');
    }
}
