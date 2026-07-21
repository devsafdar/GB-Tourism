<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration: create_messages_table
 *
 * Stores contact-form submissions from the public website.
 * No foreign keys — standalone table.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('phone', 25)->nullable();
            $table->string('subject');
            $table->text('message');
            $table->boolean('is_read')->default(false);  // admin read-status
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
