<?php

namespace App\Models;

use App\Casts\JsonText;
use App\Models\Concerns\HasObjectId;
use Illuminate\Database\Eloquent\Model;

/** Orders from the site's earlier checkout. Nothing creates new ones; the table preserves the records. */
class Order extends Model
{
    use HasObjectId;

    public const FIELDS = [
        'orderNumber' => 'order_number', 'customerName' => 'customer_name', 'phone' => 'phone', 'email' => 'email',
        'district' => 'district', 'deliveryAddress' => 'delivery_address', 'items' => 'items',
        'subtotalLKR' => 'subtotal_lkr', 'deliveryFeeLKR' => 'delivery_fee_lkr', 'totalLKR' => 'total_lkr',
        'paymentMethod' => 'payment_method', 'status' => 'status',
    ];

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'items' => JsonText::class, 'subtotal_lkr' => 'float', 'delivery_fee_lkr' => 'float', 'total_lkr' => 'float',
        ];
    }
}
