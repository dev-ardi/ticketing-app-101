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
        Schema::create('orders', function (Blueprint $table) {
            $table->uuid('id')->primary();

            // relations
            $table->foreignUuid('buyer_id')->constrained('buyers');
            $table->foreignUuid('event_id')->constrained('events');

            // identifier
            $table->string('order_number')->unique();

            // pricing snapshot
            $table->decimal('subtotal', 12, 2);
            $table->decimal('discount_amount', 12, 2)->default(0);
            $table->decimal('total_amount', 12, 2);

            // status lifecycle
            $table->enum('status', [
                'pending',
                'paid',
                'expired',
                'cancelled'
            ])->default('pending');

            $table->timestampTz('expired_at')->nullable();
            $table->timestampTz('paid_at')->nullable();

            $table->timestamps();
            $table->softDeletes();

            // indexes
            $table->index(['event_id', 'status']);
            $table->index('buyer_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
