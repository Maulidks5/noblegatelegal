import { usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from '@/Components/Icons';
import { useTranslations } from '@/Utils/translations';

type PageProps = {
    siteSettings?: Record<string, string>;
    locale?: string;
};

export function FloatingActions() {
    const t = useTranslations();
    const { siteSettings = {}, locale = 'en' } = usePage().props as PageProps;
    const [visible, setVisible] = useState(false);
    const whatsappNumber = siteSettings.office_whatsapp || siteSettings.office_phone || '';
    const whatsappUrl = useMemo(() => buildWhatsAppUrl(whatsappNumber), [whatsappNumber]);

    useEffect(() => {
        function handleScroll() {
            setVisible(window.scrollY > 420);
        }

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    function scrollTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
            <button
                type="button"
                onClick={scrollTop}
                aria-label={t('floating.back_top')}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/92 text-navy shadow-[0_18px_46px_-26px_rgba(10,35,66,0.75)] backdrop-blur transition hover:border-gold hover:text-gold ${
                    visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
                }`}
            >
                <ArrowUp className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <a
                    href={whatsappUrl || `/${locale}/online-services`}
                    target={whatsappUrl ? '_blank' : undefined}
                    rel={whatsappUrl ? 'noreferrer' : undefined}
                    aria-label={t('floating.whatsapp')}
                    title={t('floating.whatsapp')}
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#168b52] text-sm font-semibold text-white shadow-[0_20px_55px_-24px_rgba(10,35,66,0.9)] transition hover:-translate-y-0.5 hover:bg-[#117544] sm:h-14 sm:w-auto sm:gap-2 sm:px-5 ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
                >
                    <WhatsAppIcon className="h-6 w-6" />
                    <span className="hidden sm:inline">WhatsApp</span>
                </a>
        </div>
    );
}

function buildWhatsAppUrl(phone: string) {
    const number = phone.replace(/[^\d]/g, '');

    if (!number || /^2550+$/.test(number)) {
        return '';
    }

    const message = encodeURIComponent('Hello Noblegate Legal, I would like to request a consultation.');

    return `https://wa.me/${number}?text=${message}`;
}

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M6.6 18.2 4 20l.7-3.1A8.1 8.1 0 1 1 12 20a8 8 0 0 1-5.4-1.8Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M9.2 8.5c.2-.4.4-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.3c.1.3.1.5-.1.7l-.4.5c.7 1.2 1.7 2 3 2.6l.5-.5c.2-.2.5-.2.8-.1l1.2.6c.3.1.4.3.4.6v.4c0 .5-.2.8-.7 1a4 4 0 0 1-2.3.1c-2.5-.6-5.1-3.1-5.7-5.6a3.4 3.4 0 0 1 .9-1.5Z"
                fill="currentColor"
            />
        </svg>
    );
}
