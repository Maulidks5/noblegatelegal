import { Head, Link, router, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Translation = {
    name: string;
    title: string;
    focus: string;
    bio: string;
    credentials: string;
};

type Member = {
    id: number;
    photo_url: string | null;
    email: string | null;
    phone: string | null;
    sort_order: number;
    is_published: boolean;
    translations: {
        en: Translation;
        sw: Translation;
    };
};

type FormData = {
    photo: File | null;
    email: string;
    phone: string;
    sort_order: number;
    is_published: boolean;
    translations: {
        en: Translation;
        sw: Translation;
    };
};

const emptyTranslation = {
    name: '',
    title: '',
    focus: '',
    bio: '',
    credentials: '',
};

export default function TeamMemberForm({ mode, member }: { mode: 'create' | 'edit'; member: Member | null }) {
    const [locale, setLocale] = useState<'en' | 'sw'>('en');
    const form = useForm<FormData>({
        photo: null,
        email: member?.email ?? '',
        phone: member?.phone ?? '',
        sort_order: member?.sort_order ?? 0,
        is_published: member?.is_published ?? true,
        translations: {
            en: member?.translations.en ?? emptyTranslation,
            sw: member?.translations.sw ?? emptyTranslation,
        },
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (mode === 'create') {
            form.transform((data) => ({
                ...data,
                is_published: data.is_published ? '1' : '0',
            }));
            form.post('/admin/team-members', {
                forceFormData: true,
                onFinish: () => form.transform((data) => data),
            });
            return;
        }

        form.transform((data) => ({
            ...data,
            is_published: data.is_published ? '1' : '0',
            _method: 'put',
        }));
        form.post(`/admin/team-members/${member?.id}`, {
            forceFormData: true,
            preserveScroll: true,
            onFinish: () => form.transform((data) => data),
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

    function deleteMember() {
        if (!member) return;

        router.delete(`/admin/team-members/${member.id}`);
    }

    const current = form.data.translations[locale];
    const previewUrl = form.data.photo ? URL.createObjectURL(form.data.photo) : member?.photo_url;

    return (
        <AdminLayout title={mode === 'create' ? 'Add Team Member' : 'Edit Team Member'} eyebrow="Website Content">
            <Head title={mode === 'create' ? 'Add Team Member' : 'Edit Team Member'} />

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Link href="/admin/team-members" className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                    Back to Team Members
                </Link>
                {mode === 'edit' && (
                    <button type="button" onClick={deleteMember} className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50">
                        Delete Member
                    </button>
                )}
            </div>

            <form onSubmit={submit} className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <h2 className="font-display text-2xl font-semibold text-navy">Profile Settings</h2>
                    {previewUrl && (
                        <img src={previewUrl} alt="" className="mt-6 h-48 w-full rounded-xl object-cover" />
                    )}
                    <div className="mt-6 space-y-5">
                        <Field label="Photo" error={form.errors.photo}>
                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.webp"
                                onChange={(event) => {
                                    form.setData('photo', event.target.files?.[0] ?? null);
                                }}
                                className="mt-3 block w-full text-sm text-muted-copy file:mr-4 file:rounded-lg file:border-0 file:bg-navy file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-navy-light"
                            />
                            <span className="mt-2 block text-xs leading-relaxed text-muted-copy">
                                Upload a professional portrait directly from your computer. Recommended portrait ratio 4:5, maximum 5MB.
                            </span>
                        </Field>
                        <Field label="Email" error={form.errors.email}>
                            <input value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} className="field" />
                        </Field>
                        <Field label="Phone" error={form.errors.phone}>
                            <input value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} className="field" />
                        </Field>
                        <Field label="Sort Order" error={form.errors.sort_order}>
                            <input type="number" min="0" value={form.data.sort_order} onChange={(event) => form.setData('sort_order', Number(event.target.value))} className="field" />
                        </Field>
                        <label className="flex items-center justify-between rounded-xl border border-black/5 bg-soft-gray p-4">
                            <span>
                                <span className="block text-sm font-semibold text-navy">Published</span>
                                <span className="mt-1 block text-xs text-muted-copy">Show this person on the public Team page.</span>
                            </span>
                            <input type="checkbox" checked={form.data.is_published} onChange={(event) => form.setData('is_published', event.target.checked)} className="h-5 w-5 accent-navy" />
                        </label>
                    </div>
                </section>

                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-navy">Translation Content</h2>
                            <p className="mt-1 text-sm text-muted-copy">English is required. Swahili can be added now or later.</p>
                        </div>
                        <div className="inline-flex rounded-xl border border-black/5 bg-soft-gray p-1">
                            {(['en', 'sw'] as const).map((item) => (
                                <button key={item} type="button" onClick={() => setLocale(item)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${locale === item ? 'bg-navy text-white' : 'text-navy hover:text-gold'}`}>
                                    {item === 'en' ? 'English' : 'Swahili'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 space-y-5">
                        <Field label="Name" error={form.errors[`translations.${locale}.name` as keyof typeof form.errors]}>
                            <input value={current.name} onChange={(event) => updateTranslation('name', event.target.value)} className="field" />
                        </Field>
                        <Field label="Title / Role" error={form.errors[`translations.${locale}.title` as keyof typeof form.errors]}>
                            <input value={current.title} onChange={(event) => updateTranslation('title', event.target.value)} className="field" />
                        </Field>
                        <Field label="Practice Focus" error={form.errors[`translations.${locale}.focus` as keyof typeof form.errors]}>
                            <textarea rows={3} value={current.focus} onChange={(event) => updateTranslation('focus', event.target.value)} className="field" />
                        </Field>
                        <Field label="Biography" error={form.errors[`translations.${locale}.bio` as keyof typeof form.errors]}>
                            <textarea rows={6} value={current.bio} onChange={(event) => updateTranslation('bio', event.target.value)} className="field" />
                        </Field>
                        <Field label="Credentials" error={form.errors[`translations.${locale}.credentials` as keyof typeof form.errors]}>
                            <input value={current.credentials} onChange={(event) => updateTranslation('credentials', event.target.value)} className="field" />
                        </Field>
                    </div>

                    <button type="submit" disabled={form.processing} className="mt-8 rounded-lg bg-navy px-7 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60">
                        {form.processing ? 'Saving...' : mode === 'create' ? 'Create Member' : 'Save Changes'}
                    </button>
                </section>
            </form>
        </AdminLayout>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return (
        <label className="block">
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {children}
            {error && <span className="mt-2 block text-xs text-red-600">{error}</span>}
        </label>
    );
}
