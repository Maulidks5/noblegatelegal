import { Head, Link, router, usePage } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type ArchivedRequest = {
    id:number;
    type:'online'|'contact';
    reference:string;
    name:string;
    email:string;
    subject:string;
    closed_at:string;
    view_url:string;
};

export default function RequestArchive({ requests }: { requests:ArchivedRequest[] }) {
    const { adminUser } = usePage().props as unknown as { adminUser?:{ role?:string } };
    const canDelete = adminUser?.role === 'admin';

    function restore(item:ArchivedRequest) {
        if (confirm(`Restore ${item.reference} to active requests?`)) {
            router.patch(`/admin/request-archive/${item.type}/${item.id}/restore`, {}, { preserveScroll:true });
        }
    }

    function destroy(item:ArchivedRequest) {
        if (confirm(`Permanently delete ${item.reference}? This cannot be undone and stored attachments will also be deleted.`)) {
            router.delete(`/admin/request-archive/${item.type}/${item.id}`, { preserveScroll:true });
        }
    }

    return <AdminLayout title="Archived Requests" eyebrow="Client Desk">
        <Head title="Archived Requests" />
        <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,.55)]">
            <div className="border-b border-black/5 px-6 py-6">
                <h2 className="font-display text-2xl font-semibold text-navy">Closed Client Requests</h2>
                <p className="mt-2 text-sm text-muted-copy">Closed online requests and contact enquiries are retained here for office records.</p>
            </div>

            {requests.length === 0 ? <div className="px-6 py-16 text-center text-sm text-muted-copy">No archived requests.</div> :
                <div className="divide-y divide-black/5">{requests.map((item) => <article key={`${item.type}-${item.id}`} className="grid gap-5 px-6 py-6 lg:grid-cols-[1fr_220px] lg:items-center">
                    <div>
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-semibold uppercase tracking-wider text-gold">{item.reference}</span>
                            <span className="rounded-full bg-soft-gray px-3 py-1 text-[.65rem] font-semibold uppercase tracking-wider text-navy">{item.type === 'online' ? 'Online Request' : 'Contact'}</span>
                        </div>
                        <h3 className="mt-3 font-semibold text-navy">{item.name}</h3>
                        <p className="mt-1 text-sm text-muted-copy">{item.email} · {item.subject}</p>
                        <p className="mt-2 text-xs text-muted-copy">Closed {item.closed_at}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 lg:justify-end">
                        <Link href={item.view_url} className="border border-black/10 px-4 py-2 text-xs font-semibold text-navy hover:border-gold">View</Link>
                        <button onClick={() => restore(item)} className="bg-navy px-4 py-2 text-xs font-semibold text-white">Restore</button>
                        {canDelete && <button onClick={() => destroy(item)} className="border border-red-200 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Delete</button>}
                    </div>
                </article>)}</div>}
        </section>
    </AdminLayout>;
}
