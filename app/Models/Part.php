<?php

namespace App\Models;

use App\Casts\JsonText;
use App\Models\Concerns\HasObjectId;
use App\Support\StoredImage;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Part extends Model
{
    use HasObjectId;

    public const BRANDS = ['Perodua', 'Proton', 'Toyota', 'Daihatsu', 'Generic'];

    public const CATEGORIES = [
        'Engine', 'Braking', 'Suspension & Steering', 'Transmission',
        'Electrical', 'Filters & Fluids', 'Body & Lighting', 'Cooling System',
    ];

    public const DEFAULT_WARRANTY = '6 Months Genuine Warranty';

    /** API field name => database column */
    public const FIELDS = [
        'name' => 'name', 'partNumber' => 'part_number', 'brand' => 'brand', 'vehicleModels' => 'vehicle_models',
        'category' => 'category', 'priceLKR' => 'price_lkr', 'originalPriceLKR' => 'original_price_lkr',
        'stock' => 'stock', 'image' => 'image', 'additionalImages' => 'additional_images',
        'description' => 'description', 'specifications' => 'specifications', 'isGenuine' => 'is_genuine',
        'warranty' => 'warranty', 'isFeatured' => 'is_featured', 'isVisible' => 'is_visible',
    ];

    protected $guarded = [];

    protected $attributes = [
        'part_number' => '', 'vehicle_models' => '[]', 'additional_images' => '[]', 'specifications' => '{}',
        'price_lkr' => 0, 'stock' => 10, 'is_genuine' => true, 'warranty' => self::DEFAULT_WARRANTY,
        'is_featured' => false, 'is_visible' => true,
    ];

    protected function casts(): array
    {
        return [
            'vehicle_models' => JsonText::class, 'additional_images' => JsonText::class, 'specifications' => JsonText::class,
            'price_lkr' => 'float', 'original_price_lkr' => 'float', 'stock' => 'integer',
            'is_genuine' => 'boolean', 'is_featured' => 'boolean', 'is_visible' => 'boolean',
        ];
    }

    public function scopeVisible(Builder $query): void
    {
        $query->where('is_visible', true);
    }

    /** Leaves embedded image data in the database: lists only need to know that it is there. */
    public function scopeWithoutImageData(Builder $query): void
    {
        $query->select(array_diff(['id', ...array_values(self::FIELDS), 'created_at', 'updated_at'], ['image']))
            ->selectRaw(StoredImage::SELECT);
    }

    public function imageUrl(): string
    {
        return StoredImage::url('parts', $this, (string) $this->image);
    }

    /** True when one of the part's vehicles contains the given model name, ignoring case. */
    public function fitsModel(string $name): bool
    {
        foreach ($this->vehicle_models as $vehicle) {
            if (mb_stripos((string) $vehicle, $name) !== false) {
                return true;
            }
        }

        return false;
    }

    public function toApi(): array
    {
        $data = [
            '_id' => $this->id,
            'name' => $this->name,
            'partNumber' => $this->part_number,
            'brand' => $this->brand,
            'vehicleModels' => $this->vehicle_models,
            'category' => $this->category,
            'priceLKR' => self::number($this->price_lkr),
            'stock' => $this->stock,
            'image' => $this->imageUrl(),
            'additionalImages' => array_map(
                fn ($image, $i) => StoredImage::url('parts', $this, $image, $i + 1),
                $this->additional_images,
                array_keys($this->additional_images),
            ),
            'description' => $this->description,
            'specifications' => (object) $this->specifications,
            'isGenuine' => $this->is_genuine,
            'warranty' => $this->warranty,
            'isFeatured' => $this->is_featured,
            'isVisible' => $this->is_visible,
            'createdAt' => self::isoDate($this->created_at),
            'updatedAt' => self::isoDate($this->updated_at),
        ];
        if ($this->original_price_lkr !== null) {
            $data['originalPriceLKR'] = self::number($this->original_price_lkr);
        }

        return $data;
    }

    /** The fields public pages need. */
    public function toCard(): array
    {
        return [
            '_id' => $this->id,
            'name' => $this->name,
            'brand' => $this->brand === 'Generic' ? 'Perodua' : $this->brand,
            'vehicleModels' => $this->vehicle_models,
            'category' => $this->category,
            'stock' => $this->stock,
            'image' => $this->imageUrl(),
            'description' => $this->description,
            'isGenuine' => $this->is_genuine,
            'warranty' => $this->warranty,
            'isFeatured' => $this->is_featured,
            'isVisible' => $this->is_visible,
        ];
    }

    private static function number(float $value): int|float
    {
        return floor($value) === $value ? (int) $value : $value;
    }
}
