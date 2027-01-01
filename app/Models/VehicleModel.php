<?php

namespace App\Models;

use App\Models\Concerns\HasObjectId;
use App\Support\StoredImage;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class VehicleModel extends Model
{
    use HasObjectId;

    public const BRANDS = ['Perodua', 'Proton'];

    public const FIELDS = [
        'brand' => 'brand', 'name' => 'name', 'slug' => 'slug', 'generationYears' => 'generation_years',
        'popularPartsCount' => 'popular_parts_count', 'description' => 'description', 'image' => 'image',
        'accentColor' => 'accent_color', 'isVisible' => 'is_visible',
    ];

    protected $guarded = [];

    protected $attributes = ['popular_parts_count' => 0, 'is_visible' => true];

    protected function casts(): array
    {
        return ['popular_parts_count' => 'integer', 'is_visible' => 'boolean'];
    }

    public function scopeVisible(Builder $query): void
    {
        $query->where('is_visible', true);
    }

    public function scopeWithoutImageData(Builder $query): void
    {
        $query->select(array_diff(['id', ...array_values(self::FIELDS), 'created_at', 'updated_at'], ['image']))
            ->selectRaw(StoredImage::SELECT);
    }

    public function toApi(): array
    {
        return [
            '_id' => $this->id,
            'brand' => $this->brand,
            'name' => $this->name,
            'slug' => $this->slug,
            'generationYears' => $this->generation_years,
            'popularPartsCount' => $this->popular_parts_count,
            'description' => $this->description ?? '',
            'image' => StoredImage::url('models', $this, (string) $this->image),
            'accentColor' => $this->accent_color,
            'isVisible' => $this->is_visible,
            'createdAt' => self::isoDate($this->created_at),
            'updatedAt' => self::isoDate($this->updated_at),
        ];
    }
}
