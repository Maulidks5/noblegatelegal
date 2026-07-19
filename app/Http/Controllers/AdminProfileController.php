<?php

namespace App\Http\Controllers;

use App\Models\AdminUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class AdminProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('Admin/Profile', [
            'admin' => $request->session()->get('admin_user'),
        ]);
    }

    public function updateDetails(Request $request): RedirectResponse
    {
        $sessionAdmin = $request->session()->get('admin_user');

        if (! $sessionAdmin || ! $sessionAdmin['id']) {
            return back()->withErrors([
                'email' => 'Profile changes require a database admin account.',
            ]);
        }

        $admin = AdminUser::findOrFail($sessionAdmin['id']);
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', Rule::unique('admin_users', 'email')->ignore($admin->id)],
            'current_password' => ['required', 'string'],
        ]);

        if (! Hash::check($validated['current_password'], $admin->password)) {
            return back()->withErrors(['current_password' => 'The current password is incorrect.']);
        }

        unset($validated['current_password']);

        $admin->update($validated);

        $request->session()->put('admin_user', [
            'id' => $admin->id,
            'name' => $admin->name,
            'email' => $admin->email,
            'role' => $admin->role,
        ]);

        return back()->with('success', 'Profile details have been updated.');
    }

    public function updatePassword(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', Password::min(12)->mixedCase()->numbers()->symbols()->uncompromised(), 'confirmed'],
        ]);

        $sessionAdmin = $request->session()->get('admin_user');

        if (! $sessionAdmin || ! $sessionAdmin['id']) {
            return back()->withErrors([
                'current_password' => 'Password changes require a database admin account.',
            ]);
        }

        $admin = AdminUser::findOrFail($sessionAdmin['id']);

        if (! Hash::check($validated['current_password'], $admin->password)) {
            return back()->withErrors([
                'current_password' => 'The current password is incorrect.',
            ]);
        }

        $admin->update([
            'password' => $validated['password'],
        ]);
        $admin->increment('session_version');
        $admin->refresh();

        $request->session()->regenerate();
        $request->session()->put('admin_session_version', $admin->session_version);

        return back()->with('success', 'Password has been updated.');
    }
}
