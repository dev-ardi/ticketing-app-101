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
        Schema::create('events', function (Blueprint $table) {
            $table->uuid('id')->primary();

            //yang membuat / mengelola data
            $table->foreignUuid('organizer_id')->nullable(); // future SaaS
            $table->foreignUuid('created_by'); // user admin

            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->date('event_date');
            $table->time('start_time');
            $table->time('end_time')->nullable();
            $table->string('timezone')->default('Asia/Jakarta');
            $table->enum('location_type', ['offline', 'online', 'hybrid'])->default('offline');
            $table->string('venue_name')->nullable();
            $table->text('address')->nullable();
            $table->string('city')->nullable();
            $table->text('map_url')->nullable();

            // status & publish
            $table->enum('status', ['draft', 'published', 'archived'])->default('draft');
            $table->timestampTz('published_at')->nullable();
            $table->string('cover_image_path')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['status', 'event_date']);
            $table->index('created_by');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
