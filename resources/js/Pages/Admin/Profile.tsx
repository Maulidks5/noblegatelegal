import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Admin = {
    name?: string;
    email?: string;
    role?: string;
};

export default function Profile({ admin }: { admin: Admin | null }) {
    const [activeAction, setActiveAction] = useState<'details' | 'password' | null>(null);
    const detailsForm = useForm({
        name: admin?.name ?? '',
        email: admin?.email ?? '',
        current_password: '',
    });
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    function submitDetails(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        detailsForm.put('/admin/profile', {
            preserveScroll: true,
            onSuccess: () => detailsForm.setData('current_password', ''),
        });
    }

    function submitPassword(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        passwordForm.put('/admin/profile/password', {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    }

    return (
        <AdminLayout title="My Profile" eyebrow="Account">
            <Head title="My Profile" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="border-b border-black/5 px-6 py-5">
                    <h2 className="font-display text-2xl font-semibold text-navy">Profile Information</h2>
                    <p className="mt-1 text-sm text-muted-copy">Manage your own admin account details.</p>
                </div>

                <div className="p-5 md:hidden">
                    <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold text-navy">{admin?.name || 'Admin'}</h3><p className="mt-1 break-all text-xs text-muted-copy">{admin?.email || 'Fallback login'}</p></div><span className="shrink-0 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">Active</span></div>
                    <div className="mt-4 flex items-center justify-between text-xs"><span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 font-semibold capitalize text-navy">{admin?.role || 'admin'}</span><span className="text-muted-copy">Password protected</span></div>
                    <div className="mt-5 grid grid-cols-2 gap-2"><button type="button" onClick={() => setActiveAction('details')} className="min-h-11 rounded-lg bg-navy px-4 text-sm font-medium text-white">Edit Details</button><button type="button" onClick={() => setActiveAction('password')} className="min-h-11 rounded-lg border border-black/10 px-4 text-sm font-medium text-navy">Password</button></div>
                </div>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[920px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">User</th>
                                <th className="px-6 py-4 font-medium">Role</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Security</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            <tr className="align-top transition hover:bg-soft-gray/70">
                                <td className="px-6 py-5">
                                    <p className="font-semibold text-navy">{admin?.name || 'Admin'}</p>
                                    <p className="mt-1 text-xs text-muted-copy">{admin?.email || 'Fallback login'}</p>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-semibold capitalize text-navy">
                                        {admin?.role || 'admin'}
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
                                        Active
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-muted-copy">Password protected</td>
                                <td className="px-6 py-5">
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setActiveAction('details')}
                                            className="rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveAction('password')}
                                            className="rounded-lg border border-black/10 px-4 py-2 text-xs font-medium text-navy transition hover:border-gold hover:text-gold"
                                        >
                                            Password
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {activeAction === 'details' && (
                <section className="mt-8 max-w-3xl rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-navy">Edit Details</h2>
                            <p className="mt-2 text-sm leading-relaxed text-muted-copy">Update the name and email shown in the admin portal.</p>
                        </div>
                        <button type="button" onClick={() => setActiveAction(null)} className="rounded-lg border border-black/10 px-3 py-2 text-xs font-medium text-navy transition hover:border-gold hover:text-gold">
                            Close
                        </button>
                    </div>
                    <form onSubmit={submitDetails} className="mt-6 grid gap-5 sm:grid-cols-2">
                        <label className="block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Name</span>
                            <input
                                value={detailsForm.data.name}
                                onChange={(event) => detailsForm.setData('name', event.target.value)}
                                className="field"
                            />
                            {detailsForm.errors.name && <span className="mt-2 block text-xs text-red-600">{detailsForm.errors.name}</span>}
                        </label>
                        <label className="block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Email</span>
                            <input
                                type="email"
                                value={detailsForm.data.email}
                                onChange={(event) => detailsForm.setData('email', event.target.value)}
                                className="field"
                            />
                            {detailsForm.errors.email && <span className="mt-2 block text-xs text-red-600">{detailsForm.errors.email}</span>}
                        </label>
                        <label className="block sm:col-span-2">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Current Password</span>
                            <input required type="password" autoComplete="current-password" value={detailsForm.data.current_password} onChange={(event) => detailsForm.setData('current_password', event.target.value)} className="field" />
                            {detailsForm.errors.current_password && <span className="mt-2 block text-xs text-red-600">{detailsForm.errors.current_password}</span>}
                        </label>
                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                disabled={detailsForm.processing}
                                className="rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                            >
                                {detailsForm.processing ? 'Saving...' : 'Save Details'}
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {activeAction === 'password' && (
            <section className="mt-8 max-w-3xl rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">Change Password</h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted-copy">Use a strong password and keep it private.</p>
                    </div>
                    <button type="button" onClick={() => setActiveAction(null)} className="rounded-lg border border-black/10 px-3 py-2 text-xs font-medium text-navy transition hover:border-gold hover:text-gold">
                        Close
                    </button>
                </div>
                <form onSubmit={submitPassword} className="mt-6 space-y-5">
                        <label className="block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Current Password</span>
                            <input
                                type="password"
                                value={passwordForm.data.current_password}
                                onChange={(event) => passwordForm.setData('current_password', event.target.value)}
                                className="field"
                            />
                            {passwordForm.errors.current_password && <span className="mt-2 block text-xs text-red-600">{passwordForm.errors.current_password}</span>}
                        </label>
                        <label className="block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">New Password</span>
                            <input
                                type="password"
                                value={passwordForm.data.password}
                                onChange={(event) => passwordForm.setData('password', event.target.value)}
                                className="field"
                            />
                            {passwordForm.errors.password && <span className="mt-2 block text-xs text-red-600">{passwordForm.errors.password}</span>}
                        </label>
                        <label className="block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Confirm New Password</span>
                            <input
                                type="password"
                                value={passwordForm.data.password_confirmation}
                                onChange={(event) => passwordForm.setData('password_confirmation', event.target.value)}
                                className="field"
                            />
                        </label>
                        <button
                            type="submit"
                            disabled={passwordForm.processing}
                            className="rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                        >
                            {passwordForm.processing ? 'Saving...' : 'Update Password'}
                        </button>
                </form>
            </section>
            )}
        </AdminLayout>
    );
}
