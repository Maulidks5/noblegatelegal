import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Member = {
    id: number;
    photo_url: string | null;
    email: string | null;
    phone: string | null;
    sort_order: number;
    is_published: boolean;
    translations: {
        en: { name: string; title: string; focus: string };
        sw: { name: string; title: string; focus: string };
    };
};

export default function TeamMembersIndex({ members }: { members: Member[] }) {
    return (
        <AdminLayout title="Team Members" eyebrow="Website Content">
            <Head title="Manage Team Members" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">Team Profiles</h2>
                        <p className="mt-1 text-sm text-muted-copy">Manage staff profiles with English and Swahili content.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link href="/en/team" className="inline-flex justify-center rounded-lg border border-black/10 px-4 py-2 text-sm font-medium text-navy transition hover:border-gold hover:text-gold">
                            View Public Team
                        </Link>
                        <Link href="/admin/team-members/create" className="inline-flex justify-center rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-light">
                            Add Member
                        </Link>
                    </div>
                </div>

                <div className="divide-y divide-black/5 md:hidden">
                    {!members.length && <p className="p-6 text-center text-sm text-muted-copy">No team members yet.</p>}
                    {members.map((member) => (
                        <article key={member.id} className="p-5">
                            <div className="flex gap-3">
                                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-navy text-gold">
                                    {member.photo_url ? <img src={member.photo_url} alt={member.translations.en.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center font-display text-lg font-semibold">{member.translations.en.name.slice(0, 2)}</div>}
                                </div>
                                <div className="min-w-0 flex-1"><h3 className="font-semibold text-navy">{member.translations.en.name}</h3><p className="mt-1 text-xs text-gold">{member.translations.en.title}</p><p className="mt-1 line-clamp-2 text-xs text-muted-copy">{member.translations.en.focus}</p></div>
                            </div>
                            <div className="mt-4 flex items-center justify-between gap-3 text-xs">
                                <span className={`rounded-full border px-3 py-1 font-semibold ${member.is_published ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray text-muted-copy'}`}>{member.is_published ? 'Published' : 'Draft'}</span>
                                <span className="text-muted-copy">Order {member.sort_order}</span>
                            </div>
                            <div className="mt-3 space-y-1 break-all text-xs text-muted-copy"><p>{member.email || 'No email'}</p><p>{member.phone || 'No phone'}</p></div>
                            <Link href={`/admin/team-members/${member.id}/edit`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-navy px-4 text-sm font-medium text-white">Edit Member</Link>
                        </article>
                    ))}
                </div>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[860px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">Member</th>
                                <th className="px-6 py-4 font-medium">Swahili Title</th>
                                <th className="px-6 py-4 font-medium">Contact</th>
                                <th className="px-6 py-4 font-medium">Order</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {members.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-muted-copy">
                                        No team members yet.
                                    </td>
                                </tr>
                            )}
                            {members.map((member) => (
                                <tr key={member.id} className="align-top">
                                    <td className="px-6 py-5">
                                        <div className="flex gap-4">
                                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-navy text-gold">
                                                {member.photo_url ? (
                                                    <img src={member.photo_url} alt={member.translations.en.name} className="h-full w-full object-cover" />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center font-display text-lg font-semibold">
                                                        {member.translations.en.name.slice(0, 2)}
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-navy">{member.translations.en.name}</p>
                                                <p className="mt-1 text-xs text-gold">{member.translations.en.title}</p>
                                                <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-copy">{member.translations.en.focus}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-navy">{member.translations.sw.title}</td>
                                    <td className="px-6 py-5 text-muted-copy">
                                        <p>{member.email || 'No email'}</p>
                                        <p className="mt-1">{member.phone || 'No phone'}</p>
                                    </td>
                                    <td className="px-6 py-5 text-muted-copy">{member.sort_order}</td>
                                    <td className="px-6 py-5">
                                        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                                            member.is_published ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray text-muted-copy'
                                        }`}>
                                            {member.is_published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <Link href={`/admin/team-members/${member.id}/edit`} className="inline-flex rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light">
                                            Edit
                                        </Link>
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
