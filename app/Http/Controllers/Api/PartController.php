<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Part;
use App\Support\Catalog;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PartController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Part::query()->withoutImageData();
        if (! $this->includeHidden($request)) {
            $query->visible();
        }
        $brand = $request->string('brand')->toString();
        if ($brand !== '' && $brand !== 'all') {
            $query->where('brand', $brand);
        }
        $category = $request->string('category')->toString();
        if ($category !== '' && $category !== 'all') {
            $query->where('category', $category);
        }
        if ($request->query('featured') === 'true') {
            $query->where('is_featured', true);
        }
        $model = $request->string('model')->toString();
        if ($model !== '' && $model !== 'all') {
            self::whereContains($query, ['vehicle_models'], $model);
        }
        $search = $request->string('q')->toString();
        if ($search !== '') {
            self::whereContains($query, ['name', 'part_number', 'description', 'vehicle_models'], $search);
        }

        match ($request->query('sort')) {
            'price_asc' => $query->orderBy('price_lkr'),
            'price_desc' => $query->orderByDesc('price_lkr'),
            'name_asc' => $query->orderBy('name'),
            default => $query->orderByDesc('created_at'),
        };
        $limit = min(max($request->integer('limit', 50), 1), 1000);
        $parts = $query->orderByDesc('id')->limit($limit)->get();

        return response()->json([
            'success' => true,
            'count' => $parts->count(),
            'data' => $parts->map->toApi(),
        ]);
    }

    public function show(Request $request, string $id): JsonResponse
    {
        $part = Catalog::findPart($id);
        if (! $part || (! $part->is_visible && ! $this->includeHidden($request))) {
            return $this->fail('Part not found', 404);
        }

        return response()->json([
            'success' => true,
            'data' => $part->toApi(),
            'related' => Catalog::related($part)->map->toApi(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $part = Part::create($this->columns($request, $this->rules('required'), Part::FIELDS));

        return response()->json(['success' => true, 'data' => $part->toApi()], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $part = Part::find($id);
        if (! $part) {
            return $this->fail('Part not found', 404);
        }
        $part->update($this->columns($request, $this->rules('sometimes'), Part::FIELDS));

        return response()->json(['success' => true, 'data' => $part->toApi()]);
    }

    public function destroy(string $id): JsonResponse
    {
        if (! Part::whereKey($id)->delete()) {
            return $this->fail('Part not found', 404);
        }

        return response()->json(['success' => true, 'message' => 'Part deleted successfully']);
    }

    private function rules(string $presence): array
    {
        return [
            'name' => [$presence, 'filled', 'string', 'max:255'],
            'partNumber' => ['sometimes', 'present', 'string', 'max:120'],
            'brand' => [$presence, Rule::in(Part::BRANDS)],
            'vehicleModels' => ['sometimes', 'array', 'max:100'],
            'vehicleModels.*' => ['string', 'max:120'],
            'category' => [$presence, Rule::in(Part::CATEGORIES)],
            'priceLKR' => ['sometimes', 'numeric', 'min:0', 'max:9999999999'],
            'originalPriceLKR' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:9999999999'],
            'stock' => ['sometimes', 'integer', 'min:0', 'max:1000000'],
            'image' => [$presence, 'filled', ...$this->imageRule()],
            'additionalImages' => ['sometimes', 'array', 'max:20'],
            'additionalImages.*' => $this->imageRule(),
            'description' => [$presence === 'required' ? 'present' : 'sometimes', 'string', 'max:20000'],
            'specifications' => ['sometimes', 'array', 'max:100'],
            'specifications.*' => ['string', 'max:500'],
            'isGenuine' => ['sometimes', 'boolean'],
            'warranty' => ['sometimes', 'string', 'max:255'],
            'isFeatured' => ['sometimes', 'boolean'],
            'isVisible' => ['sometimes', 'boolean'],
        ];
    }

    /** Any of the columns contains the text. "%" and "_" are matched literally. */
    private static function whereContains(Builder $query, array $columns, string $text): void
    {
        $pattern = '%'.str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $text).'%';
        $query->where(function (Builder $query) use ($columns, $pattern) {
            foreach ($columns as $column) {
                $query->orWhereRaw("{$column} LIKE ? ESCAPE '!'", [$pattern]);
            }
        });
    }
}
