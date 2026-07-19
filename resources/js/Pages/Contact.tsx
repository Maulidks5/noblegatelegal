import { Head, useForm, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Footer } from '@/Components/Footer';
import { Mail, MapPin, Phone, Send } from '@/Components/Icons';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { useTranslations } from '@/Utils/translations';

type PageProps = {
    flash?: {
        success?: string;
        rate_limit?: string;
    };
    siteSettings?: Record<string, string>;
    locale?: string;
};

type PageContent = { title?: string; meta_description?: string; content?: Record<string, string> } | null;

export default function Contact({ pageContent = null }: { pageContent?: PageContent }) {
    const { flash, siteSettings = {}, locale = 'en' } = usePage().props as PageProps;
    const content = pageContent?.content ?? {};
    const t = useTranslations();
    const form = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        locale,
    });
    const formRef = useRef<HTMLFormElement>(null);
    const [submissionError, setSubmissionError] = useState('');

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmissionError('');
        form.clearErrors();
        form.post('/contact-enquiries', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            },
            onError: () => {
                setSubmissionError(locale === 'sw'
                    ? 'Ujumbe haujatumwa. Tafadhali kagua sehemu zilizooneshwa kisha ujaribu tena.'
                    : 'Your message was not sent. Please review the highlighted fields and try again.');
                formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            },
        });
    }

    return (
        <div className="min-h-screen bg-white">
            <Head title={pageContent?.title || 'Contact Noblegate Legal'}><meta name="description" content={pageContent?.meta_description || ''} /></Head>
            <Navbar />

            <section className="relative overflow-hidden bg-navy">
                <div className="absolute inset-0">
                    {content.hero_image && <img src={content.hero_image} alt="" className="h-full w-full object-cover opacity-90" />}
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/82 to-navy/25" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
                </div>
                <div className="relative site-container py-24 lg:py-32">
                    <div className="max-w-3xl">
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.hero_eyebrow}</p>
                        <h1 className="mt-6 font-display text-4xl font-semibold text-white sm:text-5xl">
                            {content.hero_title}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-white/70">
                            {content.hero_subtitle}
                        </p>
                    </div>
                </div>
            </section>

            <main className="border-b border-navy/5 bg-soft-gray py-20 lg:py-28">
            <div className="site-container grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
                <MotionFade>
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('contact.office')}</p>
                    <h2 className="mt-5 font-display text-3xl font-semibold text-navy">{content.intro_title}</h2>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-muted-copy">
                        {content.intro_body}
                    </p>
                    <ul className="mt-10 grid gap-3">
                        {[
                            { icon: Mail, label: t('contact.email'), value: siteSettings.office_email || 'info@noblegatelegal.com', href: `mailto:${siteSettings.office_email || 'info@noblegatelegal.com'}` },
                            { icon: Phone, label: t('contact.phone'), value: siteSettings.office_phone || '+255 652 487 308', href: `tel:${(siteSettings.office_phone || '+255 652 487 308').replace(/\s/g, '')}` },
                            { icon: MapPin, label: t('contact.location'), value: siteSettings.office_address || 'Paje & Jumbi-Makontena, Zanzibar' },
                            { icon: MapPin, label: t('contact.hours'), value: siteSettings.business_hours || 'Monday - Friday, 8:30 AM - 5:00 PM' },
                        ].map((item) => (
                            <li key={item.label} className="flex items-start gap-4 border border-navy/7 bg-white p-4">
                                <span className="mt-0.5 flex h-10 w-10 items-center justify-center bg-navy text-gold">
                                    <item.icon className="h-4 w-4" strokeWidth={1.5} />
                                </span>
                                <div>
                                    <div className="text-xs uppercase tracking-widest text-muted-copy">{item.label}</div>
                                    {item.href ? <a href={item.href} className="mt-1 block text-sm font-medium text-navy transition hover:text-gold">{item.value}</a> : <div className="mt-1 text-sm font-medium leading-relaxed text-navy">{item.value}</div>}
                                </div>
                            </li>
                        ))}
                    </ul>
                </MotionFade>

                <MotionFade delay={0.1}>
                    <form ref={formRef} onSubmit={submit} className="relative scroll-mt-24 border border-black/5 bg-white p-8 shadow-[0_20px_60px_-30px_rgba(10,35,66,0.35)]">
                        {flash?.success && (
                            <div role="status" aria-live="polite" className="mb-6 border-l-4 border-green-700 bg-green-50 px-5 py-4 text-sm leading-6 text-green-950">
                                <p className="font-semibold">{locale === 'sw' ? 'Ujumbe umetumwa' : 'Message sent successfully'}</p>
                                <p className="mt-1">{flash.success}</p>
                            </div>
                        )}
                        {flash?.rate_limit && (
                            <div role="alert" className="mb-6 border-l-4 border-amber-600 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950">{flash.rate_limit}</div>
                        )}
                        {submissionError && (
                            <div role="alert" className="mb-6 border-l-4 border-red-700 bg-red-50 px-5 py-4 text-sm leading-6 text-red-950">{submissionError}</div>
                        )}
                        <div className="mb-8 border-b border-navy/10 pb-7">
                            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('contact.form_eyebrow')}</p>
                            <h2 className="mt-4 font-display text-2xl font-semibold text-navy sm:text-3xl">{t('contact.form_title')}</h2>
                            <p className="mt-3 text-sm leading-7 text-muted-copy">{t('contact.form_body')}</p>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label={content.name_label || t('form.name')} error={form.errors.name}>
                                <input required autoComplete="name" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} className="field" />
                            </Field>
                            <Field label={content.email_label || t('form.email')} error={form.errors.email}>
                                <input required autoComplete="email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} className="field" />
                            </Field>
                        </div>
                        <Field label={content.subject_label || t('form.subject')} error={form.errors.subject} className="mt-5">
                            <input required value={form.data.subject} onChange={(e) => form.setData('subject', e.target.value)} className="field" />
                        </Field>
                        <Field label={content.message_label || t('form.message')} error={form.errors.message} className="mt-5">
                            <textarea required rows={6} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} className="field" />
                        </Field>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="mt-8 inline-flex items-center gap-2 bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                        >
                            {form.processing ? content.sending_label : content.submit_label} <Send className="h-4 w-4" />
                        </button>
                        <p className="mt-5 border-l border-gold/60 pl-3 text-xs leading-5 text-muted-copy">{t('contact.confidentiality')}</p>
                    </form>
                </MotionFade>
            </div>
            </main>

            <Footer />
        </div>
    );
}

function Field({
    label,
    error,
    className = '',
    children,
}: {
    label: string;
    error?: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <label className={`block ${className}`}>
            <span className="text-xs font-medium uppercase tracking-widest text-navy">{label}</span>
            {children}
            {error && <span className="mt-2 block text-xs text-red-600">{error}</span>}
        </label>
    );
}
