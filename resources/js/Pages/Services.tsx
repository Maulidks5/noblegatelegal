import { Head, Link, usePage } from '@inertiajs/react';
import { Footer } from '@/Components/Footer';
import { ArrowRight } from '@/Components/Icons';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { getServiceIcon } from '@/Data/serviceIcons';
import { localizedPath } from '@/Utils/locale';
import type { ComponentType } from 'react';
import { useTranslations } from '@/Utils/translations';

type ServiceItem = {
    slug: string;
    icon?: string;
    title: string;
    description: string;
    detail?: string;
};

type PageContent = { title?: string; meta_description?: string; content?: Record<string, string> } | null;

export default function Services({ services = [], pageContent = null }: { services?: ServiceItem[]; pageContent?: PageContent }) {
    const items = services;
    const content = pageContent?.content ?? {};
    const t = useTranslations();
    const { locale = 'en' } = usePage().props as unknown as { locale?: string };

    return (
        <div className="min-h-screen bg-white">
            <Head title={pageContent?.title || 'Legal Services'}><meta name="description" content={pageContent?.meta_description || ''} /></Head>
            <Navbar />

            <section className="relative overflow-hidden bg-navy">
                <div className="absolute inset-0">
                    {content.hero_image && <img src={content.hero_image} alt="" className="h-full w-full object-cover opacity-90" />}
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/80 to-navy/20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
                </div>
 <div className="relative site-container py-24 lg:py-32">
                    <div className="max-w-3xl">
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.hero_eyebrow}</p>
                        <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                            {content.hero_title}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-white/70">
                            {content.hero_subtitle}
                        </p>
                    </div>
                </div>
            </section>

            <main className="site-container py-20 lg:py-28">
                <div className="flex flex-col gap-6 border-b border-navy/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('services.practice_eyebrow')}</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">{t('services.practice_title')}</h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-muted-copy">{t('services.practice_body')}</p>
                    </div>
                    <p className="text-sm font-semibold text-navy"><span className="font-display text-3xl text-gold">{items.length}</span> {t('services.practice_count')}</p>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    {items.length === 0 && <p className="col-span-full py-16 text-center text-muted-copy">{content.empty_message}</p>}
                    {items.map((area, index) => {
                        const Icon: ComponentType<{ className?: string; strokeWidth?: number }> =
                            typeof area.icon === 'string' ? getServiceIcon(area.icon) : area.icon ?? getServiceIcon('scale');

                        return (
                        <MotionFade key={area.slug}>
                            <Link
                                href={localizedPath(`/practice-areas/${area.slug}`, locale)}
                                className="group relative flex h-full flex-col overflow-hidden border border-navy/8 bg-white p-7 shadow-[0_18px_50px_-38px_rgba(10,35,66,0.4)] transition hover:-translate-y-0.5 hover:border-gold/60 md:p-8"
                            >
                                <span className="absolute right-6 top-5 font-display text-3xl text-navy/[0.07]">{String(index + 1).padStart(2, '0')}</span>
                                <div className="flex items-start gap-5">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/25 bg-soft-gray text-navy transition group-hover:border-gold group-hover:bg-navy group-hover:text-gold"><Icon className="h-5 w-5" strokeWidth={1.5} /></span>
                                    <div><h2 className="font-display text-xl font-semibold text-navy">{area.title}</h2><p className="mt-3 text-sm leading-7 text-muted-copy">{area.description}</p></div>
                                </div>
                                <span className="mt-7 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gold">
                                    {content.learn_more_label} <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                            </Link>
                        </MotionFade>
                        );
                    })}
                </div>
            </main>

            <Footer />
        </div>
    );
}
