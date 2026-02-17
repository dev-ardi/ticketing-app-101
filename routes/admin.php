<?php

use App\Http\Controllers\Admin\Auth\AdminAuthenticatedSessionController;
use App\Http\Controllers\Admin\Cms\EventController;
use App\Http\Controllers\Admin\Cms\TicketTypeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/**
 * Semua route admin pakai root view "admin"
 * supaya Inertia load resources/admin/app.tsx
 */
Route::middleware(['web', 'admin.inertia'])->group(function () {

    // ===== ADMIN AUTH =====
    Route::prefix('auth/admin')->name('admin.auth.')->group(function () {
        Route::get('/login', [AdminAuthenticatedSessionController::class, 'create'])
            ->middleware('guest:admin')
            ->name('login');

        Route::post('/login', [AdminAuthenticatedSessionController::class, 'store'])
            ->middleware('guest:admin')
            ->name('login.store');

        Route::post('/logout', [AdminAuthenticatedSessionController::class, 'destroy'])
            ->middleware('auth:admin')
            ->name('logout');
    });


    // ===== CMS (ADMIN ONLY) =====
    Route::prefix('cms')->name('cms.')->middleware('auth:admin')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Cms/Dashboard');
        })->name('dashboard');
        Route::get('/events', [EventController::class, 'index'])->name('events.index');
        Route::get('/events/create', [EventController::class, 'create'])->name('events.create');
        Route::post('/events', [EventController::class, 'store'])->name('events.store');
        Route::get('/events/{event}/edit', [EventController::class, 'edit'])->name('events.edit');
        Route::put('/events/{event}', [EventController::class, 'update'])->name('events.update');
        Route::delete('/events/{event}', [EventController::class, 'destroy'])->name('events.destroy');

        Route::prefix('events/{event}')->group(function () {
            Route::get('/ticket-types', [TicketTypeController::class, 'index'])->name('events.ticket-types.index');
            Route::get('/ticket-types/create', [TicketTypeController::class, 'create'])->name('events.ticket-types.create');
            Route::post('/ticket-types', [TicketTypeController::class, 'store'])->name('events.ticket-types.store');
            Route::get('/ticket-types/{ticketType}/edit', [TicketTypeController::class, 'edit'])->name('events.ticket-types.edit');
            Route::put('/ticket-types/{ticketType}', [TicketTypeController::class, 'update'])->name('events.ticket-types.update');
            Route::delete('/ticket-types/{ticketType}', [TicketTypeController::class, 'destroy'])->name('events.ticket-types.destroy');
        });
    });
});
