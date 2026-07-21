<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration: create_destinations_table
 *
 * Stores tourist destinations in Gilgit-Baltistan.
 * Must run BEFORE packages and bookings (no FKs here, but bookings
 * references destination_id).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destinations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->string('location');                // e.g. "Hunza, GB"
            $table->string('image')->nullable();       // URL or filename
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('destinations');
    }
};
