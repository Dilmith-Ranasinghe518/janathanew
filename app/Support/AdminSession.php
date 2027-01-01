<?php

namespace App\Support;

use Illuminate\Http\Request;
use RuntimeException;
use Symfony\Component\HttpFoundation\Cookie;

/** Admin login: a signed, HttpOnly, SameSite=Strict cookie, checked on every protected request. */
class AdminSession
{
    public const COOKIE = 'jms_portal_session';

    private const TTL = 60 * 60 * 12;

    public static function credentialsMatch(string $username, string $password): bool
    {
        $validUser = (string) config('janatha.admin.username');
        $validPassword = (string) config('janatha.admin.password');
        if ($validUser === '' || $validPassword === '') {
            logger()->error('ADMIN_USERNAME / ADMIN_PASSWORD are not configured.');

            return false;
        }
        $userOk = hash_equals($validUser, $username);
        $passwordOk = hash_equals($validPassword, $password);

        return $userOk && $passwordOk;
    }

    public static function username(Request $request): ?string
    {
        $parts = explode('.', (string) $request->cookies->get(self::COOKIE));
        if (count($parts) !== 2 || ! hash_equals(self::sign($parts[0]), $parts[1])) {
            return null;
        }
        $data = json_decode((string) base64_decode(strtr($parts[0], '-_', '+/')), true);

        return is_array($data) && ($data['exp'] ?? 0) >= time() ? ($data['u'] ?? null) : null;
    }

    public static function check(Request $request): bool
    {
        return self::username($request) !== null;
    }

    public static function cookie(Request $request, string $username): Cookie
    {
        $payload = self::encode(json_encode(['u' => $username, 'exp' => time() + self::TTL]));

        return self::make($request, $payload.'.'.self::sign($payload), time() + self::TTL);
    }

    public static function expiredCookie(Request $request): Cookie
    {
        return self::make($request, '', 1);
    }

    private static function make(Request $request, string $value, int $expires): Cookie
    {
        $secure = $request->isSecure() || app()->isProduction();

        return Cookie::create(self::COOKIE, $value, $expires, '/', null, $secure, true, false, Cookie::SAMESITE_STRICT);
    }

    private static function sign(string $payload): string
    {
        $secret = (string) config('janatha.admin.session_secret');
        if (strlen($secret) < 32) {
            throw new RuntimeException('SESSION_SECRET must be set (at least 32 characters) in .env.');
        }

        return self::encode(hash_hmac('sha256', $payload, $secret, true));
    }

    private static function encode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }
}
