<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        // Relative asset links work whichever address or protocol the page was opened with
        Vite::createAssetPathsUsing(fn (string $path) => "/{$path}");
    }
}
