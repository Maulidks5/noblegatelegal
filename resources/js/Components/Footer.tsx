import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Lock, Mail, MapPin, Phone } from '@/Components/Icons';
import logo from '@/Assets/noblegate-logo.webp';
import { localizedPath } from '@/Utils/locale';
import { FloatingActions } from '@/Components/FloatingActions';
import { useTranslations } from '@/Utils/translations';

export function Footer() {
    const t = useTranslations();
    const { locale = 'en', siteSettings = {} } = usePage().props as unknown as { locale?: string; siteSettings?: Record<string, string> };
    const sw = locale === 'sw';
    const phone = siteSettings.office_phone && !siteSettings.office_phone.includes('000 000 000') ? siteSettings.office_phone : '';
    const socialLinks = [['Facebook',siteSettings.facebook_url],['LinkedIn',siteSettings.linkedin_url],['Instagram',siteSettings.instagram_url]].filter((item):item is [string,string]=>Boolean(item[1]));
    const firmLinks = [
        [t('nav.about'),'/about'], [t('nav.team'),'/team'], [t('nav.insights'),'/legal-insights'], [t('nav.contact'),'/contact'],
    ];
    const serviceLinks = [
        [t('nav.services'),'/services'], [t('nav.investment'),'/investment-advisory'], [t('nav.online'),'/online-services'],
    ];

    return <>
        <FloatingActions />
        <footer className="relative overflow-hidden bg-navy text-white">
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-gold/10" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-gold/10" />

            <div className="border-b border-white/10 bg-white/[0.035]">
                <div className="site-container flex flex-col gap-6 py-9 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{sw?'Ushauri wa Siri':'Confidential Consultation'}</p>
                        <h2 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl">{sw?'Unahitaji mwongozo wa kisheria unaoeleweka?':'Need clear, practical legal direction?'}</h2>
                    </div>
                    <Link href={localizedPath('/online-services',locale)} className="inline-flex shrink-0 items-center justify-center gap-3 self-start border border-gold bg-gold px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-gold-light lg:self-auto">{t('common.request_consultation')} <ArrowRight className="h-4 w-4" /></Link>
                </div>
            </div>

            <div className="site-container grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_.75fr_.85fr_1fr] lg:gap-10 lg:py-16">
                <div>
                    <Link href={localizedPath('/',locale)} className="inline-flex rounded-xl bg-white/95 p-3 shadow-[0_20px_55px_-36px_rgba(0,0,0,.8)]"><img src={siteSettings.logo_url||logo} alt="Noblegate Legal" className="h-16 w-56 object-contain" /></Link>
                    <p className="mt-6 max-w-sm text-sm leading-7 text-white/62">{siteSettings.footer_summary||'A modern, dynamic and client-focused law firm serving individuals, businesses, investors and corporate clients across Zanzibar and Tanzania.'}</p>
                    {socialLinks.length>0&&<div className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">{socialLinks.map(([label,url])=>{const Icon=socialIcons[label];return <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy"><Icon className="h-[18px] w-[18px]"/></a>})}</div>}
                </div>

                <FooterColumn title={sw?'Kampuni':'The Firm'} links={firmLinks} locale={locale} />
                <FooterColumn title={sw?'Utaalamu':'Expertise'} links={serviceLinks} locale={locale} />

                <div>
                    <FooterHeading>{t('footer.office')}</FooterHeading>
                    <div className="mt-6 space-y-5 text-sm text-white/66">
                        <div className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5}/><span className="leading-6">{siteSettings.office_address||'Zanzibar, Tanzania'}</span></div>
                        <a href={`mailto:${siteSettings.office_email||'info@noblegatelegal.com'}`} className="flex gap-3 transition hover:text-gold"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5}/><span className="break-all leading-6">{siteSettings.office_email||'info@noblegatelegal.com'}</span></a>
                        {phone&&<a href={`tel:${phone.replace(/\s/g,'')}`} className="flex gap-3 transition hover:text-gold"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5}/><span>{phone}</span></a>}
                        {siteSettings.business_hours&&<div className="border-l border-gold/50 pl-4"><p className="text-xs font-semibold uppercase tracking-widest text-gold">{sw?'Saa za Kazi':'Office Hours'}</p><p className="mt-2 leading-6">{siteSettings.business_hours}</p></div>}
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="site-container flex flex-col gap-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} Noblegate Legal. {t('footer.rights')}</p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                        <span>Zanzibar, Tanzania</span>
                        <span className="hidden h-3 w-px bg-white/15 sm:block" />
                        <span>Developed by <a href="https://www.myt.co.tz" target="_blank" rel="noopener noreferrer" className="font-medium text-white/65 transition hover:text-gold">Mwambao Youth Technology</a></span>
                        <a href="/admin/login" target="_blank" rel="noopener noreferrer" aria-label={t('footer.portal')} title={t('footer.portal')} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/45 transition hover:border-gold/60 hover:text-gold"><Lock className="h-4 w-4" strokeWidth={1.6}/></a>
                    </div>
                </div>
            </div>
        </footer>
    </>;
}

function FooterHeading({children}:{children:React.ReactNode}) { return <h3 className="font-display text-lg font-semibold text-white"><span className="border-b border-gold/70 pb-2">{children}</span></h3>; }
function FooterColumn({title,links,locale}:{title:string;links:string[][];locale:string}) { return <div><FooterHeading>{title}</FooterHeading><nav className="mt-6 grid gap-3.5">{links.map(([label,href])=><Link key={href} href={localizedPath(href,locale)} className="group inline-flex items-center gap-2 text-sm text-white/62 transition hover:text-gold"><span className="h-px w-3 bg-gold/45 transition-all group-hover:w-5 group-hover:bg-gold"/>{label}</Link>)}</nav></div>; }

type SocialIconProps = { className?: string };
const socialIcons:Record<string,(props:SocialIconProps)=>React.ReactNode> = { Facebook:FacebookIcon, LinkedIn:LinkedInIcon, Instagram:InstagramIcon };
function FacebookIcon({className}:SocialIconProps){return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-8h2.8l.4-3.1h-3.2V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.2v2.2H8V13h2.5v8h3.1Z"/></svg>}
function LinkedInIcon({className}:SocialIconProps){return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 8.2H3.4V21h3.1V8.2ZM5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8.3 5.2h-3V21h3v-6.3c0-1.7.4-3.3 2.5-3.3s2.1 1.9 2.1 3.4V21H21v-7c0-3.5-.8-6.1-4.8-6.1-1.9 0-3.2 1-3.7 2h-.1l-.1-1.7Z"/></svg>}
function InstagramIcon({className}:SocialIconProps){return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none"/></svg>}
