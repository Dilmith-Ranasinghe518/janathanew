<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vehicle_models', function (Blueprint $table) {
            $table->char('id', 24)->primary();
            $table->string('brand', 40);
            $table->string('name', 120)->unique();
            $table->string('slug', 140)->unique();
            $table->string('generation_years', 80);
            $table->unsignedInteger('popular_parts_count')->default(0);
            $table->text('description')->nullable();
            $table->longText('image')->nullable();
            $table->string('accent_color', 120)->nullable();
            $table->boolean('is_visible')->default(true);
            $table->timestamps(3);
        });

        Schema::create('parts', function (Blueprint $table) {
            $table->char('id', 24)->primary();
            $table->string('name');
            $table->string('part_number', 120)->default('')->index();
            $table->string('brand', 40)->index();
            $table->text('vehicle_models');
            $table->string('category', 80)->index();
            $table->decimal('price_lkr', 12, 2)->default(0);
            $table->decimal('original_price_lkr', 12, 2)->nullable();
            $table->unsignedInteger('stock')->default(10);
            $table->longText('image');
            $table->longText('additional_images');
            $table->text('description');
            $table->text('specifications');
            $table->boolean('is_genuine')->default(true);
            $table->string('warranty')->default('6 Months Genuine Warranty');
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_visible')->default(true)->index();
            $table->timestamps(3);
            $table->index('created_at');
        });

        Schema::create('inquiries', function (Blueprint $table) {
            $table->char('id', 24)->primary();
            $table->string('name');
            $table->string('phone', 60);
            $table->string('vehicle_make', 120);
            $table->string('vehicle_model', 120);
            $table->string('year', 40)->nullable();
            $table->text('part_required');
            $table->string('chassis_number', 120)->nullable();
            $table->text('message')->nullable();
            $table->string('status', 20)->default('new')->index();
            $table->timestamps(3);
            $table->index('created_at');
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->char('id', 24)->primary();
            $table->string('order_number', 60)->unique();
            $table->string('customer_name');
            $table->string('phone', 60);
            $table->string('email')->nullable();
            $table->string('district', 120)->nullable();
            $table->text('delivery_address')->nullable();
            $table->longText('items');
            $table->decimal('subtotal_lkr', 12, 2)->default(0);
            $table->decimal('delivery_fee_lkr', 12, 2)->default(0);
            $table->decimal('total_lkr', 12, 2)->default(0);
            $table->string('payment_method', 60)->nullable();
            $table->string('status', 40);
            $table->timestamps(3);
        });
    }

    /** These tables hold live business data, so a rollback never drops them. */
    public function down(): void
    {
        throw new RuntimeException('Refusing to drop the site tables. Remove them by hand if you really mean to.');
    }
};
