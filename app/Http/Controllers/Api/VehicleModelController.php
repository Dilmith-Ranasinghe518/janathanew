<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VehicleModel;
use App\Support\Catalog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class VehicleModelController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $brand = $request->string('brand')->toString();

        return response()->json([
            'success' => true,
            'data' => Catalog::models($this->includeHidden($request), $brand === 'all' ? '' : $brand),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        if (! $request->filled('slug') && is_string($request->input('name'))) {
            $request->merge(['slug' => Str::slug($request->input('name'))]);
        }
        $model = VehicleModel::create($this->columns($request, $this->rules('required'), VehicleModel::FIELDS));

        return response()->json(['success' => true, 'data' => $model->toApi()], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $model = VehicleModel::find($id);
        if (! $model) {
            return $this->fail('Vehicle model not found', 404);
        }
        $model->update($this->columns($request, $this->rules('sometimes', $id), VehicleModel::FIELDS));

        return response()->json(['success' => true, 'data' => $model->toApi()]);
    }

    public function destroy(string $id): JsonResponse
    {
        if (! VehicleModel::whereKey($id)->delete()) {
            return $this->fail('Vehicle model not found', 404);
        }

        return response()->json(['success' => true, 'message' => 'Vehicle model deleted successfully']);
    }

    private function rules(string $presence, ?string $id = null): array
    {
        return [
            'brand' => [$presence, Rule::in(VehicleModel::BRANDS)],
            'name' => [$presence, 'filled', 'string', 'max:120', Rule::unique('vehicle_models', 'name')->ignore($id)],
            'slug' => [$presence, 'filled', 'string', 'max:140', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/', Rule::unique('vehicle_models', 'slug')->ignore($id)],
            'generationYears' => [$presence, 'filled', 'string', 'max:80'],
            'popularPartsCount' => ['sometimes', 'integer', 'min:0', 'max:1000000'],
            'description' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'image' => ['sometimes', 'nullable', 'string', 'max:15000000', 'regex:#^($|/(?!/)|https?://|data:image/(jpeg|png|webp|gif);base64,)#'],
            'accentColor' => ['sometimes', 'nullable', 'string', 'max:120'],
            'isVisible' => ['sometimes', 'boolean'],
        ];
    }
}
