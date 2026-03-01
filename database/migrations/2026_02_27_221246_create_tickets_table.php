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
        Schema::create('tickets', function (Blueprint $table) {
            $table->uuid('id')->primary();

            // relations
            $table->foreignUuid('order_item_id')->constrained('order_items')->cascadeOnDelete();
            $table->foreignUuid('event_id')->constrained('events');

            // ticket identity
            $table->string('ticket_code')->unique();
            $table->string('qr_hash')->unique();

            // attendee info (optional, bisa beda dari buyer)
            $table->string('attendee_name')->nullable();
            $table->string('attendee_email')->nullable();

            // usage
            $table->enum('status', [
                'unused',
                'used',
                'refunded',
                'void'
            ])->default('unused');

            $table->timestampTz('checkin_at')->nullable();

            $table->timestamps();

            // indexes
            $table->index(['event_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
