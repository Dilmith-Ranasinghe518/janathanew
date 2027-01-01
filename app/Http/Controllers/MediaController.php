<?php

namespace App\Http\Controllers;

use App\Models\Part;
use App\Models\VehicleModel;
use App\Support\AdminSession;
use App\Support\StoredImage;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/** Serves images that are embedded in the database. The URL changes whenever the record does. */
class MediaController extends Controller
{
    public function __invoke(Request $request, string $kind, string $id, int $index): Response
    {
        $record = $kind === 'parts' ? Part::find($id) : VehicleModel::find($id);
        abort_if(! $record || (! $record->is_visible && ! AdminSession::check($request)), 404);

        $source = $index === 0 ? $record->image : ($record->additional_images[$index - 1] ?? null);
        $image = StoredImage::decode($source);
        abort_if(! $image, 404);

        return response($image['bytes'], 200, [
            'Content-Type' => $image['type'],
            'Cache-Control' => $record->is_visible ? 'public, max-age=31536000, immutable' : 'private, no-store',
        ]);
    }
}
