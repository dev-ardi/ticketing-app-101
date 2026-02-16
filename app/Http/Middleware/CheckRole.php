<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (!$user) {
            abort(401);
        }

        // contoh pemakaian: role:admin  atau role:admin,user
        if (!in_array($user->role, $roles, true)) {
            abort(403);
            // alternatif kalau kamu lebih suka redirect:
            // return redirect()->route('dashboard');
        }

        return $next($request);
    }
}
