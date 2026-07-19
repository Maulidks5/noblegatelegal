import { Head, Link, router } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type AdminUser = {
    id: number;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: string;
};

export default function UsersIndex({ users }: { users: AdminUser[] }) {
    return (
        <AdminLayout title="Users" eyebrow="Security">
            <Head title="Users" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">User Management</h2>
                        <p className="mt-1 text-sm text-muted-copy">
                            Add users and manage dashboard access for admins and editors.
                        </p>
                    </div>
                    <Link
                        href="/admin/users/create"
                        className="inline-flex justify-center rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_-28px_rgba(10,35,66,0.85)] transition hover:bg-navy-light"
                    >
                        + Add User
                    </Link>
                </div>

                <div className="divide-y divide-black/5 md:hidden">
                    {!users.length && <div className="p-6 text-center"><p className="text-sm text-muted-copy">No users have been added yet.</p><Link href="/admin/users/create" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-navy px-6 text-sm font-semibold text-white">+ Add First User</Link></div>}
                    {users.map((user) => (
                        <article key={user.id} className="p-5">
                            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold text-navy">{user.name}</h3><p className="mt-1 break-all text-xs text-muted-copy">{user.email}</p></div><span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${user.is_active ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray text-muted-copy'}`}>{user.is_active ? 'Active' : 'Inactive'}</span></div>
                            <div className="mt-4 flex items-center justify-between text-xs"><span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 font-semibold capitalize text-navy">{user.role}</span><span className="text-muted-copy">{user.created_at}</span></div>
                            <div className="mt-5 grid grid-cols-2 gap-2"><Link href={`/admin/users/${user.id}/edit`} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-navy px-4 text-sm font-medium text-white">Edit</Link><button type="button" onClick={() => router.delete(`/admin/users/${user.id}`, { preserveScroll: true })} className="min-h-11 rounded-lg border border-red-200 px-4 text-sm font-medium text-red-700">Delete</button></div>
                        </article>
                    ))}
                </div>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">User</th>
                                <th className="px-6 py-4 font-medium">Role</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Created</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center">
                                        <p className="text-sm text-muted-copy">No users have been added yet.</p>
                                        <Link
                                            href="/admin/users/create"
                                            className="mt-4 inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
                                        >
                                            + Add First User
                                        </Link>
                                    </td>
                                </tr>
                            )}
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-6 py-5">
                                        <p className="font-semibold text-navy">{user.name}</p>
                                        <p className="mt-1 text-xs text-muted-copy">{user.email}</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-semibold capitalize text-navy">
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                                            user.is_active ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray text-muted-copy'
                                        }`}>
                                            {user.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-muted-copy">{user.created_at}</td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-wrap gap-2">
                                            <Link href={`/admin/users/${user.id}/edit`} className="rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light">
                                                Edit
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => router.delete(`/admin/users/${user.id}`, { preserveScroll: true })}
                                                className="rounded-lg border border-red-200 px-4 py-2 text-xs font-medium text-red-700 transition hover:bg-red-50"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}
