<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * ForceJsonResponse
 *
 * Sets the Accept: application/json header on every /api/* request
 * so that Laravel always returns JSON — even for validation errors
 * (422), authentication failures (401), and 404s.
 *
 * Without this, some Laravel errors return HTML by default.
 */
class ForceJsonResponse
{
    public function handle(Request $request, Closure $next): Response
    {
        $request->headers->set('Accept', 'application/json');

        return $next($request);
    }
}
