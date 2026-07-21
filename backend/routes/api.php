<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DestinationController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\PackageController;

/*
|--------------------------------------------------------------------------
| GB Tourism — API Routes
|--------------------------------------------------------------------------
|
| Base prefix: /api  (set in bootstrap/app.php)
|
| ── PUBLIC ────────────────────────────────────────────────────────────────
|   GET  /api/packages                  → list all packages
|   GET  /api/packages/{id}             → single package
|   GET  /api/destinations              → list all destinations
|   GET  /api/destinations/{id}         → single destination
|   POST /api/bookings                  → submit booking
|   POST /api/messages                  → submit contact message
|
| ── ADMIN AUTH ────────────────────────────────────────────────────────────
|   POST /api/admin/login               → get Bearer token
|   POST /api/admin/logout              → revoke token  [auth.admin]
|   GET  /api/admin/me                  → current admin [auth.admin]
|
| ── ADMIN PROTECTED ──────────────────────────────────────────────────────
|   GET  /api/admin/bookings            → list all bookings
|   GET  /api/admin/bookings/{id}       → single booking
|   PUT  /api/admin/bookings/{id}       → update status
|   DELETE /api/admin/bookings/{id}     → delete
|
|   GET  /api/admin/destinations        → list
|   POST /api/admin/destinations        → create
|   PUT  /api/admin/destinations/{id}   → update
|   DELETE /api/admin/destinations/{id} → delete
|
|   GET  /api/admin/packages            → list
|   POST /api/admin/packages            → create
|   PUT  /api/admin/packages/{id}       → update
|   DELETE /api/admin/packages/{id}     → delete
|
|   GET  /api/admin/messages            → list all
|   GET  /api/admin/messages/{id}       → single (marks read)
|   PUT  /api/admin/messages/{id}       → toggle read/unread
|   DELETE /api/admin/messages/{id}     → delete
|
*/

// ═══════════════════════════════════════════════════════════════════════════
// PUBLIC ROUTES — No authentication required
// ═══════════════════════════════════════════════════════════════════════════

// Packages
Route::get('/packages',          [PackageController::class,     'index']);
Route::get('/packages/{package}', [PackageController::class,    'show']);

// Destinations
Route::get('/destinations',               [DestinationController::class, 'index']);
Route::get('/destinations/{destination}', [DestinationController::class, 'show']);

// Bookings (submit)
Route::post('/bookings', [BookingController::class, 'store']);

// Messages (contact form submit)
Route::post('/messages', [MessageController::class, 'store']);

// ═══════════════════════════════════════════════════════════════════════════
// ADMIN AUTH — Login / Logout (no token needed for login)
// ═══════════════════════════════════════════════════════════════════════════

Route::prefix('admin')->group(function () {

    // Login — public (issues token)
    Route::post('/login', [AdminController::class, 'login']);

    // ── Protected admin routes (require Bearer token) ──────────────────────
    Route::middleware('auth.admin')->group(function () {

        // Auth management
        Route::post('/logout', [AdminController::class, 'logout']);
        Route::get('/me',      [AdminController::class, 'me']);

        // Bookings management
        Route::get('/bookings',         [BookingController::class, 'index']);
        Route::get('/bookings/{booking}',  [BookingController::class, 'show']);
        Route::put('/bookings/{booking}',  [BookingController::class, 'update']);
        Route::delete('/bookings/{booking}', [BookingController::class, 'destroy']);

        // Destinations management
        Route::get('/destinations',               [DestinationController::class, 'index']);
        Route::post('/destinations',              [DestinationController::class, 'store']);
        Route::put('/destinations/{destination}', [DestinationController::class, 'update']);
        Route::delete('/destinations/{destination}', [DestinationController::class, 'destroy']);

        // Packages management
        Route::get('/packages',            [PackageController::class, 'index']);
        Route::post('/packages',           [PackageController::class, 'store']);
        Route::put('/packages/{package}',  [PackageController::class, 'update']);
        Route::delete('/packages/{package}', [PackageController::class, 'destroy']);

        // Messages management
        Route::get('/messages',            [MessageController::class, 'index']);
        Route::get('/messages/{message}',  [MessageController::class, 'show']);
        Route::put('/messages/{message}',  [MessageController::class, 'update']);
        Route::delete('/messages/{message}', [MessageController::class, 'destroy']);
    });
});
