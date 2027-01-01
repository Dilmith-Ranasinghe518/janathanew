<?php

namespace App\Support;

use App\Models\Part;
use App\Models\VehicleModel;
use Illuminate\Support\Collection;

/** Shared catalogue queries for the API, the public pages, the sitemap and llms.txt. */
class Catalog
{
    /** @return Collection<int, Part> */
    public static function parts(int $limit): Collection
    {
        return Part::query()->withoutImageData()->visible()
            ->orderByDesc('created_at')->orderByDesc('id')->limit($limit)->get();
    }

    /** Finds a part by ID, or by part number as older links did. */
    public static function findPart(string $id): ?Part
    {
        return Part::query()->withoutImageData()->find($id)
            ?? Part::query()->withoutImageData()->where('part_number', $id)->where('part_number', '!=', '')->first();
    }

    /** @return Collection<int, Part> up to 4 visible parts for the same vehicle or in the same category */
    public static function related(Part $part): Collection
    {
        return Part::query()->withoutImageData()->visible()->whereKeyNot($part->id)->orderBy('id')->get()
            ->filter(fn (Part $other) => $other->category === $part->category
                || array_intersect($other->vehicle_models, $part->vehicle_models))
            ->take(4)->values();
    }

    /** Vehicle models with the number of visible parts that fit each one. */
    public static function models(bool $includeHidden = false, string $brand = ''): Collection
    {
        $parts = Part::query()->visible()->get(['id', 'vehicle_models']);

        return VehicleModel::query()->withoutImageData()
            ->when(! $includeHidden, fn ($query) => $query->visible())
            ->when($brand !== '', fn ($query) => $query->where('brand', $brand))
            ->orderBy('brand')->orderBy('name')->get()
            ->map(fn (VehicleModel $model) => $model->toApi() + [
                'actualPartsCount' => $parts->filter(fn (Part $part) => $part->fitsModel($model->name))->count(),
            ]);
    }

    /** Visible parts for a vehicle, including combined names such as "Saga / Persona". */
    public static function partsForModel(string $name): Collection
    {
        $targets = self::names($name);

        return self::parts(200)->filter(function (Part $part) use ($targets) {
            foreach ($part->vehicle_models as $vehicle) {
                foreach (self::names($vehicle) as $candidate) {
                    foreach ($targets as $target) {
                        if (str_contains($candidate, $target) || str_contains($target, $candidate)) {
                            return true;
                        }
                    }
                }
            }

            return false;
        })->values();
    }

    private static function names(string $value): array
    {
        return array_values(array_filter(array_map('trim', preg_split('#[/&,]+#', mb_strtolower($value)))));
    }
}
