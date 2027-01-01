<?php

namespace App\Console\Commands;

use App\Models\Inquiry;
use App\Models\Order;
use App\Models\Part;
use App\Models\VehicleModel;
use Illuminate\Console\Command;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class ImportMongo extends Command
{
    protected $signature = 'janatha:import {file=storage/app/private/mongo-export.json}';

    protected $description = 'Copy the MongoDB export into MySQL. Only adds missing records; never changes or deletes existing ones.';

    private const COLLECTIONS = [
        'vehiclemodels' => VehicleModel::class,
        'parts' => Part::class,
        'inquiries' => Inquiry::class,
        'orders' => Order::class,
    ];

    public function handle(): int
    {
        $file = $this->argument('file');
        $path = str_starts_with($file, '/') ? $file : base_path($file);
        if (! is_file($path)) {
            $this->error("Export file not found: {$path}");

            return self::FAILURE;
        }
        $data = json_decode(file_get_contents($path), true, 512, JSON_THROW_ON_ERROR);

        foreach ($data as $collection => $documents) {
            if ($documents && ! isset(self::COLLECTIONS[$collection])) {
                $this->error("The export contains \"{$collection}\", which has no MySQL table. Nothing was imported.");

                return self::FAILURE;
            }
        }

        // All or nothing: any problem undoes the whole import
        $rows = DB::transaction(function () use ($data) {
            $rows = [];
            foreach (self::COLLECTIONS as $collection => $class) {
                $added = $kept = 0;
                foreach ($data[$collection] ?? [] as $document) {
                    if ($class::query()->whereKey($document['_id']['$oid'])->exists()) {
                        $kept++;

                        continue;
                    }
                    $this->add($class, $document, $collection);
                    $added++;
                }
                $rows[] = [$collection, count($data[$collection] ?? []), $added, $kept, $class::query()->count()];
            }

            return $rows;
        });

        $this->table(['Collection', 'In export', 'Added', 'Already there (unchanged)', 'Now in MySQL'], $rows);
        $this->info('Import complete. Every added record was read back and matched the export.');

        return self::SUCCESS;
    }

    /** @param class-string<Model> $class */
    private function add(string $class, array $document, string $collection): void
    {
        $id = $document['_id']['$oid'];
        $unknown = array_diff(array_keys($document), ['_id', '__v', 'createdAt', 'updatedAt'], array_keys($class::FIELDS));
        if ($unknown) {
            throw new RuntimeException("{$collection} {$id} has fields with no MySQL column: ".implode(', ', $unknown));
        }

        $expected = [];
        foreach ($class::FIELDS as $field => $column) {
            if (array_key_exists($field, $document)) {
                $expected[$column] = $document[$field];
            }
        }

        $record = new $class($expected);
        $record->id = $id;
        $record->timestamps = false;
        foreach (['created_at' => 'createdAt', 'updated_at' => 'updatedAt'] as $column => $field) {
            if (isset($document[$field])) {
                $expected[$column] = $record->{$column} = self::date($document[$field]);
            }
        }
        $record->save();

        $saved = $class::query()->findOrFail($id);
        foreach ($expected as $column => $value) {
            $actual = $saved->{$column};
            $same = match (true) {
                $value instanceof Carbon => $actual->getTimestampMs() === $value->getTimestampMs(),
                is_string($value) => $actual === $value,
                default => $actual == $value,
            };
            if (! $same) {
                throw new RuntimeException("{$collection} {$id}: {$column} did not save correctly. Nothing was imported.");
            }
        }
    }

    private static function date(array $value): Carbon
    {
        $date = $value['$date'];

        return is_array($date)
            ? Carbon::createFromTimestampMs((int) $date['$numberLong'], 'UTC')
            : Carbon::parse($date)->utc();
    }
}
