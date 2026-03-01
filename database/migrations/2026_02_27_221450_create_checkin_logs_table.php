<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('checkin_logs', function (Blueprint $table) {
            $table->uuid('id')->primary();

            // relations
            $table->foreignUuid('ticket_id')->constrained('tickets')->cascadeOnDelete();
            $table->foreignUuid('scanned_by')->constrained('users');

            // scan info
            $table->string('device_id')->nullable();
            $table->enum('result', [
                'valid',
                'already_used',
                'invalid'
            ]);

            $table->timestampTz('scanned_at');

            $table->timestamps();

            $table->index(['ticket_id', 'scanned_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('checkin_logs');
    }
};
