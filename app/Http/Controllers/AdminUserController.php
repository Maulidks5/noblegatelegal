<?php

namespace App\Http\Controllers;

use App\Models\AdminUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class AdminUserController extends Controller
{
    public function index(): Response
    {
        $users = AdminUser::query()
            ->orderBy('name')
            ->get()
            ->map(fn (AdminUser $user): array => $this->serialize($user));

        return Inertia::render('Admin/UsersIndex', [
            'users' => $users,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/UserForm', [
            'mode' => 'create',
            'user' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateUser($request);

        AdminUser::create($validated);

        return redirect()->route('admin.users.index')->with('success', 'Admin user has been created.');
    }

    public function edit(AdminUser $user): Response
    {
        return Inertia::render('Admin/UserForm', [
            'mode' => 'edit',
            'user' => $this->serialize($user),
        ]);
    }

    public function update(Request $request, AdminUser $user): RedirectResponse
    {
        $validated = $this->validateUser($request, $user);
        $passwordChanged = filled($validated['password'] ?? null);

        if (blank($validated['password'] ?? null)) {
            unset($validated['password']);
        }

        if ($this->isCurrentAdmin($request, $user) && isset($validated['is_active']) && ! $validated['is_active']) {
            return back()->withErrors([
                'is_active' => 'You cannot deactivate your own account.',
            ]);
        }

        if ($this->isCurrentAdmin($request, $user) && ($validated['role'] ?? null) !== 'admin') {
            return back()->withErrors([
                'role' => 'You cannot remove your own Super Admin access.',
            ]);
        }

        $user->update($validated);
        if ($passwordChanged) {
            $user->increment('session_version');
            $user->refresh();
        }

        if ($this->isCurrentAdmin($request, $user)) {
            $request->session()->put('admin_user', [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
            ]);
            $request->session()->put('admin_session_version', $user->session_version);
        }

        return back()->with('success', 'Admin user has been updated.');
    }

    public function destroy(Request $request, AdminUser $user): RedirectResponse
    {
        if ($this->isCurrentAdmin($request, $user)) {
            return back()->withErrors([
                'user' => 'You cannot delete your own account.',
            ]);
        }

        $user->delete();

        return redirect()->route('admin.users.index')->with('success', 'Admin user has been deleted.');
    }

    private function validateUser(Request $request, ?AdminUser $user = null): array
    {
        $userId = $user?->id ?? 'NULL';
        $strength = Password::min(12)->mixedCase()->numbers()->symbols()->uncompromised();
        $passwordRules = $user ? ['nullable', 'string', $strength] : ['required', 'string', $strength];

        return $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', 'unique:admin_users,email,'.$userId],
            'password' => $passwordRules,
            'role' => ['required', Rule::in(['admin', 'editor'])],
            'is_active' => ['required', 'boolean'],
        ]);
    }

    private function serialize(AdminUser $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'is_active' => $user->is_active,
            'created_at' => $user->created_at?->format('M d, Y'),
        ];
    }

    private function isCurrentAdmin(Request $request, AdminUser $user): bool
    {
        $admin = $request->session()->get('admin_user');

        return (int) ($admin['id'] ?? 0) === $user->id;
    }
}
