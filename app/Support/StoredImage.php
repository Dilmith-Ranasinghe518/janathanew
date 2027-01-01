<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Model;

/**
 * Images are stored either as a path (/uploads/...) or, for some records, as embedded "data:" text.
 * Embedded ones are served from /media/... so pages and API responses stay small.
 */
class StoredImage
{
    /** Selects the image column, replacing embedded data with a short marker. */
    public const SELECT = "CASE WHEN image LIKE 'data:%' THEN 'data:' ELSE image END AS image";

    private const PREFIX = '/media/';

    private const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

    public static function url(string $kind, Model $record, string $image, int $index = 0): string
    {
        if (! str_starts_with($image, 'data:')) {
            return $image;
        }

        return self::PREFIX."{$kind}/{$record->id}/{$index}?v=".($record->updated_at?->getTimestampMs() ?? 0);
    }

    /** True for a /media/ URL: the admin form sends it back unchanged, and it must not replace the stored image. */
    public static function isMediaUrl(mixed $image): bool
    {
        return is_string($image) && str_starts_with($image, self::PREFIX);
    }

    /** @return array{type: string, bytes: string}|null */
    public static function decode(?string $image): ?array
    {
        if (! $image || ! preg_match('#^data:(image/[a-z]+);base64,#', $image, $match) || ! in_array($match[1], self::TYPES, true)) {
            return null;
        }
        $bytes = base64_decode(substr($image, strlen($match[0])), true);

        return $bytes === false ? null : ['type' => $match[1], 'bytes' => $bytes];
    }
}
