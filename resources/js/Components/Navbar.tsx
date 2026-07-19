import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Menu, X } from '@/Components/Icons';
import logo from '@/Assets/noblegate-logo.webp';
import { localizedPath, switchLocalePath } from '@/Utils/locale';
import { useTranslations } from '@/Utils/translations';

export function Navbar() {
    const t = useTranslations();
    const [open, setOpen] = useState(false);
    const { locale = 'en', url, siteSettings = {} } = usePage().props as unknown as { locale?: string; url?: string; siteSettings?: Record<string, string> };
    const pageUrl = usePage().url;
    const currentPath = (pageUrl || url || '/').split('?')[0].replace(/^\/(en|sw)(?=\/|$)/, '') || '/';
    const isActive = (href: string) => href === '/' ? currentPath === '/' : currentPath === href || currentPath.startsWith(`${href}/`);
    const expertiseActive = isActive('/services') || isActive('/investment-advisory') || isActive('/practice-areas');
    const links = [
        { label: t('nav.home'), href: '/' },
        { label: t('nav.about'), href: '/about' },
        { label: t('nav.insights'), href: '/legal-insights' },
        { label: t('nav.team'), href: '/team' },
        { label: t('nav.contact'), href: '/contact' },
    ];
    const expertiseLinks = [
        { label: t('nav.services'), description: t('nav.services_desc'), href: '/services' },
        { label: t('nav.investment'), description: t('nav.investment_desc'), href: '/investment-advisory' },
    ];

    return <header className="sticky top-0 z-50 w-full border-b border-navy/10 bg-white/96 shadow-[0_8px_30px_rgba(10,35,66,0.05)] backdrop-blur-md">
        <div className="h-1 w-full bg-gradient-to-r from-navy via-gold to-navy" />
        <div className="site-container flex min-h-20 items-center justify-between gap-5 py-2.5 xl:min-h-24">
            <Link href={localizedPath('/', locale)} className="flex shrink-0 items-center" aria-label="Noblegate Legal">
                <span className="flex h-14 w-48 items-center overflow-hidden sm:w-52 xl:h-16 xl:w-56"><img src={siteSettings.logo_url || logo} alt="Noblegate Legal" className="h-full w-full object-contain" /></span>
            </Link>

            <nav className="hidden items-stretch self-stretch xl:flex" aria-label={t('nav.main_menu')}>
                {links.slice(0, 2).map(link => <DesktopLink key={link.href} link={link} locale={locale} active={isActive(link.href)} />)}
                <div className="group relative flex items-stretch">
                    <button type="button" aria-haspopup="true" className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 text-sm font-semibold tracking-[0.01em] transition-colors 2xl:px-4 ${expertiseActive ? 'text-navy' : 'text-navy/70 group-hover:text-navy'}`}>
                        {t('nav.expertise')} <span className="text-gold transition-transform group-hover:rotate-180" aria-hidden="true">⌄</span>
                        <span className={`absolute inset-x-3 bottom-3 h-0.5 bg-gold transition-transform 2xl:inset-x-4 ${expertiseActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                    </button>
                    <div className="invisible absolute left-1/2 top-[calc(100%-8px)] w-80 -translate-x-1/2 translate-y-2 border-t-2 border-gold bg-white p-2 opacity-0 shadow-[0_24px_60px_-28px_rgba(10,35,66,.45)] transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                        {expertiseLinks.map(link => <Link key={link.href} href={localizedPath(link.href, locale)} className={`block border-b border-navy/8 px-5 py-4 last:border-0 ${isActive(link.href) ? 'bg-soft-gray' : 'hover:bg-soft-gray'}`}><span className="block font-display text-lg font-semibold text-navy">{link.label}</span><span className="mt-1 block text-xs leading-relaxed text-muted-copy">{link.description}</span></Link>)}
                    </div>
                </div>
                {links.slice(2).map(link => <DesktopLink key={link.href} link={link} locale={locale} active={isActive(link.href)} />)}
            </nav>

            <Link href={localizedPath('/online-services', locale)} aria-current={isActive('/online-services') ? 'page' : undefined} className="hidden shrink-0 items-center whitespace-nowrap border border-navy bg-navy px-4 py-3 text-sm font-semibold tracking-[0.01em] text-white shadow-sm transition hover:border-gold hover:bg-gold xl:inline-flex 2xl:px-5">{t('common.request_consultation')}</Link>
            <div className="hidden shrink-0 items-center rounded-full border border-navy/12 bg-soft-gray p-1 xl:flex" aria-label={t('nav.language')}>{(['en','sw'] as const).map(item => <Link key={item} href={switchLocalePath(pageUrl || url || '/', item)} aria-current={locale===item?'true':undefined} title={item==='en'?'English':'Kiswahili'} className={`flex h-8 min-w-9 items-center justify-center rounded-full px-2 text-[0.65rem] font-bold uppercase tracking-[0.08em] transition ${locale === item ? 'bg-navy text-white shadow-sm' : 'text-navy/55 hover:bg-white hover:text-navy'}`}>{item}</Link>)}</div>
            <button type="button" onClick={() => setOpen(value => !value)} className="flex h-11 w-11 items-center justify-center border border-navy/15 text-navy transition hover:border-gold hover:text-gold xl:hidden" aria-label={open ? t('nav.close_menu') : t('nav.open_menu')} aria-expanded={open}>{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>

        {open && <div className="border-t border-navy/10 bg-white shadow-xl xl:hidden"><div className="site-container flex flex-col py-4">
            {links.slice(0,2).map(link => <MobileLink key={link.href} link={link} locale={locale} active={isActive(link.href)} close={() => setOpen(false)} />)}
            <div className="border-b border-navy/8 py-3"><p className="text-xs font-semibold tracking-[0.03em] text-navy/45">{t('nav.expertise')}</p><div className="mt-2 border-l-2 border-gold pl-4">{expertiseLinks.map(link => <Link key={link.href} href={localizedPath(link.href, locale)} onClick={() => setOpen(false)} className={`flex items-center justify-between py-2.5 text-sm ${isActive(link.href) ? 'font-semibold text-gold' : 'text-navy'}`}>{link.label}<span aria-hidden="true">›</span></Link>)}</div></div>
            {links.slice(2).map(link => <MobileLink key={link.href} link={link} locale={locale} active={isActive(link.href)} close={() => setOpen(false)} />)}
            <Link href={localizedPath('/online-services', locale)} onClick={() => setOpen(false)} className="mt-5 inline-flex justify-center bg-navy px-5 py-3.5 text-sm font-semibold tracking-[0.01em] text-white">{t('common.request_consultation')}</Link>
            <div className="mt-4 border-t border-navy/10 pt-4"><span className="text-xs font-semibold text-navy/50">{t('nav.language')}</span><div className="mt-2 grid grid-cols-2 rounded-xl border border-navy/10 bg-soft-gray p-1">{(['en','sw'] as const).map(item => <Link key={item} href={switchLocalePath(pageUrl || url || '/', item)} onClick={() => setOpen(false)} className={`rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition ${locale === item ? 'bg-navy text-white shadow-sm' : 'text-navy hover:bg-white'}`}>{item==='en'?'English':'Kiswahili'}</Link>)}</div></div>
        </div></div>}
    </header>;
}

function DesktopLink({link,locale,active}:{link:{label:string;href:string};locale:string;active:boolean}) { return <Link href={localizedPath(link.href,locale)} aria-current={active?'page':undefined} className={`group relative flex items-center whitespace-nowrap px-3 text-sm font-semibold tracking-[0.01em] transition-colors 2xl:px-4 ${active?'text-navy':'text-navy/70 hover:text-navy'}`}>{link.label}<span className={`absolute inset-x-3 bottom-3 h-0.5 origin-left bg-gold transition-transform duration-300 2xl:inset-x-4 ${active?'scale-x-100':'scale-x-0 group-hover:scale-x-100'}`}/></Link> }
function MobileLink({link,locale,active,close}:{link:{label:string;href:string};locale:string;active:boolean;close:()=>void}) { return <Link href={localizedPath(link.href,locale)} onClick={close} aria-current={active?'page':undefined} className={`flex items-center justify-between border-b border-navy/8 py-3.5 text-sm font-semibold tracking-[0.01em] ${active?'text-gold':'text-navy hover:text-gold'}`}>{link.label}<span className="font-display text-lg font-normal" aria-hidden="true">›</span></Link> }
