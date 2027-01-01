<?php

use App\Http\Controllers\BillController;
use App\Http\Controllers\FeedController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'home']);
Route::get('parts', [PageController::class, 'parts']);
Route::get('parts/{id}', [PageController::class, 'part']);
Route::get('shop-by-model', [PageController::class, 'models']);
Route::get('models/{slug}', [PageController::class, 'model']);
Route::get('jms-inter-portal', [PageController::class, 'portal']);
foreach (['about', 'contact', 'tracking', 'legal/privacy-policy', 'legal/terms-of-service', 'legal/warranty-policy'] as $path) {
    Route::get($path, [PageController::class, 'fixed']);
}

Route::get('media/{kind}/{id}/{index}', MediaController::class)->whereIn('kind', ['parts', 'models'])->where('index', '[0-9]{1,2}');

// Invoice links sent to customers from the CRM
Route::get('b/{code}', BillController::class)->where('code', '[A-Za-z0-9]{10}');

Route::get('sitemap.xml', [FeedController::class, 'sitemap']);
Route::get('robots.txt', [FeedController::class, 'robots']);
Route::get('llms.txt', [FeedController::class, 'llms']);
Route::get('manifest.webmanifest', [FeedController::class, 'manifest']);
Route::redirect('opengraph-image', '/opengraph-image.png', 301);

Route::fallback(fn (PageController $pages) => $pages->notFound());
