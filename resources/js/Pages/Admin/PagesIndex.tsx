import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type PageItem = {
    id: number;
    slug: string;
    template: string;
    is_published: boolean;
    translations: {
        en: { title: string; meta_description: string };
        sw: { title: string; meta_description: string };
    };
};

export default function PagesIndex({ pages }: { pages: PageItem[] }) {
    return (
        <AdminLayout title="Pages Content" eyebrow="Website Content">
            <Head title="Manage Pages" />
            <section className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="border-b border-black/5 px-6 py-5">
                    <h2 className="font-display text-2xl font-semibold text-navy">Editable Pages</h2>
                    <p className="mt-1 text-sm text-muted-copy">Manage key public page text with English and Swahili content.</p>
                </div>
                <div className="divide-y divide-black/5 md:hidden">
                    {pages.map((page) => (
                        <article key={page.id} className="p-5">
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-navy">{page.translations.en.title}</h3>
                                    <p className="mt-1 truncate text-xs text-muted-copy">/{page.slug === 'home' ? '' : page.slug}</p>
                                </div>
                                <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${page.is_published ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray text-muted-copy'}`}>
                                    {page.is_published ? 'Published' : 'Draft'}
                                </span>
                            </div>
                            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                                <div><dt className="text-muted-copy">Swahili</dt><dd className="mt-1 font-medium text-navy">{page.translations.sw.title}</dd></div>
                                <div><dt className="text-muted-copy">Template</dt><dd className="mt-1 font-medium text-navy">{page.template}</dd></div>
                            </dl>
                            <Link href={`/admin/pages/${page.id}/edit`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-navy px-4 text-sm font-medium text-white">Edit Page</Link>
                        </article>
                    ))}
                </div>
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[820px] text-left text-sm">
                        <thead className="bg-soft-gray text-xs uppercase tracking-widest text-muted-copy">
                            <tr>
                                <th className="px-6 py-4 font-medium">Page</th>
                                <th className="px-6 py-4 font-medium">Swahili Title</th>
                                <th className="px-6 py-4 font-medium">Template</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {pages.map((page) => (
                                <tr key={page.id}>
                                    <td className="px-6 py-5">
                                        <p className="font-semibold text-navy">{page.translations.en.title}</p>
                                        <p className="mt-1 text-xs text-muted-copy">/{page.slug === 'home' ? '' : page.slug}</p>
                                    </td>
                                    <td className="px-6 py-5 text-navy">{page.translations.sw.title}</td>
                                    <td className="px-6 py-5 text-muted-copy">{page.template}</td>
                                    <td className="px-6 py-5">
                                        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${page.is_published ? 'border-green-200 bg-green-50 text-green-800' : 'border-black/10 bg-soft-gray text-muted-copy'}`}>
                                            {page.is_published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <Link href={`/admin/pages/${page.id}/edit`} className="rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white transition hover:bg-navy-light">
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
