<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * DestinationController
 *
 * Public : GET /api/destinations          → index
 * Public : GET /api/destinations/{id}     → show
 * Admin  : POST   /api/destinations       → store
 * Admin  : PUT    /api/destinations/{id}  → update
 * Admin  : DELETE /api/destinations/{id}  → destroy
 */
class DestinationController extends Controller
{
    // ── Public: list all destinations ─────────────────────────────────────────

    public function index(): JsonResponse
    {
        $destinations = Destination::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'total'   => $destinations->count(),
            'data'    => $destinations,
        ]);
    }

    // ── Public: single destination ────────────────────────────────────────────

    public function show(Destination $destination): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data'    => $destination,
        ]);
    }

    // ── Admin: create destination ─────────────────────────────────────────────

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'location'    => ['required', 'string', 'max:255'],
            'image'       => ['nullable', 'string', 'max:500'],
        ]);

        $destination = Destination::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Destination created successfully.',
            'data'    => $destination,
        ], 201);
    }

    // ── Admin: update destination ─────────────────────────────────────────────

    public function update(Request $request, Destination $destination): JsonResponse
    {
        $validated = $request->validate([
            'name'        => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'required', 'string'],
            'location'    => ['sometimes', 'required', 'string', 'max:255'],
            'image'       => ['nullable', 'string', 'max:500'],
        ]);

        $destination->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Destination updated successfully.',
            'data'    => $destination->fresh(),
        ]);
    }

    // ── Admin: delete destination ─────────────────────────────────────────────

    public function destroy(Destination $destination): JsonResponse
    {
        if ($destination->bookings()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot delete destination — it has associated bookings.',
            ], 422);
        }

        $destination->delete();

        return response()->json([
            'success' => true,
            'message' => 'Destination deleted successfully.',
        ]);
    }
}
