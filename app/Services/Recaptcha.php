<?php

namespace App\Services;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Throwable;

/** Google reCAPTCHA v3. Verification is skipped while RECAPTCHA_SECRET_KEY is empty. */
class Recaptcha
{
    public const FAILED_MESSAGE = 'We could not verify your request. Please refresh the page and try again, or contact us on WhatsApp.';

    public function passes(Request $request, string $action): bool
    {
        $secret = config('janatha.recaptcha.secret');
        if (! $secret) {
            return true;
        }

        $token = $request->input('recaptchaToken');
        $reason = 'missing-token';
        if (is_string($token) && strlen($token) >= 20 && strlen($token) <= 4000) {
            try {
                $result = Http::asForm()->timeout(10)->post('https://www.google.com/recaptcha/api/siteverify', [
                    'secret' => $secret, 'response' => $token, 'remoteip' => $request->ip(),
                ])->json();
                $reason = match (true) {
                    ! ($result['success'] ?? false) => implode(',', $result['error-codes'] ?? []) ?: 'invalid-token',
                    ($result['action'] ?? null) !== $action => 'action-mismatch',
                    isset($result['score']) && $result['score'] < config('janatha.recaptcha.min_score') => 'low-score',
                    default => null,
                };
                if ($reason === null) {
                    return true;
                }
            } catch (Throwable $e) {
                report($e);
                $reason = 'verification-error';
            }
        }
        logger()->warning("{$action} blocked by reCAPTCHA: {$reason}");

        return false;
    }
}
