<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration: create_bookings_table
 *
 * Stores customer booking requests.
 * Depends on: packages, destinations (FK constraints).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->string('contact_number', 25);
            $table->unsignedSmallInteger('number_of_persons')->default(1);
            $table->date('travel_date');
            $table->unsignedSmallInteger('stay_days')->default(1);

            // FK → packages
            $table->foreignId('package_id')
                  ->constrained('packages')
                  ->restrictOnDelete();

            // FK → destinations
            $table->foreignId('destination_id')
                  ->constrained('destinations')
                  ->restrictOnDelete();

            $table->text('additional_notes')->nullable();

            $table->enum('status', ['Pending', 'Approved', 'Rejected'])
                  ->default('Pending');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
