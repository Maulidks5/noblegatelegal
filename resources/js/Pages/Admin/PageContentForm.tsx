import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Translation = {
    title: string;
    meta_description: string;
    content: Record<string, string>;
};

type PageItem = {
    id: number;
    slug: string;
    template: string;
    is_published: boolean;
    translations: {
        en: Translation;
        sw: Translation;
    };
};

type FormData = {
    is_published: boolean;
    hero_image_upload: File | null;
    section_image_upload: File | null;
    translations: {
        en: Translation;
        sw: Translation;
    };
};

const imageContentKeys = new Set(['hero_image', 'section_image']);

export default function PageContentForm({ page }: { page: PageItem }) {
    const [locale, setLocale] = useState<'en' | 'sw'>('en');
    const form = useForm<FormData>({
        is_published: page.is_published,
        hero_image_upload: null,
        section_image_upload: null,
        translations: page.translations,
    });
    const current = form.data.translations[locale];

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.transform((data) => ({ ...data, is_published: data.is_published ? '1' : '0', _method: 'put' }));
        form.post(`/admin/pages/${page.id}`, {
            forceFormData: true,
            preserveScroll: true,
            onFinish: () => form.transform((data) => data),
        });
    }

    function updateTranslation(field: keyof Translation, value: string) {
        form.setData('translations', {
            ...form.data.translations,
            [locale]: { ...current, [field]: value },
        });
    }

    function updateContent(key: string, value: string) {
        form.setData('translations', {
            ...form.data.translations,
            [locale]: { ...current, content: { ...current.content, [key]: value } },
        });
    }

    const textContentEntries = Object.entries(current.content).filter(([key]) => !imageContentKeys.has(key));

    return (
        <AdminLayout title={`Edit ${page.translations.en.title}`} eyebrow="Website Content">
            <Head title="Edit Page Content" />
            <div className="mb-6">
                <Link href="/admin/pages" className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                    Back to Pages
                </Link>
            </div>
            <form onSubmit={submit} className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                <div className="flex flex-col gap-4 border-b border-black/5 pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">{page.template}</p>
                        <h2 className="mt-2 font-display text-2xl font-semibold text-navy">Page Content</h2>
                    </div>
                    <div className="inline-flex rounded-xl border border-black/5 bg-soft-gray p-1">
                        {(['en', 'sw'] as const).map((item) => (
                            <button key={item} type="button" onClick={() => setLocale(item)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${locale === item ? 'bg-navy text-white' : 'text-navy hover:text-gold'}`}>
                                {item === 'en' ? 'English' : 'Swahili'}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
                    <section className="space-y-5">
                        <label className="flex items-center justify-between rounded-xl border border-black/5 bg-soft-gray p-4">
                            <span>
                                <span className="block text-sm font-semibold text-navy">Published</span>
                                <span className="mt-1 block text-xs text-muted-copy">Show this page content on the public website.</span>
                            </span>
                            <input type="checkbox" checked={form.data.is_published} onChange={(event) => form.setData('is_published', event.target.checked)} className="h-5 w-5 accent-navy" />
                        </label>
                        <Field label="Page Title" error={form.errors[`translations.${locale}.title` as keyof typeof form.errors]}>
                            <input value={current.title} onChange={(event) => updateTranslation('title', event.target.value)} className="field" />
                        </Field>
                        <Field label="Meta Description" error={form.errors[`translations.${locale}.meta_description` as keyof typeof form.errors]}>
                            <textarea rows={4} value={current.meta_description} onChange={(event) => updateTranslation('meta_description', event.target.value)} className="field" />
                        </Field>
                        <div className="rounded-xl border border-black/5 bg-soft-gray p-4">
                                <h3 className="text-sm font-semibold text-navy">Page Images</h3>
                                <p className="mt-1 text-xs leading-relaxed text-muted-copy">
                                    Upload JPG, PNG or WebP directly from your computer. Recommended size: 1920×1080px, maximum 8MB.
                                </p>
                                <div className="mt-4 space-y-5">
                                    <DirectImageUpload
                                        label="Hero Image"
                                        value={current.content.hero_image || ''}
                                        file={form.data.hero_image_upload}
                                        error={form.errors.hero_image_upload}
                                        onChange={(file) => form.setData('hero_image_upload', file)}
                                    />
                                    <DirectImageUpload
                                        label="Section Image"
                                        value={current.content.section_image || ''}
                                        file={form.data.section_image_upload}
                                        error={form.errors.section_image_upload}
                                        onChange={(file) => form.setData('section_image_upload', file)}
                                    />
                                </div>
                            </div>
                    </section>
                    <section className="space-y-5">
                        {textContentEntries.map(([key, value]) => (
                            <Field key={key} label={key.replaceAll('_', ' ')}>
                                <textarea rows={key.includes('body') || key.includes('subtitle') || key.includes('quote') ? 4 : 2} value={value ?? ''} onChange={(event) => updateContent(key, event.target.value)} className="field" />
                            </Field>
                        ))}
                    </section>
                </div>
                <button type="submit" disabled={form.processing} className="mt-8 rounded-lg bg-navy px-7 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60">
                    {form.processing ? 'Saving...' : 'Save Page Content'}
                </button>
            </form>
        </AdminLayout>
    );
}

function DirectImageUpload({
    label,
    value,
    file,
    error,
    onChange,
}: {
    label: string;
    value: string;
    file: File | null;
    error?: string;
    onChange: (file: File | null) => void;
}) {
    const previewUrl = file ? URL.createObjectURL(file) : value;

    return (
        <div>
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {previewUrl && (
                <img src={previewUrl} alt={label} className="mt-3 h-32 w-full rounded-lg object-cover" />
            )}
            <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={(event) => onChange(event.target.files?.[0] ?? null)} className="mt-3 block w-full text-sm text-muted-copy file:mr-4 file:rounded-lg file:border-0 file:bg-navy file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-navy-light" />
            {file && <p className="mt-2 text-xs font-medium text-green-700">Ready to upload: {file.name}</p>}
            {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
        </div>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="block">
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {children}
            {error && <span className="mt-2 block text-xs text-red-600">{error}</span>}
        </label>
    );
}
