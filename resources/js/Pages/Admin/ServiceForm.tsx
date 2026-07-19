import { Head, Link, router, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { serviceIconOptions } from '@/Data/serviceIcons';

type Translation = {
    title: string;
    summary: string;
    description: string;
    meta_description: string;
};

type Service = {
    id: number;
    slug: string;
    icon: string;
    sort_order: number;
    is_published: boolean;
    translations: {
        en: Translation;
        sw: Translation;
    };
};

type FormData = {
    slug: string;
    icon: string;
    sort_order: number;
    is_published: boolean;
    translations: {
        en: Translation;
        sw: Translation;
    };
};

const emptyTranslation = {
    title: '',
    summary: '',
    description: '',
    meta_description: '',
};

export default function ServiceForm({ mode, service }: { mode: 'create' | 'edit'; service: Service | null }) {
    const [locale, setLocale] = useState<'en' | 'sw'>('en');
    const form = useForm<FormData>({
        slug: service?.slug ?? '',
        icon: service?.icon ?? 'scale',
        sort_order: service?.sort_order ?? 0,
        is_published: service?.is_published ?? true,
        translations: {
            en: service?.translations.en ?? emptyTranslation,
            sw: service?.translations.sw ?? emptyTranslation,
        },
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (mode === 'create') {
            form.post('/admin/services');
            return;
        }

        form.put(`/admin/services/${service?.id}`, {
            preserveScroll: true,
        });
    }

    function updateTranslation(field: keyof Translation, value: string) {
        form.setData('translations', {
            ...form.data.translations,
            [locale]: {
                ...form.data.translations[locale],
                [field]: value,
            },
        });
    }

    function deleteService() {
        if (!service) return;

        router.delete(`/admin/services/${service.id}`);
    }

    const current = form.data.translations[locale];

    return (
        <AdminLayout title={mode === 'create' ? 'Add Service / Practice Area' : 'Edit Service / Practice Area'} eyebrow="Website Content">
            <Head title={mode === 'create' ? 'Add Service / Practice Area' : 'Edit Service / Practice Area'} />

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Link href="/admin/services" className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                    Back to Services / Practice Areas
                </Link>
                {mode === 'edit' && (
                    <button
                        type="button"
                        onClick={deleteService}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                    >
                        Delete Service / Practice Area
                    </button>
                )}
            </div>

            <form onSubmit={submit} className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <h2 className="font-display text-2xl font-semibold text-navy">Service Settings</h2>
                    <div className="mt-6 space-y-5">
                        <Field label="Slug" error={form.errors.slug}>
                            <input
                                value={form.data.slug}
                                onChange={(event) => form.setData('slug', event.target.value)}
                                className="field"
                                placeholder="commercial-corporate-law"
                            />
                        </Field>

                        <Field label="Icon" error={form.errors.icon}>
                            <select
                                value={form.data.icon}
                                onChange={(event) => form.setData('icon', event.target.value)}
                                className="field"
                            >
                                {serviceIconOptions.map((icon) => (
                                    <option key={icon.value} value={icon.value}>
                                        {icon.label}
                                    </option>
                                ))}
                            </select>
                        </Field>

                        <Field label="Sort Order" error={form.errors.sort_order}>
                            <input
                                type="number"
                                min="0"
                                value={form.data.sort_order}
                                onChange={(event) => form.setData('sort_order', Number(event.target.value))}
                                className="field"
                            />
                        </Field>

                        <label className="flex items-center justify-between rounded-xl border border-black/5 bg-soft-gray p-4">
                            <span>
                                <span className="block text-sm font-semibold text-navy">Published</span>
                                <span className="mt-1 block text-xs text-muted-copy">Show this service or practice area on the public website.</span>
                            </span>
                            <input
                                type="checkbox"
                                checked={form.data.is_published}
                                onChange={(event) => form.setData('is_published', event.target.checked)}
                                className="h-5 w-5 accent-navy"
                            />
                        </label>
                    </div>
                </section>

                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-navy">Translation Content</h2>
                            <p className="mt-1 text-sm text-muted-copy">Manage English and Swahili text for this service or practice area.</p>
                        </div>
                        <div className="inline-flex rounded-xl border border-black/5 bg-soft-gray p-1">
                            {(['en', 'sw'] as const).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setLocale(item)}
                                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                                        locale === item ? 'bg-navy text-white' : 'text-navy hover:text-gold'
                                    }`}
                                >
                                    {item === 'en' ? 'English' : 'Swahili'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 space-y-5">
                        <Field label="Title" error={form.errors[`translations.${locale}.title` as keyof typeof form.errors]}>
                            <input
                                value={current.title}
                                onChange={(event) => updateTranslation('title', event.target.value)}
                                className="field"
                            />
                        </Field>

                        <Field label="Summary" error={form.errors[`translations.${locale}.summary` as keyof typeof form.errors]}>
                            <textarea
                                rows={3}
                                value={current.summary}
                                onChange={(event) => updateTranslation('summary', event.target.value)}
                                className="field"
                            />
                        </Field>

                        <Field label="Description" error={form.errors[`translations.${locale}.description` as keyof typeof form.errors]}>
                            <textarea
                                rows={7}
                                value={current.description}
                                onChange={(event) => updateTranslation('description', event.target.value)}
                                className="field"
                            />
                        </Field>

                        <Field label="Meta Description" error={form.errors[`translations.${locale}.meta_description` as keyof typeof form.errors]}>
                            <input
                                value={current.meta_description}
                                onChange={(event) => updateTranslation('meta_description', event.target.value)}
                                className="field"
                            />
                        </Field>
                    </div>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="mt-8 rounded-lg bg-navy px-7 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                    >
                        {form.processing ? 'Saving...' : mode === 'create' ? 'Create Service / Practice Area' : 'Save Changes'}
                    </button>
                </section>
            </form>
        </AdminLayout>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <label className="block">
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {children}
            {error && <span className="mt-2 block text-xs text-red-600">{error}</span>}
        </label>
    );
}
