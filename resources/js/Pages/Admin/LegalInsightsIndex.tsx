import { Head, Link, router } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Item = {
    id: number;
    slug: string;
    title: string;
    status: string;
    category?: string;
    published_at?: string;
    is_featured: boolean;
};

export default function LegalInsightsIndex({ insights, pendingComments }: { insights: Item[]; pendingComments: number }) {
    function remove(insight: Item) {
        if (confirm(`Delete “${insight.title}”? This action cannot be undone.`)) {
            router.delete(`/admin/legal-insights/${insight.id}`);
        }
    }

    return (
        <AdminLayout title="Legal Insights" eyebrow="Knowledge Centre">
            <Head title="Legal Insights" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-5 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">Published Knowledge</h2>
                        <p className="mt-1 text-sm text-muted-copy">Create, review and schedule bilingual legal education content.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link href="/admin/legal-insight-comments" className="inline-flex border border-gold/30 bg-gold/5 px-4 py-2.5 text-sm font-medium text-navy transition hover:border-gold">
                            Pending Questions&nbsp; <strong>{pendingComments}</strong>
                        </Link>
                        <Link href="/admin/legal-insights/create" className="inline-flex bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-light">
                            Add Legal Insight
                        </Link>
                    </div>
                </div>

                <div className="divide-y divide-black/5 md:hidden">
                    {!insights.length && <div className="p-6 text-center"><p className="text-sm text-muted-copy">No legal insights have been created.</p><Link href="/admin/legal-insights/create" className="mt-5 inline-flex min-h-11 items-center bg-navy px-5 text-sm font-medium text-white">Create First Insight</Link></div>}
                    {insights.map((insight) => (
                        <article key={insight.id} className="p-5">
                            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold text-navy">{insight.title}</h3><p className="mt-1 truncate text-xs text-muted-copy">/{insight.slug}</p></div><StatusBadge status={insight.status} /></div>
                            <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-copy"><span>{insight.category || 'Uncategorised'}</span><span>•</span><span>{insight.published_at || 'Not scheduled'}</span>{insight.is_featured && <span className="bg-gold/12 px-2 py-1 font-semibold uppercase tracking-wider text-gold">Featured</span>}</div>
                            <div className="mt-5 grid grid-cols-2 gap-2"><Link href={`/admin/legal-insights/${insight.id}/edit`} className="inline-flex min-h-11 items-center justify-center bg-navy px-4 text-sm font-medium text-white">Edit</Link><button type="button" onClick={() => remove(insight)} className="min-h-11 border border-red-200 px-4 text-sm font-medium text-red-700">Delete</button></div>
                        </article>
                    ))}
                </div>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[820px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">Insight</th>
                                <th className="px-6 py-4 font-medium">Category</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Publish Date</th>
                                <th className="px-6 py-4 text-right font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {insights.map((insight) => (
                                <tr key={insight.id} className="transition hover:bg-soft-gray/60">
                                    <td className="px-6 py-5">
                                        <p className="font-semibold text-navy">{insight.title}</p>
                                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-copy">
                                            <span>/{insight.slug}</span>
                                            {insight.is_featured && <span className="bg-gold/12 px-2 py-1 font-semibold uppercase tracking-wider text-gold">Featured</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-muted-copy">{insight.category || 'Uncategorised'}</td>
                                    <td className="px-6 py-5"><StatusBadge status={insight.status} /></td>
                                    <td className="px-6 py-5 text-muted-copy">{insight.published_at || 'Not scheduled'}</td>
                                    <td className="px-6 py-5">
                                        <div className="flex justify-end gap-2">
                                            <Link href={`/admin/legal-insights/${insight.id}/edit`} className="bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light">Edit</Link>
                                            <button type="button" onClick={() => remove(insight)} className="border border-red-200 px-4 py-2 text-xs font-medium text-red-700 transition hover:bg-red-50">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!insights.length && <div className="px-6 py-14 text-center"><p className="text-sm text-muted-copy">No legal insights have been created.</p><Link href="/admin/legal-insights/create" className="mt-5 inline-flex bg-navy px-5 py-2.5 text-sm font-medium text-white">Create First Insight</Link></div>}
                </div>
            </section>
        </AdminLayout>
    );
}

function StatusBadge({ status }: { status: string }) {
    const style = status === 'published'
        ? 'border-green-200 bg-green-50 text-green-800'
        : status === 'review' || status === 'scheduled'
          ? 'border-gold/30 bg-gold/10 text-navy'
          : 'border-black/10 bg-soft-gray text-muted-copy';

    return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${style}`}>{status}</span>;
}
