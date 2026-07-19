import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import advisoryImg from '@/Assets/legal-advisory-meeting.webp';
import heroImg from '@/Assets/legal-office-hero.webp';
import {
    ArrowRight,
    BadgeCheck,
    Briefcase,
    Lock,
    Mail,
    ShieldCheck,
    Users,
} from '@/Components/Icons';
import { Footer } from '@/Components/Footer';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { useTranslations } from '@/Utils/translations';

type PageProps = {
    flash?: {
        success?: string;
        rate_limit?: string;
    };
    locale?: string;
};

type OnlineServiceForm = {
    name: string;
    email: string;
    phone: string;
    location: string;
    service_category: string;
    consultation_type: string;
    preferred_date: string;
    message: string;
    document: File | null;
    locale: string;
};

type PageContent = { title?: string; meta_description?: string; content?: Record<string, string> } | null;
type ServiceCategory = { value: string; label: string };

export default function OnlineServices({ pageContent = null, serviceCategories = [] }: { pageContent?: PageContent; serviceCategories?: ServiceCategory[] }) {
    const { flash, locale = 'en' } = usePage().props as PageProps;
    const content = pageContent?.content ?? {};
    const t = useTranslations();
    const onlineActions = parseCards(content.online_actions).map((item) => ({ ...item, action: content.submit_label || 'Start Request' }));
    const onlineServices = parseLines(content.available_services);
    const officeVisit = parseLines(content.office_visit_items);
    const process = parseLines(content.process_steps);
    const formRef = useRef<HTMLFormElement>(null);
    const [submissionError, setSubmissionError] = useState('');
    const form = useForm<OnlineServiceForm>({
        name: '',
        email: '',
        phone: '',
        location: '',
        service_category: '',
        consultation_type: locale === 'sw' ? 'Ofisi itaelekeza' : 'Office to advise',
        preferred_date: '',
        message: '',
        document: null,
        locale,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmissionError('');
        form.clearErrors();

        form.post('/online-service-requests', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            },
            onError: () => {
                setSubmissionError(locale === 'sw'
                    ? 'Ombi halijatumwa. Tafadhali kagua sehemu zilizooneshwa hapa chini kisha ujaribu tena.'
                    : 'Your request was not sent. Please review the highlighted fields below and try again.');
                formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            },
        });
    }

    function selectDocument(file: File | null) {
        setSubmissionError('');
        form.clearErrors('document');

        if (file && file.size > 10 * 1024 * 1024) {
            form.setError('document', locale === 'sw'
                ? 'Faili ni kubwa kuliko 10MB. Tafadhali chagua faili ndogo zaidi.'
                : 'The file is larger than 10MB. Please choose a smaller file.');
            return;
        }

        form.setData('document', file);
    }

    return (
        <div className="min-h-screen bg-white">
            <Head title={pageContent?.title || 'Online Legal Services'}><meta name="description" content={pageContent?.meta_description || ''} /></Head>
            <Navbar />

            <section className="relative overflow-hidden bg-navy">
                <div className="absolute inset-0">
                    <img src={content.hero_image || heroImg} alt="" className="h-full w-full object-cover opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/45" />
                </div>
 <div className="relative site-container grid gap-12 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
                    <MotionFade>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.hero_eyebrow}</p>
                        <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                            {content.hero_title}
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg">
                            {content.hero_subtitle}
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="#online-request"
                                className="inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-gold-light"
                            >
                                {t('online.start_request')} <ArrowRight className="h-4 w-4" />
                            </Link>
                            <a
                                href="#office-visit"
                                className="inline-flex items-center gap-2 border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
                            >
                                {t('online.when_visit')}
                            </a>
                        </div>
                    </MotionFade>

                    <MotionFade delay={0.1} className="hidden overflow-hidden border border-white/15 bg-white/10 p-2 shadow-[0_30px_90px_-42px_rgba(0,0,0,0.7)] backdrop-blur-xl lg:block">
                        <img
                            loading="lazy"
                            decoding="async"
                            src={content.section_image || advisoryImg}
                            alt="Online legal consultation"
                            className="h-[360px] w-full object-cover lg:h-[460px]"
                        />
                    </MotionFade>
                </div>
            </section>

            <section className="bg-soft-gray py-16 lg:py-20">
 <div className="site-container grid gap-5 md:grid-cols-4 ">
                    {onlineActions.map((item, index) => (
                        <MotionFade key={item.title} delay={index * 0.05}>
                            <Link
                                href="#online-request"
                                className="group flex h-full flex-col border border-gold/20 bg-white p-6 shadow-[0_18px_50px_-38px_rgba(10,35,66,0.55)] transition hover:-translate-y-0.5 hover:border-gold/60"
                            >
                                <span className="flex h-12 w-12 items-center justify-center border border-gold/25 bg-soft-gray text-navy">
                                    {index === 0 && <Mail className="h-5 w-5" strokeWidth={1.5} />}
                                    {index === 1 && <Users className="h-5 w-5" strokeWidth={1.5} />}
                                    {index === 2 && <Briefcase className="h-5 w-5" strokeWidth={1.5} />}
                                    {index === 3 && <BadgeCheck className="h-5 w-5" strokeWidth={1.5} />}
                                </span>
                                <h2 className="mt-5 font-display text-xl font-semibold text-navy">{item.title}</h2>
                                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-copy">{item.desc}</p>
                                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                                    {item.action} <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                            </Link>
                        </MotionFade>
                    ))}
                </div>
            </section>

 <section className="site-container grid gap-12 py-20 lg:grid-cols-2 lg:py-28">
                <MotionFade>
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('online.available')}</p>
                    <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">
                        {t('online.available_title')}
                    </h2>
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        {onlineServices.map((item) => (
                            <div key={item} className="flex gap-3 border border-black/5 bg-white p-4 shadow-[0_14px_40px_-34px_rgba(10,35,66,0.55)]">
                                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                                <span className="text-sm font-medium leading-relaxed text-navy">{item}</span>
                            </div>
                        ))}
                    </div>
                </MotionFade>

                <MotionFade delay={0.1} id="office-visit" className="border border-black/5 bg-soft-gray p-8 lg:p-10">
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('online.office_required')}</p>
                    <h2 className="mt-5 font-display text-3xl font-semibold text-navy">
                        {t('online.office_title')}
                    </h2>
                    <div className="mt-8 grid gap-3">
                        {officeVisit.map((item) => (
                            <div key={item} className="flex gap-3 bg-white p-4">
                                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                                <span className="text-sm leading-relaxed text-muted-copy">{item}</span>
                            </div>
                        ))}
                    </div>
                </MotionFade>
            </section>

            <section className="bg-navy py-20 text-white lg:py-24">
 <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center ">
                    <MotionFade>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('online.process')}</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
                            {t('online.process_title')}
                        </h2>
                        <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/68">
                            {t('online.process_body')}
                        </p>
                    </MotionFade>

                    <MotionFade delay={0.1} className="grid gap-4 sm:grid-cols-2">
                        {process.map((item, index) => (
                            <div key={item} className="border border-white/12 bg-white/8 p-6 backdrop-blur-sm">
                                <span className="font-display text-3xl font-semibold text-gold">0{index + 1}</span>
                                <p className="mt-5 font-medium text-white">{item}</p>
                            </div>
                        ))}
                    </MotionFade>
                </div>
            </section>

            <section id="online-request" className="bg-soft-gray py-20 lg:py-28">
 <div className="site-container grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start ">
                    <MotionFade>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('online.request_form')}</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">
                            {t('online.form_title')}
                        </h2>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-copy">
                            {t('online.form_body')}
                        </p>
                        <div className="mt-8 border border-gold/20 bg-white p-5">
                            <p className="text-sm font-semibold text-navy">{t('online.accepted_files')}</p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-copy">
                                {t('online.file_help')}
                            </p>
                        </div>
                    </MotionFade>

                    <MotionFade delay={0.1}>
                        <form ref={formRef} onSubmit={submit} className="relative scroll-mt-24 border border-black/5 bg-white p-6 shadow-[0_24px_70px_-42px_rgba(10,35,66,0.55)] sm:p-8">
                            {flash?.success && (
                                <div role="status" aria-live="polite" className="mb-8 border-l-4 border-green-600 bg-green-50 p-5 text-green-950 shadow-[0_18px_45px_-38px_rgba(10,35,66,.45)] sm:p-6">
                                    <div className="flex items-start gap-4">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-700 text-lg font-bold text-white">✓</span>
                                        <div>
                                            <h3 className="font-display text-xl font-semibold text-navy">{t('online.success_title')}</h3>
                                            <p className="mt-2 text-sm leading-7 text-green-900">{flash.success}</p>
                                            <p className="mt-3 text-xs leading-5 text-muted-copy">{t('online.success_next')}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {flash?.rate_limit && (
                                <div role="alert" aria-live="assertive" className="mb-8 border-l-4 border-amber-600 bg-amber-50 p-5 text-amber-950 sm:p-6">
                                    <div className="flex items-start gap-4">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-600 text-lg font-bold text-white">!</span>
                                        <div>
                                            <h3 className="font-display text-xl font-semibold text-navy">{t('online.rate_limit_title')}</h3>
                                            <p className="mt-2 text-sm leading-7 text-amber-900">{flash.rate_limit}</p>
                                            <p className="mt-3 text-xs leading-5 text-muted-copy">{t('online.rate_limit_help')}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {submissionError && (
                                <div role="alert" aria-live="assertive" className="mb-8 border-l-4 border-red-700 bg-red-50 p-5 text-sm leading-6 text-red-950">
                                    <p className="font-semibold">{locale === 'sw' ? 'Ombi halijatumwa' : 'Request not sent'}</p>
                                    <p className="mt-1">{submissionError}</p>
                                </div>
                            )}

                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label={t('form.full_name')} error={form.errors.name}>
                                    <input
                                        required
                                        autoComplete="name"
                                        value={form.data.name}
                                        onChange={(event) => form.setData('name', event.target.value)}
                                        className="field"
                                    />
                                </Field>
                                <Field label={t('form.email')} error={form.errors.email}>
                                    <input
                                        required
                                        autoComplete="email"
                                        type="email"
                                        value={form.data.email}
                                        onChange={(event) => form.setData('email', event.target.value)}
                                        className="field"
                                    />
                                </Field>
                                <Field label={t('form.phone')} error={form.errors.phone}>
                                    <input
                                        required
                                        autoComplete="tel"
                                        value={form.data.phone}
                                        onChange={(event) => form.setData('phone', event.target.value)}
                                        className="field"
                                    />
                                </Field>
                                <Field label={t('form.service')} error={form.errors.service_category}>
                                    <select
                                        required
                                        value={form.data.service_category}
                                        onChange={(event) => form.setData('service_category', event.target.value)}
                                        className="field"
                                    >
                                        <option value="">{t('form.select_service')}</option>
                                        {serviceCategories.map((category) => (
                                            <option key={category.value} value={category.value}>
                                                {category.label}
                                            </option>
                                        ))}
                                    </select>
                                </Field>
                            </div>

                            <Field label={t('form.details')} error={form.errors.message} className="mt-5">
                                <textarea
                                    required
                                    rows={5}
                                    value={form.data.message}
                                    onChange={(event) => form.setData('message', event.target.value)}
                                    className="field"
                                    placeholder={t('form.details_placeholder')}
                                />
                            </Field>

                            <Field label={`${t('form.document')} · ${t('form.optional')}`} error={form.errors.document} className="mt-5">
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                    onChange={(event) => selectDocument(event.target.files?.[0] ?? null)}
                                    className="mt-3 block w-full text-sm text-muted-copy file:mr-4 file:rounded-lg file:border-0 file:bg-navy file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-navy-light"
                                />
                            </Field>

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="mt-8 inline-flex items-center gap-2 bg-navy px-7 py-3.5 text-sm font-medium text-white transition hover:bg-navy-light disabled:opacity-60"
                            >
                                {form.processing ? t('form.submitting') : (content.submit_label || (locale === 'sw' ? 'Tuma Ombi' : 'Submit Request'))}{' '}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </form>
                    </MotionFade>
                </div>
            </section>

            <Footer />
        </div>
    );
}

function parseLines(value?: string) {
    return (value || '').split('\n').map((item) => item.trim()).filter(Boolean);
}

function parseCards(value?: string) {
    return parseLines(value).map((line) => {
        const [title, ...description] = line.split('|');
        return { title, desc: description.join('|') };
    });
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
