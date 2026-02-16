<?php

namespace App\Http\Controllers\Admin\Auth;

use App\Http\Controllers\Controller;
use App\Services\Admin\AdminAuthService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminAuthenticatedSessionController extends Controller
{
    public function __construct(private readonly AdminAuthService $authService) {}

    public function create()
    {
        return Inertia::render('Auth/Login');
    }

    public function store(Request $request)
    {
        $ok = $this->authService->login($request);

        if (!$ok) {
            return back()->withErrors([
                'email' => 'Email atau password salah, atau akun bukan admin.',
            ]);
        }

        return redirect()->intended(route('cms.dashboard'));
    }

    public function destroy(Request $request)
    {
        $this->authService->logout($request);
        return redirect()->route('admin.auth.login');
    }
}
