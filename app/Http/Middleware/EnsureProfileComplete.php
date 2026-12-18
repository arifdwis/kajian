<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureProfileComplete
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user) {
            return $next($request);
        }

        // Allow profile page, profile update, and logout routes
        if ($request->routeIs('profile.edit', 'profile.update', 'logout', 'sso.logout')) {
            return $next($request);
        }

        if (!$user->isProfileComplete()) {
            $missing = $user->missingProfileFields();
            return redirect()->route('profile.edit')->with(
                'warning',
                'Harap lengkapi profil Anda terlebih dahulu sebelum mengakses menu lain: ' . implode(', ', $missing) . '.'
            );
        }

        return $next($request);
    }
}
