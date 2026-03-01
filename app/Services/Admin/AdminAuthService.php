<?php

namespace App\Services\Admin;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminAuthService
{
    public function login(Request $request): bool
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $remember = $request->boolean('remember');

        // 1. Lakukan attempt standar (hanya mencocokkan email & password)
        if (Auth::guard('admin')->attempt($credentials, $remember)) {

            /** @var \App\Models\User $user */
            $user = Auth::guard('admin')->user();

            if ($user->isAdmin()) {
                $request->session()->regenerate();
                return true;
            }
            Auth::guard('admin')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }

        return false;
    }

    public function logout(Request $request): void
    {
        Auth::guard('admin')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();
    }
}
