<?php

namespace App\Http\Middleware;

use App\Models\AdminUser;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminSession
{
    public function handle(Request $request, Closure $next): Response
    {
        $lastActivity = (int) $request->session()->get('admin_last_activity', 0);
        $timeoutSeconds = max(5, (int) config('admin.session_timeout_minutes', 30)) * 60;

        if ($lastActivity > 0 && now()->timestamp - $lastActivity >= $timeoutSeconds) {
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()->route('admin.login')->withErrors([
                'email' => 'Your admin session expired after a period of inactivity. Please sign in again.',
            ]);
        }

        $sessionAdmin = $request->session()->get('admin_user');
        $admin = isset($sessionAdmin['id'])
            ? AdminUser::query()->whereKey($sessionAdmin['id'])->where('is_active', true)->first()
            : null;

        $sessionVersion = (int) $request->session()->get('admin_session_version', 0);

        if (! $request->session()->get('admin_authenticated') || ! $admin || $sessionVersion !== $admin->session_version) {
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()->route('admin.login');
        }

        $request->session()->put('admin_user', [
            'id' => $admin->id,
            'name' => $admin->name,
            'email' => $admin->email,
            'role' => $admin->role,
        ]);
        $request->session()->put('admin_last_activity', now()->timestamp);

        return $next($request);
    }
}
