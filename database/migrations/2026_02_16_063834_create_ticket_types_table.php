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
        Schema::create('ticket_types', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('event_id')->constrained('events')->cascadeOnDelete();
            $table->string('name'); // VIP, Regular, dll
            $table->text('description')->nullable();
            // pricing
            $table->decimal('price', 12, 2)->default(0);
            $table->char('currency', 3)->default('IDR');
            // inventory
            $table->unsignedInteger('quota'); // stok total
            $table->unsignedInteger('sold')->default(0);
            $table->unsignedInteger('max_per_order')->default(10);
            $table->timestampTz('sale_start_at')->nullable();
            $table->timestampTz('sale_end_at')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->index(['event_id', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ticket_types');
    }
};
