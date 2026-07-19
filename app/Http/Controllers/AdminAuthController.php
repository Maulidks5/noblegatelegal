<?php

namespace App\Http\Controllers;

use App\Models\AdminUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminAuthController extends Controller
{
    public function create(): Response|RedirectResponse
    {
        if (session('admin_authenticated')) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Admin/Login');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $key = Str::lower($validated['email']).'|'.$request->ip();

        if (RateLimiter::tooManyAttempts($key, 5)) {
            return back()->withErrors([
                'email' => 'Too many login attempts. Try again in '.RateLimiter::availableIn($key).' seconds.',
            ])->onlyInput('email');
        }

        $admin = $this->attemptDatabaseLogin($validated['email'], $validated['password']);

        if (! $admin) {
            RateLimiter::hit($key, 60);

            return back()->withErrors([
                'email' => 'The provided admin credentials are invalid.',
            ])->onlyInput('email');
        }

        RateLimiter::clear($key);

        $request->session()->regenerate();
        $request->session()->put('admin_authenticated', true);
        $request->session()->put('admin_last_activity', now()->timestamp);
        $request->session()->put('admin_session_version', $admin->session_version);
        $request->session()->put('admin_user', [
            'id' => $admin->id,
            'name' => $admin->name,
            'email' => $admin->email,
            'role' => $admin->role,
        ]);

        return redirect()->route('admin.dashboard');
    }

    public function destroy(Request $request): RedirectResponse
    {
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login')->withHeaders([
            'Clear-Site-Data' => '"cache"',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, private',
        ]);
    }

    private function attemptDatabaseLogin(string $email, string $password): ?AdminUser
    {
        $admin = AdminUser::where('email', $email)
            ->where('is_active', true)
            ->first();

        if (! $admin || ! Hash::check($password, $admin->password)) {
            return null;
        }

        return $admin;
    }
}
