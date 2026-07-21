<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))

    ->withRouting(
        web:      __DIR__ . '/../routes/web.php',
        api:      __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health:   '/up',
    )

    ->withMiddleware(function (Middleware $middleware): void {

        // ── CORS: prepend to every API request ────────────────────────────
        $middleware->api(prepend: [
            \Illuminate\Http\Middleware\HandleCors::class,
        ]);

        // ── Register the admin token guard as a named middleware ──────────
        $middleware->alias([
            'auth.admin' => \App\Http\Middleware\AdminTokenMiddleware::class,
        ]);

        // ── Force JSON responses on all API routes ────────────────────────
        // This ensures Laravel returns JSON for validation errors, 404s, etc.
        $middleware->api(append: [
            \App\Http\Middleware\ForceJsonResponse::class,
        ]);
    })

    ->withExceptions(function (Exceptions $exceptions): void {

        // Render every API exception as JSON (not HTML)
        $exceptions->render(function (\Throwable $e, Request $request) {
            if ($request->is('api/*')) {
                $status = method_exists($e, 'getStatusCode')
                    ? $e->getStatusCode()
                    : 500;

                return response()->json([
                    'success' => false,
                    'message' => $e->getMessage() ?: 'Server Error.',
                ], $status);
            }
        });
    })

    ->create();
