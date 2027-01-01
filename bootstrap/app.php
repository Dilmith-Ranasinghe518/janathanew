<?php

use App\Http\Middleware\SiteHeaders;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        // No session middleware: pages set no cookies, and the admin login uses its own signed cookie
        using: function () {
            Route::prefix('api')->group(base_path('routes/api.php'));
            Route::group([], base_path('routes/web.php'));
        },
        commands: __DIR__.'/../routes/console.php',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->append(SiteHeaders::class);
        // An empty field from the admin portal means "empty", not "missing"
        $middleware->remove(ConvertEmptyStringsToNull::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // The React code expects {success: false, error: "..."} from every failed API call
        $exceptions->render(function (Throwable $e, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }
            if ($e instanceof ValidationException) {
                return response()->json(['success' => false, 'error' => $e->validator->errors()->first()], 400);
            }
            $status = $e instanceof HttpExceptionInterface ? $e->getStatusCode() : 500;
            $message = $status === 404 ? 'Not found' : ($status < 500 ? $e->getMessage() : 'Something went wrong. Please try again.');

            return response()->json(['success' => false, 'error' => $message], $status);
        });
    })->create();
