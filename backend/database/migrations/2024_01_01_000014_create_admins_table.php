<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration: create_admins_table
 *
 * Separate admins table — keeps admin auth completely isolated
 * from the default users table. Uses api_token for stateless
 * token-based auth (no Laravel Sanctum dependency needed).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('admins', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');               // bcrypt hash
            $table->string('api_token', 80)
                  ->unique()
                  ->nullable()
                  ->default(null);                    // set on login, cleared on logout
            $table->timestamp('last_login_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('admins');
    }
};
