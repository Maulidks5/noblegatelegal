import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type AdminUser = {
    id: number;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
};

type FormData = {
    name: string;
    email: string;
    password: string;
    role: string;
    is_active: boolean;
};

export default function UserForm({ mode, user }: { mode: 'create' | 'edit'; user: AdminUser | null }) {
    const form = useForm<FormData>({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        role: user?.role ?? 'editor',
        is_active: user?.is_active ?? true,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (mode === 'create') {
            form.post('/admin/users');
            return;
        }

        form.put(`/admin/users/${user?.id}`, {
            preserveScroll: true,
            onSuccess: () => form.setData('password', ''),
        });
    }

    return (
        <AdminLayout title={mode === 'create' ? 'Add User' : 'Edit User'} eyebrow="Security">
            <Head title={mode === 'create' ? 'Add User' : 'Edit User'} />

            <div className="mb-6">
                <Link href="/admin/users" className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                    Back to Users
                </Link>
            </div>

            <form onSubmit={submit} className="max-w-3xl rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" error={form.errors.name}>
                        <input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} className="field" />
                    </Field>
                    <Field label="Email" error={form.errors.email}>
                        <input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} className="field" />
                    </Field>
                    <Field label={mode === 'create' ? 'Password' : 'New Password'} error={form.errors.password}>
                        <input
                            type="password"
                            value={form.data.password}
                            onChange={(event) => form.setData('password', event.target.value)}
                            className="field"
                            placeholder={mode === 'edit' ? 'Leave blank to keep current password' : ''}
                        />
                    </Field>
                    <Field label="Role" error={form.errors.role}>
                        <select value={form.data.role} onChange={(event) => form.setData('role', event.target.value)} className="field">
                            <option value="admin">Admin</option>
                            <option value="editor">Editor</option>
                        </select>
                    </Field>
                </div>

                <label className="mt-6 flex items-center justify-between rounded-xl border border-black/5 bg-soft-gray p-4">
                    <span>
                        <span className="block text-sm font-semibold text-navy">Active</span>
                        <span className="mt-1 block text-xs text-muted-copy">Inactive users cannot sign in to the dashboard.</span>
                    </span>
                    <input
                        type="checkbox"
                        checked={form.data.is_active}
                        onChange={(event) => form.setData('is_active', event.target.checked)}
                        className="h-5 w-5 accent-navy"
                    />
                </label>
                {form.errors.is_active && <span className="mt-2 block text-xs text-red-600">{form.errors.is_active}</span>}

                <div className="mt-8 rounded-xl border border-gold/20 bg-gold/10 p-4 text-sm leading-relaxed text-navy">
                    <strong>Roles:</strong> Admin can manage users and security. Editor can manage content modules but cannot access Admin Users.
                </div>

                <button type="submit" disabled={form.processing} className="mt-8 rounded-lg bg-navy px-7 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60">
                    {form.processing ? 'Saving...' : mode === 'create' ? 'Create User' : 'Save Changes'}
                </button>
            </form>
        </AdminLayout>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <label className="block">
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {children}
            {error && <span className="mt-2 block text-xs text-red-600">{error}</span>}
        </label>
    );
}
