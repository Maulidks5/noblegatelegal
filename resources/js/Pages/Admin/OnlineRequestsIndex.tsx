import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type RequestItem = {
    id: number;
    reference: string;
    name: string;
    email: string;
    phone: string;
    service_category: string;
    consultation_type: string;
    status: string;
    created_at: string;
};

type PaginatedRequests = {
    data: RequestItem[];
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
};

export default function OnlineRequestsIndex({ requests }: { requests: PaginatedRequests }) {
    return (
        <AdminLayout title="Online Requests" eyebrow="Client Intake">
            <Head title="Online Requests" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">Online Service Requests</h2>
                        <p className="mt-1 text-sm text-muted-copy">Open a request, review the message and reply to the client.</p>
                    </div>
                    <Link
                        href="/online-services"
                        className="inline-flex justify-center rounded-lg border border-black/10 px-4 py-2 text-sm font-medium text-navy transition hover:border-gold hover:text-gold"
                    >
                        View Public Form
                    </Link>
                </div>

                <div className="divide-y divide-black/5 md:hidden">
                    {requests.data.length === 0 && <p className="px-5 py-10 text-center text-sm text-muted-copy">No online service requests yet.</p>}
                    {requests.data.map((request) => <article key={request.id} className="p-5">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0"><p className="text-[.65rem] font-semibold uppercase tracking-wider text-gold">{request.reference}</p><h3 className="mt-1 truncate font-semibold text-navy">{request.name}</h3></div>
                            <StatusBadge status={request.status} />
                        </div>
                        <p className="mt-3 text-sm font-medium capitalize text-navy">{request.service_category.replaceAll('-', ' ')}</p>
                        <p className="mt-2 break-all text-xs text-muted-copy">{request.email} · {request.phone}</p>
                        <div className="mt-4 flex items-center justify-between gap-3"><span className="text-xs text-muted-copy">{request.created_at}</span><Link href={`/admin/online-requests/${request.id}`} className="inline-flex min-h-11 items-center bg-navy px-5 py-2 text-xs font-semibold text-white">Open</Link></div>
                    </article>)}
                </div>

                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">Client</th>
                                <th className="px-6 py-4 font-medium">Service</th>
                                <th className="px-6 py-4 font-medium">Status / Date</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {requests.data.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-10 text-center text-muted-copy">
                                        No online service requests yet.
                                    </td>
                                </tr>
                            )}
                            {requests.data.map((request) => (
                                <tr key={request.id} className="align-top">
                                    <td className="px-6 py-5">
                                        <p className="text-[.65rem] font-semibold uppercase tracking-wider text-gold">{request.reference}</p>
                                        <p className="mt-1 font-semibold text-navy">{request.name}</p>
                                        <p className="mt-1 text-xs text-muted-copy">{request.email}</p>
                                        <p className="mt-1 text-xs text-muted-copy">{request.phone}</p>
                                    </td>
                                    <td className="px-6 py-5 text-navy">{request.service_category}</td>
                                    <td className="px-6 py-5">
                                        <StatusBadge status={request.status} />
                                        <p className="mt-2 text-xs text-muted-copy">{request.created_at}</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <Link
                                            href={`/admin/online-requests/${request.id}`}
                                            className="inline-flex rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {requests.links.length > 3 && (
                    <div className="flex flex-wrap gap-2 border-t border-black/5 px-6 py-4">
                        {requests.links.map((link, index) => (
                            <Link
                                key={`${link.label}-${index}`}
                                href={link.url ?? '#'}
                                preserveScroll
                                className={`rounded-lg border px-3 py-2 text-xs ${
                                    link.active
                                        ? 'border-navy bg-navy text-white'
                                        : 'border-black/10 text-navy hover:border-gold hover:text-gold'
                                } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </section>
        </AdminLayout>
    );
}

function StatusBadge({ status }: { status: string }) {
    const classes =
        status === 'new'
            ? 'border-gold/25 bg-gold/10 text-navy'
            : status === 'under_review' || status === 'awaiting_client'
              ? 'border-blue-200 bg-blue-50 text-blue-800'
              : status === 'consultation_confirmed' || status === 'consultation_proposed' || status === 'completed'
                ? 'border-green-200 bg-green-50 text-green-800'
                : 'border-black/10 bg-soft-gray text-muted-copy';

    return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${classes}`}>{status.replaceAll('_', ' ')}</span>;
}
