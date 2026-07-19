import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type RecentRequest = {
    id: number;
    name: string;
    service_category: string;
    consultation_type: string;
    status: string;
    created_at: string;
};

type RecentEnquiry = {
    id: number;
    name: string;
    email: string;
    subject: string;
    status: string;
    created_at: string;
};

type Stats = {
    total: number;
    new: number;
    reviewed: number;
    scheduled: number;
    closed: number;
    contact_total: number;
    contact_new: number;
    active_online: number;
    active_contacts: number;
    archived_total: number;
    email_pending: number;
    email_failed: number;
};

type Analytics = {
    today:number;
    seven_days:number;
    thirty_days:number;
    page_views:number;
    conversion:number;
    top_pages:{path:string;views:number}[];
    languages:{en:number;sw:number};
    trend:{date:string;visitors:number}[];
};

export default function Dashboard({ recentRequests, recentEnquiries, stats, analytics }: { recentRequests: RecentRequest[]; recentEnquiries: RecentEnquiry[]; stats: Stats; analytics:Analytics }) {
    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            <section className="mb-8 flex flex-col gap-5 border-l-4 border-gold bg-navy px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Office Overview</p><h2 className="mt-2 font-display text-2xl font-semibold">Website and client activity at a glance.</h2><p className="mt-2 text-sm text-white/65">Review new submissions first, then continue with website content management.</p></div>
                <Link href="/admin/pages" className="inline-flex shrink-0 self-start border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:border-gold hover:text-gold sm:self-auto">Manage Website</Link>
            </section>

            <section className="mb-8 border border-black/5 bg-white p-5 shadow-[0_18px_50px_-42px_rgba(10,35,66,.5)] sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-medium uppercase tracking-[.22em] text-gold">Website Audience</p><h2 className="mt-2 font-display text-2xl font-semibold text-navy">Privacy-friendly visitor analytics</h2></div><p className="text-xs text-muted-copy">Last 30 days · Admin and bots excluded</p></div>
                <div className="mt-6 grid gap-3 grid-cols-2 xl:grid-cols-5">
                    {[['Today',analytics.today],['7 Days',analytics.seven_days],['30 Days',analytics.thirty_days],['Page Views',analytics.page_views],['Conversion',`${analytics.conversion}%`]].map(([label,value])=><div key={label} className="bg-soft-gray p-4"><p className="text-[.65rem] font-semibold uppercase tracking-wider text-muted-copy">{label}</p><p className="mt-2 font-display text-2xl font-semibold text-navy">{value}</p></div>)}
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
                    <div><p className="text-xs font-semibold uppercase tracking-wider text-navy">Visitors · Last 7 Days</p><div className="mt-4 grid h-32 grid-cols-7 items-end gap-2">{analytics.trend.map((day)=>{const max=Math.max(1,...analytics.trend.map(item=>item.visitors));return <div key={day.date} className="flex h-full flex-col justify-end text-center"><span className="mb-1 text-[.65rem] text-muted-copy">{day.visitors}</span><div className="mx-auto w-full max-w-8 bg-gold" style={{height:`${Math.max(4,(day.visitors/max)*82)}px`}}/><span className="mt-2 text-[.6rem] uppercase text-muted-copy">{day.date}</span></div>})}</div></div>
                    <div><p className="text-xs font-semibold uppercase tracking-wider text-navy">Top Pages</p><div className="mt-3 divide-y divide-black/5">{analytics.top_pages.length===0&&<p className="py-5 text-sm text-muted-copy">Visitor data will appear here.</p>}{analytics.top_pages.map(page=><div key={page.path} className="flex items-center justify-between gap-3 py-2.5 text-sm"><span className="truncate text-navy">{page.path}</span><span className="font-semibold text-gold">{page.views}</span></div>)}</div><p className="mt-4 text-xs text-muted-copy">Language visits: English {analytics.languages.en} · Swahili {analytics.languages.sw}</p></div>
                </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    ['New Client Requests', stats.new + stats.contact_new],
                    ['Active Online Requests', stats.active_online],
                    ['Active Contact Messages', stats.active_contacts],
                    ['Archived Requests', stats.archived_total],
                ].map(([label, value]) => (
                    <div key={label} className="border border-black/5 bg-white p-5 shadow-[0_18px_50px_-42px_rgba(10,35,66,0.5)]">
                        <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-copy">{label}</p>
                        <p className="mt-3 font-display text-3xl font-semibold text-navy">{value}</p>
                    </div>
                ))}
            </section>

            {(stats.email_pending > 0 || stats.email_failed > 0) && <section className="mt-4 grid gap-4 sm:grid-cols-2"><Link href="/admin/online-requests" className="border-l-4 border-gold bg-white p-5"><p className="text-xs uppercase tracking-wider text-muted-copy">Pending Emails</p><p className="mt-2 font-display text-2xl text-navy">{stats.email_pending}</p></Link><Link href="/admin/online-requests" className={`border-l-4 bg-white p-5 ${stats.email_failed?'border-red-600':'border-green-600'}`}><p className="text-xs uppercase tracking-wider text-muted-copy">Failed Emails</p><p className="mt-2 font-display text-2xl text-navy">{stats.email_failed}</p></Link></section>}

            <section className="mt-8 grid gap-8 xl:grid-cols-2">
                <div className="rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-navy">Online Services</h2>
                            <p className="mt-1 text-sm text-muted-copy">Latest client requests from the online service form.</p>
                        </div>
                        <Link
                            href="/admin/online-requests"
                            className="inline-flex justify-center rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-light"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="divide-y divide-black/5">
                        {recentRequests.length === 0 && (
                            <div className="px-6 py-10 text-center text-sm text-muted-copy">No online requests yet.</div>
                        )}
                        {recentRequests.map((request) => (
                            <Link
                                key={request.id}
                                href={`/admin/online-requests/${request.id}`}
                                className="grid gap-3 px-6 py-5 transition hover:bg-soft-gray sm:grid-cols-[1fr_auto]"
                            >
                                <div>
                                    <p className="font-semibold text-navy">{request.name}</p>
                                    <p className="mt-1 text-sm text-muted-copy">
                                        {request.service_category} · {request.consultation_type}
                                    </p>
                                </div>
                                <div className="text-left sm:text-right">
                                    <StatusBadge status={request.status} />
                                    <p className="mt-2 text-xs text-muted-copy">{request.created_at}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-navy">Messages</h2>
                            <p className="mt-1 text-sm text-muted-copy">Latest client messages from the contact page.</p>
                        </div>
                        <Link
                            href="/admin/contact-enquiries"
                            className="inline-flex justify-center rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-light"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="divide-y divide-black/5">
                        {recentEnquiries.length === 0 && (
                            <div className="px-6 py-10 text-center text-sm text-muted-copy">No contact enquiries yet.</div>
                        )}
                        {recentEnquiries.map((enquiry) => (
                            <Link
                                key={enquiry.id}
                                href={`/admin/contact-enquiries/${enquiry.id}`}
                                className="grid gap-3 px-6 py-5 transition hover:bg-soft-gray sm:grid-cols-[1fr_auto]"
                            >
                                <div>
                                    <p className="font-semibold text-navy">{enquiry.name}</p>
                                    <p className="mt-1 text-sm text-muted-copy">{enquiry.subject}</p>
                                    <p className="mt-1 text-xs text-muted-copy">{enquiry.email}</p>
                                </div>
                                <div className="text-left sm:text-right">
                                    <StatusBadge status={enquiry.status} />
                                    <p className="mt-2 text-xs text-muted-copy">{enquiry.created_at}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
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
              : status === 'scheduled' || status === 'replied'
                ? 'border-green-200 bg-green-50 text-green-800'
                : 'border-black/10 bg-soft-gray text-muted-copy';

    return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${classes}`}>{status}</span>;
}
