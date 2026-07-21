<?php

namespace App\Http\Middleware;

use App\Models\Admin;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * AdminTokenMiddleware
 *
 * Protects admin-only routes by verifying the Bearer token
 * against the api_token column in the admins table.
 *
 * Usage in routes:
 *   Route::middleware('auth.admin')->group(function () { ... });
 */
class AdminTokenMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (! $token) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please provide a Bearer token.',
            ], 401);
        }

        $admin = Admin::where('api_token', $token)->first();

        if (! $admin) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid or expired token. Please login again.',
            ], 401);
        }

        // Attach the resolved admin to the request for downstream use
        $request->merge(['_admin' => $admin]);

        return $next($request);
    }
}
