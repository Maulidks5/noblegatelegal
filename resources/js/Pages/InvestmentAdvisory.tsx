import { Head } from '@inertiajs/react';
import heroImg from '@/Assets/legal-office-hero.webp';
import advisoryImg from '@/Assets/legal-advisory-meeting.webp';
import { Footer } from '@/Components/Footer';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { useTranslations } from '@/Utils/translations';

type PageContent = {
    title?: string;
    meta_description?: string;
    content?: Record<string, string>;
} | null;

export default function InvestmentAdvisory({ pageContent = null }: { pageContent?: PageContent }) {
    const content = pageContent?.content ?? {};
    const advisory = parseCards(content.feature_cards);
    const t = useTranslations();

    return (
        <div className="min-h-screen bg-white">
            <Head title={pageContent?.title || 'Investment Advisory'}>
                <meta name="description" content={pageContent?.meta_description || 'Legal guidance for confident investment and business decisions.'} />
            </Head>
            <Navbar />

            <section className="relative overflow-hidden bg-navy">
                <div className="absolute inset-0">
                    <img src={content.hero_image || heroImg} alt="" className="h-full w-full object-cover opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/82 to-navy/25" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
                </div>
                <div className="relative site-container py-24 lg:py-32">
                    <div className="max-w-3xl">
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.hero_eyebrow || 'Investment Advisory'}</p>
                        <h1 className="mt-6 font-display text-4xl font-semibold text-white sm:text-5xl">
                            {content.hero_title || 'Legal guidance for confident investment and business decisions.'}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-white/70">
                            {content.hero_subtitle || 'Noblegate Legal supports investors and business decision-makers with practical legal advice before opportunities become risks.'}
                        </p>
                    </div>
                </div>
            </section>

            <main>
                <section className="site-container py-20 lg:py-28">
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                    <MotionFade>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.intro_eyebrow || 'Strategic Support'}</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">
                            {content.intro_title || 'Built for investors entering, operating or expanding in Zanzibar and Tanzania.'}
                        </h2>
                        <p className="mt-6 text-base leading-relaxed text-muted-copy">
                            {content.intro_body || 'Investment matters require more than paperwork. They require clear legal structure, regulatory awareness and careful risk management.'}
                        </p>
                    </MotionFade>
                    <MotionFade delay={0.1} className="relative border border-black/5 bg-white p-2 shadow-[0_24px_70px_-42px_rgba(10,35,66,0.55)]">
                        <img
                            loading="lazy"
                            decoding="async"
                            src={content.section_image || advisoryImg}
                            alt="Legal investment advisory consultation"
                            className="h-[340px] w-full object-cover lg:h-[430px]"
                        />
                        <span className="absolute bottom-7 left-7 border-l-2 border-gold bg-navy/92 px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white">
                            {t('investment.image_label')}
                        </span>
                    </MotionFade>
                </div>
                </section>

                <section className="border-y border-navy/5 bg-soft-gray py-20 lg:py-24">
                    <div className="site-container">
                        <div className="max-w-2xl">
                            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('investment.capabilities_eyebrow')}</p>
                            <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">{t('investment.capabilities_title')}</h2>
                            <p className="mt-5 text-sm leading-7 text-muted-copy">{t('investment.capabilities_body')}</p>
                        </div>

                        <div className="mt-10 grid gap-5 md:grid-cols-2">
                            {advisory.map((item, index) => (
                                <MotionFade key={item.title} delay={(index % 2) * 0.06}>
                                    <article className="group relative h-full overflow-hidden border border-navy/8 bg-white p-7 shadow-[0_18px_50px_-40px_rgba(10,35,66,0.45)] transition hover:-translate-y-0.5 hover:border-gold/60 md:p-8">
                                        <span className="absolute right-6 top-5 font-display text-4xl text-navy/[0.06]">{String(index + 1).padStart(2, '0')}</span>
                                        <div className="mb-6 h-px w-10 bg-gold transition-all group-hover:w-16" />
                                        <h3 className="pr-12 font-display text-xl font-semibold text-navy">{item.title}</h3>
                                        <p className="mt-4 text-sm leading-7 text-muted-copy">{item.desc}</p>
                                    </article>
                                </MotionFade>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

function parseCards(value?: string) {
    return (value || '').split('\n').filter(Boolean).map((line) => {
        const [title, ...description] = line.split('|');
        return { title, desc: description.join('|') };
    });
}
