<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use App\Models\Order;
use App\Models\Part;
use App\Models\VehicleModel;
use Tests\TestCase;

class ImportTest extends TestCase
{
    private string $file;

    protected function setUp(): void
    {
        parent::setUp();
        $this->file = tempnam(sys_get_temp_dir(), 'export');
    }

    protected function tearDown(): void
    {
        unlink($this->file);
        parent::tearDown();
    }

    private function export(array $changes = []): array
    {
        $common = fn (string $id) => [
            '_id' => ['$oid' => str_pad($id, 24, '0')], '__v' => 0,
            'createdAt' => ['$date' => '2026-09-01T10:11:12.345Z'], 'updatedAt' => ['$date' => '2026-09-02T00:00:00Z'],
        ];

        return $changes + [
            'vehiclemodels' => [$common('a') + ['brand' => 'Perodua', 'name' => 'Viva', 'slug' => 'viva', 'generationYears' => '2007', 'popularPartsCount' => 4]],
            'parts' => [$common('b') + [
                'name' => 'Lamp – Right', 'partNumber' => '', 'brand' => 'Perodua', 'vehicleModels' => ['Viva'], 'category' => 'Engine', 'priceLKR' => 1250.5,
                'stock' => 2, 'image' => 'data:image/png;base64,'.self::PNG, 'additionalImages' => [], 'description' => "Line 1\nLine 2",
                'specifications' => ['Zed' => '1', 'A' => 'සිංහල'], 'isGenuine' => true, 'warranty' => 'None', 'isFeatured' => true,
            ]],
            'inquiries' => [$common('c') + ['name' => 'N', 'phone' => '1', 'vehicleMake' => 'P', 'vehicleModel' => 'V', 'partRequired' => 'X', 'status' => 'resolved']],
            'orders' => [$common('d') + ['orderNumber' => 'JM-1', 'customerName' => 'N', 'phone' => '1', 'items' => [['name' => 'X', 'quantity' => 2]], 'subtotalLKR' => 10, 'totalLKR' => 10, 'status' => 'pending']],
            'unused' => [],
        ];
    }

    private function import(array $data)
    {
        file_put_contents($this->file, json_encode($data));

        return $this->artisan('janatha:import', ['file' => $this->file]);
    }

    public function test_it_copies_every_field_and_keeps_ids_and_dates(): void
    {
        $this->import($this->export())->assertSuccessful();

        $part = Part::findOrFail(str_pad('b', 24, '0'));
        $this->assertSame('2026-09-01T10:11:12.345Z', Part::isoDate($part->created_at));
        $this->assertSame(['Zed' => '1', 'A' => 'සිංහල'], $part->specifications);
        $this->assertTrue($part->is_visible, 'A part without isVisible was public, so it stays public');
        $this->assertSame([['name' => 'X', 'quantity' => 2]], Order::sole()->items);
        $this->assertSame('resolved', Inquiry::sole()->status);
    }

    public function test_running_it_again_never_overwrites_newer_edits(): void
    {
        $this->import($this->export())->assertSuccessful();
        Part::sole()->update(['stock' => 99]);
        $this->import($this->export())->assertSuccessful();
        $this->assertSame(99, Part::sole()->stock);
    }

    public function test_unknown_data_stops_the_import_and_saves_nothing(): void
    {
        $this->import($this->export(['customers' => [['_id' => ['$oid' => 'x']]]]))->assertFailed();

        $export = $this->export();
        $export['orders'][0]['coupon'] = 'ABC';
        try {
            $this->import($export)->run();
            $this->fail('Expected the import to stop');
        } catch (\RuntimeException $e) {
            $this->assertStringContainsString('coupon', $e->getMessage());
        }
        $this->assertSame(0, Part::count() + VehicleModel::count() + Inquiry::count() + Order::count());
    }
}
