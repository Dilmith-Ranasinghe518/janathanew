<?php

namespace App\Http\Middleware;

use App\Support\AdminSession;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RequireAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        return AdminSession::check($request)
            ? $next($request)
            : response()->json(['success' => false, 'error' => 'Unauthorized'], 401);
    }
}
