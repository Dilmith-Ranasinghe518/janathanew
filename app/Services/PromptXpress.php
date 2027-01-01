<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Throwable;

/** Prompt Xpress courier API. Lookups are public; a login token is added when credentials are set. */
class PromptXpress
{
    private const API = 'https://api.promptxpress.net';

    /** Tracking numbers look like "SP16745374": letters and digits only. */
    public static function normalise(mixed $input): ?string
    {
        if (! is_string($input)) {
            return null;
        }
        $value = preg_replace('/\s+/', '', strtoupper(trim($input)));

        return preg_match('/^[A-Z0-9]{6,20}$/D', $value) ? $value : null;
    }

    /** Status history, newest first. Empty when the courier doesn't know the number. */
    public function history(string $trackingNo): array
    {
        // A short cache keeps repeated lookups fast and polite to the courier
        return Cache::remember("tracking:{$trackingNo}", 60, function () use ($trackingNo) {
            $request = Http::acceptJson()->timeout(10);
            if ($token = $this->token()) {
                $request->withToken($token);
            }
            $response = $request->get(self::API."/packagestatus/getpackagestatusAll/{$trackingNo}");
            if ($response->notFound()) {
                return [];
            }
            $body = $response->throw()->json();
            $list = is_array($body) ? (array_is_list($body) ? $body : [$body]) : [];

            return collect($list)->filter(fn ($item) => is_array($item))->map(self::event(...))->filter()
                ->sortByDesc(fn ($event) => strtotime($event['statusDate'] ?? '') ?: 0)->values()->all();
        });
    }

    private function token(): ?string
    {
        ['user_id' => $userId, 'password' => $password] = config('janatha.prompt_xpress');
        if (! $userId || ! $password) {
            return null;
        }
        if ($cached = Cache::get('promptxpress:token')) {
            return $cached;
        }
        try {
            $token = Http::timeout(10)->post(self::API.'/login/authenticate', ['userId' => $userId, 'password' => $password])
                ->throw()->json('accessToken');
        } catch (Throwable $e) {
            report($e);

            return null;
        }
        if (! $token) {
            return null;
        }
        $claims = json_decode((string) base64_decode(strtr(explode('.', $token)[1] ?? '', '-_', '+/')), true);
        $ttl = ($claims['exp'] ?? time() + 1500) - time() - 60;
        if ($ttl > 0) {
            Cache::put('promptxpress:token', $token, $ttl);
        }

        return $token;
    }

    private static function event(array $raw): ?array
    {
        $status = is_string($raw['status'] ?? null) ? trim($raw['status']) : '';
        if ($status === '') {
            return null;
        }
        // Tidy a known spelling mistake in the courier's text
        $status = preg_replace_callback('/\brecieved\b/i', fn ($m) => $m[0][0] === 'R' ? 'Received' : 'received', $status);

        // Times come without an offset but are Sri Lanka time
        $date = is_string($raw['statusDate'] ?? null) ? trim($raw['statusDate']) : '';
        if ($date !== '' && ! preg_match('/([zZ]|[+-]\d{2}:?\d{2})$/', $date) && strtotime($date.'+05:30') !== false) {
            $date .= '+05:30';
        }

        return [
            'status' => $status,
            'branchName' => is_string($raw['branchName'] ?? null) ? trim($raw['branchName']) : '',
            'statusDate' => $date === '' ? null : $date,
        ];
    }
}
