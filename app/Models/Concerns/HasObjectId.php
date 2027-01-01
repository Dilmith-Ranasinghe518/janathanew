<?php

namespace App\Models\Concerns;

use DateTimeInterface;
use Illuminate\Support\Carbon;

/** Keeps the 24-character IDs the MongoDB site used, so existing links such as /parts/{id} still work. */
trait HasObjectId
{
    public function initializeHasObjectId(): void
    {
        $this->incrementing = false;
        $this->keyType = 'string';
        $this->dateFormat = 'Y-m-d H:i:s.v';
        $this->mergeCasts(['created_at' => 'datetime', 'updated_at' => 'datetime']);
    }

    protected static function bootHasObjectId(): void
    {
        static::creating(function ($model) {
            $model->id ??= sprintf('%08x', time()).bin2hex(random_bytes(8));
        });
    }

    public static function isoDate(?DateTimeInterface $date): ?string
    {
        return $date ? Carbon::instance($date)->utc()->format('Y-m-d\TH:i:s.v\Z') : null;
    }
}
