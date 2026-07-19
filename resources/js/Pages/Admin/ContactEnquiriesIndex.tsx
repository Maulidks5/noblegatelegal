import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Enquiry = {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: string;
    created_at: string;
};

type PaginatedEnquiries = {
    data: Enquiry[];
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
};

export default function ContactEnquiriesIndex({ enquiries }: { enquiries: PaginatedEnquiries }) {
    return (
        <AdminLayout title="Contact Enquiries" eyebrow="Client Communication">
            <Head title="Contact Enquiries" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">Contact Form Messages</h2>
                        <p className="mt-1 text-sm text-muted-copy">
                            Review enquiries submitted from the public contact page and track response status.
                        </p>
                    </div>
                    <Link
                        href="/en/contact"
                        className="inline-flex justify-center rounded-lg border border-black/10 px-4 py-2 text-sm font-medium text-navy transition hover:border-gold hover:text-gold"
                    >
                        View Contact Page
                    </Link>
                </div>

                <div className="divide-y divide-black/5 md:hidden">
                    {enquiries.data.length === 0 && <p className="px-5 py-10 text-center text-sm text-muted-copy">No contact enquiries yet.</p>}
                    {enquiries.data.map((enquiry) => <article key={enquiry.id} className="p-5">
                        <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate font-semibold text-navy">{enquiry.name}</h3><p className="mt-1 truncate text-xs text-muted-copy">{enquiry.email}</p></div><StatusBadge status={enquiry.status} /></div>
                        <p className="mt-4 font-medium text-navy">{enquiry.subject}</p>
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-copy">{enquiry.message}</p>
                        <div className="mt-4 flex items-center justify-between gap-3"><span className="text-xs text-muted-copy">{enquiry.created_at}</span><Link href={`/admin/contact-enquiries/${enquiry.id}`} className="inline-flex min-h-11 items-center bg-navy px-5 py-2 text-xs font-semibold text-white">Open</Link></div>
                    </article>)}
                </div>

                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[920px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">Client</th>
                                <th className="px-6 py-4 font-medium">Subject</th>
                                <th className="px-6 py-4 font-medium">Message</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Submitted</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {enquiries.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-muted-copy">
                                        No contact enquiries yet.
                                    </td>
                                </tr>
                            )}
                            {enquiries.data.map((enquiry) => (
                                <tr key={enquiry.id} className="align-top">
                                    <td className="px-6 py-5">
                                        <p className="font-semibold text-navy">{enquiry.name}</p>
                                        <p className="mt-1 text-xs text-muted-copy">{enquiry.email}</p>
                                    </td>
                                    <td className="px-6 py-5 text-navy">{enquiry.subject}</td>
                                    <td className="px-6 py-5">
                                        <p className="line-clamp-2 max-w-md text-muted-copy">{enquiry.message}</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <StatusBadge status={enquiry.status} />
                                    </td>
                                    <td className="px-6 py-5 text-muted-copy">{enquiry.created_at}</td>
                                    <td className="px-6 py-5">
                                        <Link
                                            href={`/admin/contact-enquiries/${enquiry.id}`}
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

                {enquiries.links.length > 3 && (
                    <div className="flex flex-wrap gap-2 border-t border-black/5 px-6 py-4">
                        {enquiries.links.map((link, index) => (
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
            : status === 'reviewed'
              ? 'border-blue-200 bg-blue-50 text-blue-800'
              : status === 'replied'
                ? 'border-green-200 bg-green-50 text-green-800'
                : 'border-black/10 bg-soft-gray text-muted-copy';

    return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${classes}`}>{status}</span>;
}
