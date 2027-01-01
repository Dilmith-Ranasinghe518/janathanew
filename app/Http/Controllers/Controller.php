<?php

namespace App\Http\Controllers;

use App\Support\AdminSession;
use App\Support\StoredImage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

abstract class Controller
{
    protected function fail(string $message, int $status): JsonResponse
    {
        return response()->json(['success' => false, 'error' => $message], $status);
    }

    /** Hidden items are only returned to a logged-in admin who asks for them. */
    protected function includeHidden(Request $request): bool
    {
        return ($request->query('includeHidden') === 'true' || $request->query('portal') === 'true')
            && AdminSession::check($request);
    }

    /** Validates the request and maps the API's field names to database columns. */
    protected function columns(Request $request, array $rules, array $fields): array
    {
        $columns = [];
        foreach ($request->validate($rules) as $field => $value) {
            // An unchanged embedded image comes back as its /media/ URL: keep what is stored
            if ($field === 'image' && StoredImage::isMediaUrl($value)) {
                continue;
            }
            if ($field === 'additionalImages' && array_filter($value, StoredImage::isMediaUrl(...))) {
                continue;
            }
            $columns[$fields[$field]] = $value;
        }

        return $columns;
    }

    protected function imageRule(): array
    {
        // A path, a web address, or an embedded image (the portal's fallback when an upload fails)
        return ['string', 'max:15000000', 'regex:#^(/(?!/)|https?://|data:image/(jpeg|png|webp|gif);base64,)#'];
    }
}
