<?php

namespace App\Models;

use App\Models\Concerns\HasObjectId;
use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    use HasObjectId;

    public const STATUSES = ['new', 'contacted', 'resolved'];

    public const FIELDS = [
        'name' => 'name', 'phone' => 'phone', 'vehicleMake' => 'vehicle_make', 'vehicleModel' => 'vehicle_model',
        'year' => 'year', 'partRequired' => 'part_required', 'chassisNumber' => 'chassis_number',
        'message' => 'message', 'status' => 'status',
    ];

    protected $guarded = [];

    protected $attributes = ['status' => 'new'];

    public function toApi(): array
    {
        $data = ['_id' => $this->id];
        foreach (self::FIELDS as $field => $column) {
            if ($this->{$column} !== null) {
                $data[$field] = $this->{$column};
            }
        }

        return $data + [
            'createdAt' => self::isoDate($this->created_at),
            'updatedAt' => self::isoDate($this->updated_at),
        ];
    }
}
