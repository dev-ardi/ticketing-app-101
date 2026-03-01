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
        Schema::create('payments', function (Blueprint $table) {
            $table->uuid('id')->primary();

            // relations
            $table->foreignUuid('order_id')->constrained('orders')->cascadeOnDelete();

            // payment info
            $table->string('provider'); // midtrans, xendit, dll
            $table->string('method')->nullable(); // qris, va, cc
            $table->decimal('amount', 12, 2);

            $table->enum('status', [
                'pending',
                'success',
                'failed',
                'expired'
            ])->default('pending');

            $table->string('reference_id')->nullable(); // dari payment gateway
            $table->timestampTz('paid_at')->nullable();

            $table->timestamps();
            $table->softDeletes();

            // indexes
            $table->index(['order_id', 'status']);
            $table->index('provider');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
