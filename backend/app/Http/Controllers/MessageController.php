<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMessageRequest;
use App\Models\Message;
use Illuminate\Http\JsonResponse;

/**
 * MessageController
 *
 * Public : POST /api/messages          → store (contact form)
 * Admin  : GET  /api/messages          → index  (list all)
 * Admin  : GET  /api/messages/{id}     → show
 * Admin  : PUT  /api/messages/{id}     → markAsRead
 * Admin  : DELETE /api/messages/{id}  → destroy
 */
class MessageController extends Controller
{
    // ── Public: submit contact message ────────────────────────────────────────

    public function store(StoreMessageRequest $request): JsonResponse
    {
        $message = Message::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Your message has been received. We will get back to you within 24 hours.',
            'data'    => $message,
        ], 201);
    }

    // ── Admin: list all messages ──────────────────────────────────────────────

    public function index(): JsonResponse
    {
        $messages = Message::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success'  => true,
            'total'    => $messages->count(),
            'unread'   => $messages->where('is_read', false)->count(),
            'data'     => $messages,
        ]);
    }

    // ── Admin: single message ─────────────────────────────────────────────────

    public function show(Message $message): JsonResponse
    {
        // Auto mark as read when admin views it
        if (! $message->is_read) {
            $message->update(['is_read' => true]);
        }

        return response()->json([
            'success' => true,
            'data'    => $message,
        ]);
    }

    // ── Admin: mark as read / unread ──────────────────────────────────────────

    public function update(Message $message): JsonResponse
    {
        $message->update(['is_read' => ! $message->is_read]);

        $label = $message->is_read ? 'read' : 'unread';

        return response()->json([
            'success' => true,
            'message' => "Message marked as {$label}.",
            'data'    => $message->fresh(),
        ]);
    }

    // ── Admin: delete message ─────────────────────────────────────────────────

    public function destroy(Message $message): JsonResponse
    {
        $message->delete();

        return response()->json([
            'success' => true,
            'message' => 'Message deleted successfully.',
        ]);
    }
}
