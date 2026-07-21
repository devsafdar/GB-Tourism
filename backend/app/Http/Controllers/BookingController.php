<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Models\Booking;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * BookingController
 *
 * Public  : POST /api/bookings          → store (customer submits form)
 * Admin   : GET  /api/bookings          → index  (list all)
 * Admin   : GET  /api/bookings/{id}     → show   (single booking)
 * Admin   : PUT  /api/bookings/{id}     → update (change status)
 * Admin   : DELETE /api/bookings/{id}  → destroy
 */
class BookingController extends Controller
{
    // ── Public: submit booking ────────────────────────────────────────────────

    public function store(StoreBookingRequest $request): JsonResponse
    {
        $booking = Booking::create(
            array_merge($request->validated(), ['status' => 'Pending'])
        );

        $booking->load(['package:id,title,price', 'destination:id,name,location']);

        return response()->json([
            'success' => true,
            'message' => 'Your booking request has been submitted successfully. Our team will contact you within 24 hours.',
            'data'    => $booking,
        ], 201);
    }

    // ── Admin: list all bookings ──────────────────────────────────────────────

    public function index(Request $request): JsonResponse
    {
        $query = Booking::with(['package:id,title,price', 'destination:id,name,location'])
            ->latest();

        // Optional filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $bookings = $query->get();

        return response()->json([
            'success' => true,
            'total'   => $bookings->count(),
            'data'    => $bookings,
        ]);
    }

    // ── Admin: single booking ─────────────────────────────────────────────────

    public function show(Booking $booking): JsonResponse
    {
        $booking->load(['package', 'destination']);

        return response()->json([
            'success' => true,
            'data'    => $booking,
        ]);
    }

    // ── Admin: update status ──────────────────────────────────────────────────

    public function update(Request $request, Booking $booking): JsonResponse
    {
        $request->validate([
            'status' => ['required', 'in:Pending,Approved,Rejected'],
        ]);

        $booking->update(['status' => $request->status]);

        return response()->json([
            'success' => true,
            'message' => "Booking status updated to {$request->status}.",
            'data'    => $booking->fresh(['package:id,title', 'destination:id,name']),
        ]);
    }

    // ── Admin: delete booking ─────────────────────────────────────────────────

    public function destroy(Booking $booking): JsonResponse
    {
        $booking->delete();

        return response()->json([
            'success' => true,
            'message' => 'Booking deleted successfully.',
        ]);
    }
}
