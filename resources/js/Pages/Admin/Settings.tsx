import { Head, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Setting = {
    key: string;
    value: string;
    group: string;
    label: string;
};

type FormData = {
    settings: Setting[];
    logo_upload: File | null;
};

const textAreaKeys = new Set(['office_address', 'default_seo_description', 'footer_summary']);

export default function Settings({ settings, logoUrl = '' }: { settings: Setting[]; logoUrl?: string }) {
    const form = useForm<FormData>({ settings, logo_upload: null });
    const groups = Array.from(new Set(form.data.settings.map((setting) => setting.group)));

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.transform((data) => ({ ...data, _method: 'put' }));
        form.post('/admin/settings', { forceFormData: true, preserveScroll: true, onFinish: () => form.transform((data) => data) });
    }

    function updateValue(key: string, value: string) {
        form.setData(
            'settings',
            form.data.settings.map((setting) => (setting.key === key ? { ...setting, value } : setting)),
        );
    }

    function valueFor(key: string) {
        return form.data.settings.find((setting) => setting.key === key)?.value || '';
    }

    return (
        <AdminLayout title="Settings" eyebrow="Website Management">
            <Head title="Website Settings" />

            <form onSubmit={submit} className="grid gap-8 xl:grid-cols-[0.72fr_1.28fr]">
                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold">Live Settings</p>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-navy">Office Details</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-copy">
                        These details feed public contact areas such as the footer and contact page. Keep them accurate so
                        clients can reach the office easily.
                    </p>

                    <div className="mt-7 space-y-4 rounded-xl border border-black/5 bg-soft-gray p-5">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-muted-copy">Website Logo</p>
                            {logoUrl && <img src={logoUrl} alt="Current website logo" className="mt-3 h-24 w-full rounded-lg bg-white object-contain p-2" />}
                            <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={(event) => form.setData('logo_upload', event.target.files?.[0] ?? null)} className="mt-3 block w-full text-xs text-muted-copy file:mr-3 file:rounded-lg file:border-0 file:bg-navy file:px-3 file:py-2 file:text-xs file:font-medium file:text-white" />
                            {form.data.logo_upload && <p className="mt-2 text-xs text-green-700">Ready to upload: {form.data.logo_upload.name}</p>}
                            {form.errors.logo_upload && <p className="mt-2 text-xs text-red-600">{form.errors.logo_upload}</p>}
                        </div>
                        <Preview label="Office" value={valueFor('office_name')} />
                        <Preview label="Email" value={valueFor('office_email')} />
                        <Preview label="Phone" value={valueFor('office_phone')} />
                        <Preview label="WhatsApp" value={valueFor('office_whatsapp')} />
                        <Preview label="Address" value={valueFor('office_address')} />
                    </div>
                </section>

                <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,0.55)]">
                    <div className="flex flex-col gap-3 border-b border-black/5 pb-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-navy">Website Settings</h2>
                            <p className="mt-1 text-sm text-muted-copy">Manage office contact, SEO and notification details.</p>
                        </div>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                        >
                            {form.processing ? 'Saving...' : 'Save Settings'}
                        </button>
                    </div>

                    <div className="mt-6 space-y-8">
                        {groups.map((group) => (
                            <div key={group}>
                                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{group}</h3>
                                <div className="mt-4 grid gap-5 md:grid-cols-2">
                                    {form.data.settings
                                        .filter((setting) => setting.group === group)
                                        .map((setting) => (
                                            <Field key={setting.key} label={setting.label} full={textAreaKeys.has(setting.key)}>
                                                {textAreaKeys.has(setting.key) ? (
                                                    <textarea
                                                        rows={4}
                                                        value={setting.value || ''}
                                                        onChange={(event) => updateValue(setting.key, event.target.value)}
                                                        className="field"
                                                    />
                                                ) : (
                                                    <input
                                                        type={setting.key.includes('email') ? 'email' : setting.key.includes('url') ? 'url' : 'text'}
                                                        value={setting.value || ''}
                                                        onChange={(event) => updateValue(setting.key, event.target.value)}
                                                        className="field"
                                                    />
                                                )}
                                            </Field>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </form>
        </AdminLayout>
    );
}

function Preview({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-xs uppercase tracking-widest text-muted-copy">{label}</p>
            <p className="mt-1 text-sm font-semibold text-navy">{value || 'Not set'}</p>
        </div>
    );
}

function Field({ label, full = false, children }: { label: string; full?: boolean; children: ReactNode }) {
    return (
        <label className={`block ${full ? 'md:col-span-2' : ''}`}>
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {children}
        </label>
    );
}
