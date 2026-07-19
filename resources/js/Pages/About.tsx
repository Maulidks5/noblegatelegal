import { Head, Link, usePage } from '@inertiajs/react';
import heroImg from '@/Assets/legal-office-hero.webp';
import officeImg from '@/Assets/zanzibar-office.webp';
import { Footer } from '@/Components/Footer';
import { ArrowRight } from '@/Components/Icons';
import { MotionFade } from '@/Components/MotionFade';
import { Navbar } from '@/Components/Navbar';
import { localizedPath } from '@/Utils/locale';
import { useTranslations } from '@/Utils/translations';

type PageContent = { title?:string; meta_description?:string; content?:Record<string,string> } | null;

export default function About({pageContent=null}:{pageContent?:PageContent}) {
    const content=pageContent?.content??{};
    const t=useTranslations();
    const values=parseCards(content.values);
    const {locale='en'}=usePage().props as unknown as {locale?:string};
    const sw=locale==='sw';
    const missionVision=[
        {number:'01',title:t('about.mission'),desc:content.mission||'To provide exceptional, practical and client-centered legal services through professionalism, integrity and innovative solutions.'},
        {number:'02',title:t('about.vision'),desc:content.vision||'To be a leading and trusted law firm in Zanzibar and beyond, recognized for excellence in legal practice.'},
    ];

    return <div className="min-h-screen bg-white">
        <Head title={pageContent?.title||'About Noblegate Legal'}><meta name="description" content={pageContent?.meta_description||'A modern legal office built on trust, clarity and effective representation.'}/></Head>
        <Navbar/>

        <section className="relative overflow-hidden bg-navy">
            <div className="absolute inset-0"><img src={content.hero_image||heroImg} alt="" className="h-full w-full object-cover opacity-90"/><div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/82 to-navy/20"/><div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent"/></div>
            <div className="relative site-container py-24 lg:py-32"><div className="max-w-3xl"><p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.hero_eyebrow||'About the Firm'}</p><h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">{content.hero_title||'A modern legal office built on trust, clarity and effective representation.'}</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/72">{content.hero_subtitle||'Noblegate Legal is a modern, dynamic and client-focused law firm based in Zanzibar, Tanzania.'}</p></div></div>
        </section>

        <main>
            <section className="site-container grid gap-12 py-20 lg:grid-cols-[1fr_.95fr] lg:items-center lg:py-28">
                <MotionFade><p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{content.office_eyebrow}</p><h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">{content.intro_title||'Comprehensive legal services for local and international clients.'}</h2><div className="mt-7 space-y-5 text-base leading-8 text-muted-copy"><p>{content.intro_body||'The firm serves individuals, businesses, investors and corporate entities with practical, result-oriented legal solutions tailored to each client’s specific needs.'}</p>{content.office_extra_body&&<p>{content.office_extra_body}</p>}</div></MotionFade>
                <MotionFade delay={.1} className="relative"><div className="absolute -left-4 -top-4 hidden h-24 w-24 border-l-2 border-t-2 border-gold lg:block"/><div className="relative overflow-hidden shadow-[0_28px_70px_-42px_rgba(10,35,66,.6)]"><img src={content.section_image||officeImg} alt="Noblegate Legal office in Zanzibar" className="h-[420px] w-full object-cover sm:h-[500px]"/><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-6"><p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">Paje & Jumbi-Makontena</p><p className="mt-2 font-display text-xl font-semibold text-white">Zanzibar, Tanzania</p></div></div></MotionFade>
            </section>

            <section className="bg-navy py-20 text-white lg:py-24"><div className="site-container"><div className="max-w-2xl"><p className="text-xs font-medium uppercase tracking-[.3em] text-gold">{sw?'Mwelekeo Wetu':'Our Direction'}</p><h2 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">{sw?'Msingi wa huduma na malengo yetu.':'The purpose and ambition behind our work.'}</h2></div><div className="mt-12 grid gap-px bg-white/10 lg:grid-cols-2">{missionVision.map(item=><MotionFade key={item.title} className="bg-navy p-8 lg:p-10"><span className="font-display text-sm text-gold">{item.number}</span><h3 className="mt-5 font-display text-2xl font-semibold text-white">{item.title}</h3><p className="mt-5 text-sm leading-7 text-white/68">{item.desc}</p></MotionFade>)}</div></div></section>

            {values.length>0&&<section className="bg-soft-gray py-20 lg:py-24"><div className="site-container"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-medium uppercase tracking-[.3em] text-gold">{sw?'Kanuni Zetu':'Our Principles'}</p><h2 className="mt-5 font-display text-3xl font-semibold text-navy sm:text-4xl">{sw?'Maadili yanayoongoza kazi yetu.':'Values that guide every engagement.'}</h2></div><div className="mt-12 grid gap-6 md:grid-cols-3">{values.map((item,index)=><MotionFade key={item.title} delay={index*.05}><div className="h-full border border-navy/8 bg-white p-8 shadow-[0_20px_55px_-44px_rgba(10,35,66,.5)]"><span className="text-xs font-semibold text-gold">0{index+1}</span><h3 className="mt-5 font-display text-2xl font-semibold text-navy">{item.title}</h3><p className="mt-4 text-sm leading-7 text-muted-copy">{item.desc}</p></div></MotionFade>)}</div></div></section>}

            <section className="border-t border-black/5 bg-white py-16 lg:py-20"><div className="site-container flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-2xl"><p className="text-xs font-medium uppercase tracking-[.3em] text-gold">{content.team_eyebrow}</p><h2 className="mt-4 font-display text-3xl font-semibold text-navy">{content.team_title}</h2><p className="mt-4 text-sm leading-7 text-muted-copy">{t('about.team_body')}</p></div><Link href={localizedPath('/team',locale)} className="inline-flex shrink-0 items-center gap-2 self-start bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy lg:self-auto">{content.team_cta_label} <ArrowRight className="h-4 w-4"/></Link></div></section>
        </main>
        <Footer/>
    </div>;
}

function parseCards(value?:string){return (value||'').split('\n').filter(Boolean).map(line=>{const [title,...description]=line.split('|');return {title,desc:description.join('|')}})}
