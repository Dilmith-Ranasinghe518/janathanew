<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UploadController extends Controller
{
    // Only plain raster images: no SVG/HTML, which could run scripts when served from our domain
    private const TYPES = [
        IMAGETYPE_JPEG => '.jpg', IMAGETYPE_PNG => '.png', IMAGETYPE_WEBP => '.webp', IMAGETYPE_GIF => '.gif',
    ];

    public function __invoke(Request $request): JsonResponse
    {
        $file = $request->file('file');
        if (! $file || is_array($file) || ! $file->isValid()) {
            return $this->fail($file && ! is_array($file) ? $file->getErrorMessage() : 'No file uploaded', 400);
        }
        if ($file->getSize() > 8 * 1024 * 1024) {
            return $this->fail('Image is too large (max 8 MB).', 400);
        }
        // Reads the real content, not the type the browser claims
        $extension = self::TYPES[@getimagesize($file->getPathname())[2] ?? 0] ?? null;
        if (! $extension) {
            return $this->fail('Only JPG, PNG, WEBP or GIF images can be uploaded.', 400);
        }

        $base = substr(preg_replace('/[^a-zA-Z0-9_-]/', '_', pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)), 0, 60);
        $name = now()->getTimestampMs().'-'.($base ?: 'image').$extension;
        $file->move(config('janatha.uploads_path'), $name);

        return response()->json(['success' => true, 'url' => "/uploads/{$name}"]);
    }
}
