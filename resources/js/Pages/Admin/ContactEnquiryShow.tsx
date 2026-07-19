import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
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

const statuses = ['new', 'reviewed', 'replied', 'closed'];

export default function ContactEnquiryShow({ enquiry }: { enquiry: Enquiry }) {
    const form = useForm({
        status: enquiry.status,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.patch(`/admin/contact-enquiries/${enquiry.id}`, {
            preserveScroll: true,
        });
    }

    return (
        <AdminLayout title={`Contact Enquiry #${enquiry.id}`} eyebrow="Client Communication">
            <Head title={`Contact Enquiry #${enquiry.id}`} />

            <div className="mb-6">
                <Link href="/admin/contact-enquiries" className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                    Back to Contact Enquiries
                </Link>
            </div>

            <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)] lg:p-8">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Info label="Client Name" value={enquiry.name} />
                        <Info label="Submitted" value={enquiry.created_at} />
                        <Info label="Email" value={enquiry.email} />
                        <Info label="Subject" value={enquiry.subject} />
                    </div>

                    <div className="mt-8 border-t border-black/5 pt-8">
                        <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Client Message</p>
                        <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-muted-copy">{enquiry.message}</p>
                    </div>
                </section>

                <aside className="space-y-6">
                    <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                        <h2 className="font-display text-xl font-semibold text-navy">Update Status</h2>
                        <form onSubmit={submit} className="mt-5">
                            <label className="block">
                                <span className="text-xs font-medium uppercase tracking-widest text-navy">Status</span>
                                <select
                                    value={form.data.status}
                                    onChange={(event) => form.setData('status', event.target.value)}
                                    className="field capitalize"
                                >
                                    {statuses.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="mt-6 w-full rounded-lg bg-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                            >
                                {form.processing ? 'Saving...' : 'Save Status'}
                            </button>
                        </form>
                    </section>

                    <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                        <h2 className="font-display text-xl font-semibold text-navy">Quick Reply</h2>
                        <a
                            href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Re: ${enquiry.subject}`)}`}
                            className="mt-5 inline-flex w-full justify-center rounded-lg border border-gold/30 px-5 py-3 text-sm font-medium text-navy transition hover:border-gold hover:text-gold"
                        >
                            Reply by Email
                        </a>
                    </section>
                </aside>
            </div>
        </AdminLayout>
    );
}

function Info({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-xl border border-black/5 bg-soft-gray p-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-copy">{label}</p>
            <p className="mt-2 text-sm font-medium text-navy">{value}</p>
        </div>
    );
}
