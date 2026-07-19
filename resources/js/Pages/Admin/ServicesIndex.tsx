import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { getServiceIcon } from '@/Data/serviceIcons';

type Service = {
    id: number;
    slug: string;
    icon: string;
    sort_order: number;
    is_published: boolean;
    translations: {
        en: { title: string; summary: string };
        sw: { title: string; summary: string };
    };
};

export default function ServicesIndex({ services }: { services: Service[] }) {
    return (
        <AdminLayout title="Services / Practice Areas" eyebrow="Website Content">
            <Head title="Manage Services / Practice Areas" />

            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-4 border-b border-black/5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-semibold text-navy">Services / Practice Areas</h2>
                        <p className="mt-1 text-sm text-muted-copy">
                            Manage the law firm services and practice areas with English and Swahili content.
                        </p>
                    </div>
                    <Link
                        href="/admin/services/create"
                        className="inline-flex justify-center rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-light"
                    >
                        Add Service / Practice Area
                    </Link>
                </div>

                <div className="divide-y divide-black/5 md:hidden">
                    {!services.length && <p className="p-6 text-center text-sm text-muted-copy">No services yet.</p>}
                    {services.map((service) => {
                        const Icon = getServiceIcon(service.icon);
                        return (
                            <article key={service.id} className="p-5">
                                <div className="flex gap-3">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-soft-gray text-navy"><Icon className="h-5 w-5" strokeWidth={1.5} /></span>
                                    <div className="min-w-0 flex-1"><h3 className="font-semibold text-navy">{service.translations.en.title}</h3><p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-copy">{service.translations.en.summary}</p></div>
                                </div>
                                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-copy">
                                    <span className={`rounded-full border px-3 py-1 font-semibold ${service.is_published ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray'}`}>{service.is_published ? 'Published' : 'Draft'}</span>
                                    <span>Order {service.sort_order}</span><span>•</span><span className="truncate">{service.slug}</span>
                                </div>
                                <p className="mt-3 text-xs text-muted-copy">Swahili: <span className="font-medium text-navy">{service.translations.sw.title}</span></p>
                                <Link href={`/admin/services/${service.id}/edit`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-navy px-4 text-sm font-medium text-white">Edit Service</Link>
                            </article>
                        );
                    })}
                </div>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[920px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">Service</th>
                                <th className="px-6 py-4 font-medium">Swahili</th>
                                <th className="px-6 py-4 font-medium">Slug</th>
                                <th className="px-6 py-4 font-medium">Order</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {services.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-muted-copy">
                                        No services yet. Add your first service or practice area, or run the service seeder.
                                    </td>
                                </tr>
                            )}
                            {services.map((service) => {
                                const Icon = getServiceIcon(service.icon);

                                return (
                                    <tr key={service.id} className="align-top">
                                        <td className="px-6 py-5">
                                            <div className="flex gap-4">
                                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-soft-gray text-navy">
                                                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                                                </span>
                                                <div>
                                                    <p className="font-semibold text-navy">{service.translations.en.title}</p>
                                                    <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-copy">
                                                        {service.translations.en.summary}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-navy">{service.translations.sw.title}</td>
                                        <td className="px-6 py-5 text-muted-copy">{service.slug}</td>
                                        <td className="px-6 py-5 text-muted-copy">{service.sort_order}</td>
                                        <td className="px-6 py-5">
                                            <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                                                service.is_published
                                                    ? 'border-green-200 bg-green-50 text-green-800'
                                                    : 'border-black/10 bg-soft-gray text-muted-copy'
                                            }`}>
                                                {service.is_published ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <Link
                                                href={`/admin/services/${service.id}/edit`}
                                                className="inline-flex rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light"
                                            >
                                                Edit
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}
