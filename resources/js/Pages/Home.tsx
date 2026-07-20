import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    HeartHandshake,
    Lock,
    ShieldCheck,
} from '@/Components/Icons';
import heroImg from '@/Assets/legal-office-hero.webp';
import leadershipImg from '@/Assets/noblegate-office-work.webp';
import { Footer } from '@/Components/Footer';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { getServiceIcon } from '@/Data/serviceIcons';
import { localizedPath } from '@/Utils/locale';
import { useTranslations } from '@/Utils/translations';

const trustIcons = [ShieldCheck, Lock, BadgeCheck, HeartHandshake];

type PageContent = {
    title?: string;
    meta_description?: string;
    content?: Record<string, string>;
} | null;

type FeaturedService = { slug: string; icon: string; title: string };
type FeaturedInsight = { slug: string; title: string; excerpt?: string; cover_image?: string; category?: string; published_at?: string };

export default function Home({ pageContent = null, featuredServices = [], featuredInsights = [] }: { pageContent?: PageContent; featuredServices?: FeaturedService[]; featuredInsights?: FeaturedInsight[] }) {
    const content = pageContent?.content ?? {};
    const t = useTranslations();
    const trust = parseLines(content.trust_labels).map((label, index) => ({ icon: trustIcons[index % trustIcons.length], label }));
    const { locale = 'en' } = usePage().props as unknown as { locale?: string };

    return (
        <div className="min-h-screen bg-white">
            <Head>
                <title>{pageContent?.title || 'Noblegate Legal'}</title>
                <meta
                    name="description"
                    content={pageContent?.meta_description || 'Noblegate Legal is a modern, dynamic and client-focused law firm based in Zanzibar, Tanzania.'}
                />
            </Head>

            <Navbar />

            <section className="relative overflow-hidden bg-navy">
                <div className="absolute inset-0">
                    <img src={content.hero_image || heroImg} alt="" className="h-full w-full scale-[1.01] object-cover object-[62%_center] opacity-95 sm:object-center" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/78 to-navy/10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/38 via-transparent to-navy/8" />
                    <div className="absolute inset-y-0 left-0 w-[58%] bg-gradient-to-r from-navy/36 to-transparent" />
                </div>
                <div className="relative site-container flex min-h-[520px] flex-col justify-center py-14 sm:min-h-[660px] sm:py-20 lg:min-h-[680px] lg:py-24">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 border-l-2 border-gold bg-white/8 px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5 text-gold backdrop-blur-sm">
                            <span className="h-px w-6 bg-gold sm:w-10" />
                            <span className="text-[.62rem] font-medium uppercase tracking-[0.22em] sm:text-xs sm:tracking-[0.3em]">{content.hero_eyebrow || 'Zanzibar - Tanzania Law Firm'}</span>
                        </div>
                        <h1 className="mt-5 max-w-3xl font-display text-[2.15rem] font-semibold leading-[1.06] text-white sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
                            {content.hero_title || 'Trusted legal counsel for business, investment and dispute resolution.'}
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-6 sm:mt-6 sm:text-lg sm:leading-relaxed text-white/78">
                            {content.hero_subtitle || 'Noblegate Legal provides practical, confidential and result-oriented legal services for individuals, businesses, investors and corporate entities across Zanzibar and Tanzania.'}
                        </p>
                        <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                            <Link
                                href={localizedPath('/online-services', locale)}
                                className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-xs sm:px-7 sm:py-4 sm:text-sm font-semibold text-navy shadow-[0_14px_35px_-18px_rgba(185,146,94,0.8)] transition hover:bg-gold-light"
                            >
                                {content.primary_cta_label || 'Book a Confidential Consultation'} <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href={localizedPath('/services', locale)}
                                className="inline-flex items-center justify-center gap-2 border border-white/35 bg-navy/20 px-5 py-3 text-xs sm:px-7 sm:py-4 sm:text-sm font-semibold text-white backdrop-blur-sm transition hover:border-gold hover:text-gold"
                            >
                                {content.secondary_cta_label || 'Explore Our Services'}
                            </Link>
                        </div>
                        <div className="mt-6 flex items-center gap-3 border-t border-white/18 pt-4 sm:mt-9 sm:gap-4 sm:pt-5">
                            <span className="flex h-8 w-8 shrink-0 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-gold/55 text-gold">
                                <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                            </span>
                            <p className="text-[.62rem] font-semibold uppercase leading-relaxed tracking-[0.12em] sm:text-xs sm:tracking-[0.16em] text-white/70">
                                {content.hero_trust_line || 'Zanzibar, Tanzania • Confidential consultations'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-black/5 bg-soft-gray">
 <div className="site-container grid grid-cols-2 gap-4 py-10 sm:grid-cols-4 ">
                    {trust.map((item, index) => (
                        <MotionFade
                            key={item.label}
                            delay={index * 0.05}
                            className="flex items-center gap-3 rounded-xl border border-gold/20 bg-white p-4 shadow-[0_16px_42px_-34px_rgba(10,35,66,0.55)] transition hover:-translate-y-0.5 hover:border-gold/45"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-soft-gray text-navy">
                                <item.icon className="h-5 w-5" strokeWidth={1.5} />
                            </span>
                            <span className="text-sm font-semibold tracking-wide text-navy">{item.label}</span>
                        </MotionFade>
                    ))}
                </div>
            </section>

            <section className="border-t border-black/5 bg-white py-20 lg:py-28">
 <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center ">
                    <MotionFade className="relative">
                        <div className="absolute -left-5 -top-5 hidden h-28 w-28 border-l-2 border-t-2 border-gold lg:block" />
                        <div className="relative overflow-hidden bg-soft-gray shadow-[0_24px_70px_-42px_rgba(10,35,66,0.55)]">
                            <img
                                loading="lazy"
                                decoding="async"
                                src={content.section_image || leadershipImg}
                                alt="Noblegate Legal office leadership"
                                className="h-[420px] w-full object-cover sm:h-[520px]"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/88 to-transparent p-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{content.leadership_image_label}</p>
                                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{t('home.leadership_name')}</h3>
                                <p className="mt-1 text-sm text-white/72">{t('home.professional_guidance')}</p>
                            </div>
                        </div>
                    </MotionFade>

                    <MotionFade delay={0.1}>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.leadership_eyebrow}</p>
                        <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold text-navy sm:text-4xl">
                            {content.leadership_title || 'Legal guidance led by professionalism, confidentiality and practical judgment.'}
                        </h2>
                        <blockquote className="mt-7 border-l-2 border-gold pl-6 font-display text-2xl leading-relaxed text-navy">
                            “{content.leadership_quote || 'Our focus is to provide practical, confidential and result-oriented legal support that protects our clients’ interests and supports their personal and business objectives.'}”
                        </blockquote>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href={localizedPath('/team', locale)}
                                className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-navy-light"
                            >
                                {content.team_cta_label} <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href={localizedPath('/online-services', locale)}
                                className="inline-flex items-center gap-2 border border-black/10 px-6 py-3 text-sm font-medium text-navy transition hover:border-gold hover:text-gold"
                            >
                                {content.consultation_cta_label}
                            </Link>
                        </div>
                    </MotionFade>
                </div>
            </section>

            <section className="bg-soft-gray py-20 lg:py-24">
 <div className="site-container ">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <MotionFade className="max-w-2xl">
                            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.services_eyebrow}</p>
                            <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">
                                {content.services_title}
                            </h2>
                        </MotionFade>
                        <Link href={localizedPath('/services', locale)} className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-navy-light">
                            {content.services_cta_label} <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {featuredServices.map((area) => {
                            const Icon = getServiceIcon(area.icon);
                            return (
                            <Link key={area.slug} href={localizedPath(`/practice-areas/${area.slug}`, locale)} className="border border-black/5 bg-white p-6 transition hover:-translate-y-0.5 hover:border-gold/60">
                                <span className="flex h-11 w-11 items-center justify-center border border-gold/25 bg-soft-gray text-navy">
                                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                                </span>
                                <h3 className="mt-5 font-display text-lg font-semibold text-navy">{area.title}</h3>
                            </Link>);
                        })}
                    </div>
                </div>
            </section>

            {featuredInsights.length > 0 && (
                <section className="border-t border-black/5 bg-white py-20 lg:py-24">
                    <div className="site-container">
                        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                            <div className="max-w-2xl">
                                <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{locale === 'sw' ? 'Elimu ya Sheria' : 'Legal Insights'}</p>
                                <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">{locale === 'sw' ? 'Maarifa ya vitendo kwa maamuzi yenye ufahamu.' : 'Practical knowledge for informed decisions.'}</h2>
                            </div>
                            <Link href={localizedPath('/legal-insights', locale)} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">{locale === 'sw' ? 'Angalia masomo yote' : 'View all insights'} <ArrowRight className="h-4 w-4" /></Link>
                        </div>
                        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
                            {featuredInsights.map((insight) => (
                                <Link key={insight.slug} href={localizedPath(`/legal-insights/${insight.slug}`, locale)} className="group min-w-full snap-center overflow-hidden border border-navy/10 bg-white shadow-[0_18px_50px_-38px_rgba(10,35,66,.5)] md:min-w-0">
                                    {insight.cover_image ? <img loading="lazy" decoding="async" src={insight.cover_image} alt="" className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.02]" /> : <div className="h-2 bg-gold" />}
                                    <div className="p-6"><p className="text-[.65rem] font-semibold uppercase tracking-[.16em] text-gold">{insight.category} · {insight.published_at}</p><h3 className="mt-3 font-display text-xl font-semibold text-navy group-hover:text-gold">{insight.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-copy">{insight.excerpt}</p></div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer />
        </div>
    );
}

function parseLines(value?: string) {
    return (value || '').split('\n').map((item) => item.trim()).filter(Boolean);
}
