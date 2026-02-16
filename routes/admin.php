<?php

use App\Http\Controllers\Admin\Auth\AdminAuthenticatedSessionController;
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
    });
});
