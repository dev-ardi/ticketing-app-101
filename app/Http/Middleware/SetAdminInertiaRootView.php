<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth;
use Tighten\Ziggy\Ziggy;

use Inertia\Inertia;

class SetAdminInertiaRootView
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next)
    {

        Inertia::share('ziggy', function () use ($request) {
            return [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ];
        });

        Inertia::setRootView('admin');
        Inertia::share([
            'auth' => function () {
                $user = Auth::guard('admin')->check()
                    ? Auth::guard('admin')->user()
                    : null;

                return [
                    'guard' => 'admin',
                    'user' => $user ? [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role,
                    ] : null,
                ];
            },

            'flash' => function () {
                return [
                    'success' => session('success'),
                    'error' => session('error'),
                ];
            },
        ]);

        return $next($request);
    }
}
