<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

/** Sends the bare domain to www, and adds the security headers to every response. */
class SiteHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $host = (string) parse_url(config('janatha.site_url'), PHP_URL_HOST);
        if (str_starts_with($host, 'www.') && $request->getHost() === substr($host, 4)) {
            return redirect()->away(config('janatha.site_url').$request->getRequestUri(), 301);
        }

        $response = $next($request);
        $headers = $response->headers;

        // The Vite dev server uses another port and inline scripts the policy would block.
        // PDFs (invoice links) skip it: object-src 'none' stops browsers showing a PDF inline.
        $isPdf = str_starts_with((string) $headers->get('Content-Type'), 'application/pdf');
        if (! Vite::isRunningHot() && ! $isPdf) {
            $headers->set('Content-Security-Policy', self::policy($request->isSecure()));
        }
        $headers->set('X-Frame-Options', 'DENY');
        $headers->set('X-Content-Type-Options', 'nosniff');
        $headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()');
        $headers->set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
        if ($request->isSecure()) {
            $headers->set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains');
        }
        if ($request->is('api/*', 'jms-inter-portal')) {
            $headers->set('Cache-Control', 'no-store, max-age=0');
        }
        $headers->remove('X-Powered-By');
        header_remove('X-Powered-By');

        return $response;
    }

    private static function policy(bool $secure): string
    {
        return implode('; ', array_filter([
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob: https://images.unsplash.com https://*.googleusercontent.com https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://maps.gstatic.com https://maps.googleapis.com",
            "font-src 'self' data:",
            "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com/recaptcha/",
            'frame-src https://www.google.com https://maps.google.com',
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
            $secure ? 'upgrade-insecure-requests' : null,
        ]));
    }
}
