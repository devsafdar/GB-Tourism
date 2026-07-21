<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration: create_packages_table
 *
 * Stores tour packages offered by GB Tourism.
 * Must run BEFORE bookings (bookings references package_id).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('packages', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->decimal('price', 10, 2);           // e.g. 15000.00
            $table->string('duration');                // e.g. "5 Days / 4 Nights"
            $table->string('image')->nullable();       // URL or filename
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('packages');
    }
};
