<?php

namespace App\Http\Controllers;

use App\Models\Package;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * PackageController
 *
 * Public : GET /api/packages          → index (all packages)
 * Public : GET /api/packages/{id}     → show  (single package)
 * Admin  : POST   /api/packages       → store
 * Admin  : PUT    /api/packages/{id}  → update
 * Admin  : DELETE /api/packages/{id}  → destroy
 */
class PackageController extends Controller
{
    // ── Public: list all packages ─────────────────────────────────────────────

    public function index(): JsonResponse
    {
        $packages = Package::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'total'   => $packages->count(),
            'data'    => $packages,
        ]);
    }

    // ── Public: single package ────────────────────────────────────────────────

    public function show(Package $package): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data'    => $package,
        ]);
    }

    // ── Admin: create package ─────────────────────────────────────────────────

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title'       => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'price'       => ['required', 'numeric', 'min:0'],
            'duration'    => ['required', 'string', 'max:100'],
            'image'       => ['nullable', 'string', 'max:500'],
        ]);

        $package = Package::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Package created successfully.',
            'data'    => $package,
        ], 201);
    }

    // ── Admin: update package ─────────────────────────────────────────────────

    public function update(Request $request, Package $package): JsonResponse
    {
        $validated = $request->validate([
            'title'       => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'required', 'string'],
            'price'       => ['sometimes', 'required', 'numeric', 'min:0'],
            'duration'    => ['sometimes', 'required', 'string', 'max:100'],
            'image'       => ['nullable', 'string', 'max:500'],
        ]);

        $package->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Package updated successfully.',
            'data'    => $package->fresh(),
        ]);
    }

    // ── Admin: delete package ─────────────────────────────────────────────────

    public function destroy(Package $package): JsonResponse
    {
        // Check if any bookings reference this package
        if ($package->bookings()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot delete package — it has associated bookings.',
            ], 422);
        }

        $package->delete();

        return response()->json([
            'success' => true,
            'message' => 'Package deleted successfully.',
        ]);
    }
}
