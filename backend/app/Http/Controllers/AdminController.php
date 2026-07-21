<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

/**
 * AdminController
 *
 * Handles admin authentication (login / logout / me).
 * Uses a simple api_token stored in the admins table —
 * no Sanctum or Passport required.
 *
 * Routes (all prefixed /api/admin):
 *   POST  /api/admin/login   → issue token
 *   POST  /api/admin/logout  → revoke token  [auth:admin]
 *   GET   /api/admin/me      → current admin [auth:admin]
 */
class AdminController extends Controller
{
    // ── Login ─────────────────────────────────────────────────────────────────

    /**
     * Validate credentials and return a Bearer token.
     *
     * POST /api/admin/login
     * Body: { email, password }
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email'    => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $admin = Admin::where('email', $request->email)->first();

        // Check existence and password
        if (! $admin || ! Hash::check($request->password, $admin->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email or password.',
            ], 401);
        }

        // Generate token and persist to DB
        $token = $admin->generateToken();

        return response()->json([
            'success' => true,
            'message' => 'Login successful.',
            'token'   => $token,
            'admin'   => [
                'id'    => $admin->id,
                'name'  => $admin->name,
                'email' => $admin->email,
            ],
        ], 200);
    }

    // ── Logout ────────────────────────────────────────────────────────────────

    /**
     * Revoke the current token.
     *
     * POST /api/admin/logout
     * Header: Authorization: Bearer <token>
     */
    public function logout(Request $request): JsonResponse
    {
        $admin = $this->resolveAdmin($request);

        if (! $admin) {
            return response()->json(['success' => false, 'message' => 'Unauthenticated.'], 401);
        }

        $admin->revokeToken();

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully.',
        ]);
    }

    // ── Me ────────────────────────────────────────────────────────────────────

    /**
     * Return the currently authenticated admin's profile.
     *
     * GET /api/admin/me
     * Header: Authorization: Bearer <token>
     */
    public function me(Request $request): JsonResponse
    {
        $admin = $this->resolveAdmin($request);

        if (! $admin) {
            return response()->json(['success' => false, 'message' => 'Unauthenticated.'], 401);
        }

        return response()->json([
            'success' => true,
            'data'    => [
                'id'            => $admin->id,
                'name'          => $admin->name,
                'email'         => $admin->email,
                'last_login_at' => $admin->last_login_at,
            ],
        ]);
    }

    // ── Helper ────────────────────────────────────────────────────────────────

    /**
     * Resolve admin from the Bearer token in the Authorization header.
     * Returns null if no valid token found.
     */
    private function resolveAdmin(Request $request): ?Admin
    {
        $bearer = $request->bearerToken();

        if (! $bearer) {
            return null;
        }

        return Admin::where('api_token', $bearer)->first();
    }
}
