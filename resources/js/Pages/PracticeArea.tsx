import { Head, Link, usePage } from '@inertiajs/react';
import heroImg from '@/Assets/legal-office-hero.webp';
import { Footer } from '@/Components/Footer';
import { ArrowLeft, ArrowRight } from '@/Components/Icons';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { practiceAreas } from '@/Data/practiceAreas';
import { getServiceIcon } from '@/Data/serviceIcons';
import { localizedPath } from '@/Utils/locale';
import { useTranslations } from '@/Utils/translations';

type ServiceItem = {
    slug: string;
    icon?: string;
    title: string;
    description: string;
    detail: string;
    meta_description?: string | null;
};

type PageContent = { content?: Record<string, string> } | null;

export default function PracticeArea({ slug, service, pageContent = null }: { slug: string; service?: ServiceItem | null; pageContent?: PageContent }) {
    const fallbackArea = practiceAreas.find((item) => item.slug === slug) ?? practiceAreas[0];
    const area = service ?? fallbackArea;
    const Icon = service ? getServiceIcon(service.icon) : fallbackArea.icon;
    const { locale = 'en' } = usePage().props as unknown as { locale?: string };
    const sharedContent = pageContent?.content ?? {};
    const t = useTranslations();

    return (
        <div className="min-h-screen bg-white">
            <Head title={area.title}>
                <meta name="description" content={service?.meta_description || area.description} />
            </Head>
            <Navbar />

            <section className="relative overflow-hidden">
                <div className="absolute inset-0">
                    <img src={sharedContent.hero_image || heroImg} alt="" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/90 to-[#2b303a]/62" />
                </div>
 <div className="relative site-container py-24 lg:py-32">
                    <Link href={localizedPath('/services', locale)} className="inline-flex items-center gap-2 text-sm font-medium text-gold">
                        <ArrowLeft className="h-4 w-4" />
                        {t('common.back_services')}
                    </Link>
                    <div className="mt-10 max-w-3xl">
                        <span className="flex h-14 w-14 items-center justify-center bg-gold text-navy">
                            <Icon className="h-7 w-7" strokeWidth={1.5} />
                        </span>
                        <h1 className="mt-8 font-display text-4xl font-semibold text-white sm:text-5xl">
                            {area.title}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-white/70">{area.description}</p>
                    </div>
                </div>
            </section>

 <main className="site-container grid gap-12 py-20 lg:grid-cols-[1fr_360px] lg:py-28">
                <MotionFade>
                    <div className="flex items-center gap-3 text-gold">
                        <span className="h-px w-10 bg-gold" />
                        <span className="text-xs font-medium uppercase tracking-[0.3em]">{t('common.how_we_help')}</span>
                    </div>
                    <h2 className="mt-6 font-display text-3xl font-semibold text-navy">
                        {t('common.clear_execution')}
                    </h2>
                    <p className="mt-6 text-base leading-relaxed text-muted-copy">{area.detail}</p>
                    <p className="mt-4 text-base leading-relaxed text-muted-copy">
                        {t('common.service_detail')}
                    </p>
                </MotionFade>

                <MotionFade delay={0.1}>
                    <aside className="border border-black/5 bg-soft-gray p-8">
                        <h3 className="font-display text-xl font-semibold text-navy">{t('common.need_support')}</h3>
                        <p className="mt-4 text-sm leading-relaxed text-muted-copy">
                            {t('common.support_body')}
                        </p>
                        <a
                            href={localizedPath('/online-services', locale)}
                            className="mt-6 inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-navy-light"
                        >
                            {t('common.request_consultation')} <ArrowRight className="h-4 w-4" />
                        </a>
                    </aside>
                </MotionFade>
            </main>

            <Footer />
        </div>
    );
}
