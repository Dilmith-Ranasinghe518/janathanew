<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\PartController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\TrackingController;
use App\Http\Controllers\Api\UploadController;
use App\Http\Controllers\Api\VehicleModelController;
use App\Http\Middleware\RequireAdmin;
use Illuminate\Support\Facades\Route;

Route::post('auth/portal-login', [AuthController::class, 'login']);
Route::post('auth/logout', [AuthController::class, 'logout']);
Route::get('auth/session', [AuthController::class, 'session']);

Route::get('parts', [PartController::class, 'index']);
Route::get('parts/{id}', [PartController::class, 'show']);
Route::get('models', [VehicleModelController::class, 'index']);
Route::get('reviews', ReviewController::class);
Route::post('inquiries', [InquiryController::class, 'store']);
Route::post('tracking', TrackingController::class);

Route::middleware(RequireAdmin::class)->group(function () {
    Route::post('parts', [PartController::class, 'store']);
    Route::put('parts/{id}', [PartController::class, 'update']);
    Route::delete('parts/{id}', [PartController::class, 'destroy']);
    Route::post('models', [VehicleModelController::class, 'store']);
    Route::put('models/{id}', [VehicleModelController::class, 'update']);
    Route::delete('models/{id}', [VehicleModelController::class, 'destroy']);
    Route::get('inquiries', [InquiryController::class, 'index']);
    Route::put('inquiries/{id}', [InquiryController::class, 'update']);
    Route::delete('inquiries/{id}', [InquiryController::class, 'destroy']);
    Route::post('upload', UploadController::class);
});

// Unknown API addresses get a JSON error, not the website's 404 page
Route::any('{path}', fn () => abort(404))->where('path', '.*');
