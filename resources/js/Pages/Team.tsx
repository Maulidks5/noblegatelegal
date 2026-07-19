import { Head } from '@inertiajs/react';
import teamImg from '@/Assets/legal-team.webp';
import { Footer } from '@/Components/Footer';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { useTranslations } from '@/Utils/translations';

type TeamMember = {
    id?: number;
    name: string;
    role: string;
    focus: string;
    bio: string;
    credentials?: string | null;
    image?: string | null;
};

type PageContent = { title?: string; meta_description?: string; content?: Record<string, string> } | null;

export default function Team({ members = [], pageContent = null }: { members?: TeamMember[]; pageContent?: PageContent }) {
    const teamMembers = members;
    const content = pageContent?.content ?? {};
    const t = useTranslations();

    return (
        <div className="min-h-screen bg-white">
            <Head title={pageContent?.title || 'Team'}><meta name="description" content={pageContent?.meta_description || ''} /></Head>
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

            <main>
                <section className="site-container py-20 lg:py-28">
                <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
                    <MotionFade>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.intro_eyebrow}</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">{content.intro_title}</h2>
                        <p className="mt-6 text-base leading-relaxed text-muted-copy">
                            {content.intro_body}
                        </p>
                    </MotionFade>

                    <MotionFade delay={0.1} className="relative border border-black/5 bg-white p-2 shadow-[0_24px_70px_-42px_rgba(10,35,66,0.55)]">
                        <img loading="lazy" decoding="async" src={content.section_image || teamImg} alt="Noblegate Legal professionals" className="h-[340px] w-full object-cover lg:h-[430px]" />
                        <span className="absolute bottom-7 left-7 border-l-2 border-gold bg-navy/92 px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white">
                            {t('team.image_label')}
                        </span>
                    </MotionFade>
                </div>
                </section>

                <section className="border-y border-navy/5 bg-soft-gray py-20 lg:py-24">
                <div className="site-container">
                    <div className="flex flex-col gap-6 border-b border-navy/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t('team.directory_eyebrow')}</p>
                            <h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">{t('team.directory_title')}</h2>
                            <p className="mt-5 text-sm leading-7 text-muted-copy">{t('team.directory_body')}</p>
                        </div>
                        {teamMembers.length > 0 && <p className="shrink-0 text-sm font-semibold text-navy"><span className="font-display text-3xl text-gold">{teamMembers.length}</span> {t('team.professionals')}</p>}
                    </div>

                {teamMembers.length > 0 ? <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {teamMembers.map((person, index) => (
                        <MotionFade key={person.id ?? `${person.role}-${index}`}>
                            <article className="group h-full overflow-hidden border border-navy/8 bg-white shadow-[0_18px_50px_-36px_rgba(10,35,66,0.45)] transition hover:-translate-y-0.5 hover:border-gold/55">
                                <div className="relative h-80 overflow-hidden bg-navy">
                                    {person.image && <img loading="lazy" decoding="async" src={person.image} alt={person.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />}
                                    {!person.image && (
                                        <div className="flex h-full items-center justify-center bg-navy font-display text-5xl font-semibold text-gold">
                                            {person.name
                                                .split(' ')
                                                .slice(0, 2)
                                                .map((item) => item[0])
                                                .join('')}
                                        </div>
                                    )}
                                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/70 to-transparent" />
                                </div>
                                <div className="border-t-2 border-gold p-6 md:p-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{person.role}</p>
                                    <h3 className="mt-3 font-display text-xl font-semibold text-navy">{person.name}</h3>
                                    {person.focus && <p className="mt-4 border-l border-gold/60 pl-3 text-sm font-medium leading-relaxed text-navy">{person.focus}</p>}
                                    {person.bio && <p className="mt-4 text-sm leading-7 text-muted-copy">{person.bio}</p>}
                                    {person.credentials && (
                                        <div className="mt-5 border-t border-navy/8 pt-4">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-copy">{t('team.credentials')}</p>
                                            <p className="mt-2 text-xs font-semibold leading-relaxed text-navy">{person.credentials}</p>
                                        </div>
                                    )}
                                </div>
                            </article>
                        </MotionFade>
                    ))}
                </div> : <div className="mt-10 border border-navy/8 bg-white px-8 py-12 text-center text-muted-copy">{content.empty_message}</div>}
                </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
