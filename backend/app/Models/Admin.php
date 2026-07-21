<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * Admin Model
 *
 * Separate admin users — completely isolated from the public
 * users table. Uses a plain api_token (80-char random string)
 * for stateless token auth — no Sanctum / Passport required.
 *
 * @property int         $id
 * @property string      $name
 * @property string      $email
 * @property string      $password          (bcrypt hashed, hidden)
 * @property string|null $api_token         (set on login, cleared on logout)
 * @property \Carbon\Carbon|null $last_login_at
 */
class Admin extends Model
{
    protected $fillable = [
        'name',
        'email',
        'password',
        'api_token',
        'last_login_at',
    ];

    protected $hidden = [
        'password',
        'api_token',   // never expose the raw token in list responses
    ];

    protected $casts = [
        'last_login_at' => 'datetime',
    ];

    // ── Helper ────────────────────────────────────────────────────────────────

    /**
     * Generate a fresh 80-character random token, persist it,
     * and return it so the controller can send it to the client.
     */
    public function generateToken(): string
    {
        $token = Str::random(80);

        $this->forceFill([
            'api_token'     => $token,
            'last_login_at' => now(),
        ])->save();

        return $token;
    }

    /**
     * Clear the token on logout.
     */
    public function revokeToken(): void
    {
        $this->forceFill(['api_token' => null])->save();
    }
}
