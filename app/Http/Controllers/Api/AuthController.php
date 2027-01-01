<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Recaptcha;
use App\Support\AdminSession;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

class AuthController extends Controller
{
    public function login(Request $request, Recaptcha $recaptcha): JsonResponse
    {
        // Brute-force protection: 5 attempts per visitor every 15 minutes
        $key = 'login:'.$request->ip();
        if (RateLimiter::tooManyAttempts($key, 5)) {
            return $this->fail('Too many login attempts. Please try again in 15 minutes.', 429)
                ->header('Retry-After', (string) RateLimiter::availableIn($key));
        }
        RateLimiter::hit($key, 15 * 60);

        if (! $recaptcha->passes($request, 'portal_login')) {
            return $this->fail(Recaptcha::FAILED_MESSAGE, 403);
        }

        $username = $request->input('username');
        $password = $request->input('password');
        if (! is_string($username) || ! is_string($password)
            || ! AdminSession::credentialsMatch(trim($username), trim($password))) {
            return $this->fail('Invalid username or password. Please try again.', 401);
        }

        RateLimiter::clear($key);

        return response()->json([
            'success' => true,
            'message' => 'Authentication successful',
            'user' => ['username' => trim($username), 'role' => 'Administrator'],
        ])->withCookie(AdminSession::cookie($request, trim($username)));
    }

    public function logout(Request $request): JsonResponse
    {
        return response()->json(['success' => true])->withCookie(AdminSession::expiredCookie($request));
    }

    /** Lets the portal check on load whether the login is still valid. */
    public function session(Request $request): JsonResponse
    {
        $username = AdminSession::username($request);

        return response()->json([
            'authenticated' => $username !== null,
            'user' => $username !== null ? ['username' => $username] : null,
        ]);
    }
}
