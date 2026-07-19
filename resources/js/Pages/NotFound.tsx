import { Head, Link, usePage } from '@inertiajs/react';
import { Footer } from '@/Components/Footer';
import { Navbar } from '@/Components/Navbar';
import { localizedPath } from '@/Utils/locale';
import { useTranslations } from '@/Utils/translations';

export default function NotFound() {
    const { locale = 'en' } = usePage().props as unknown as { locale?: string };
    const sw = locale === 'sw';
    const t = useTranslations();

    return (
        <div className="min-h-screen bg-white">
            <Head title={sw ? 'Ukurasa haujapatikana' : 'Page Not Found'}>
                <meta name="robots" content="noindex" />
            </Head>
            <Navbar />
            <main className="site-container-narrow flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">404</p>
                <h1 className="mt-5 font-display text-4xl font-semibold text-navy sm:text-5xl">
                    {t('status.page_not_found')}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-copy">
                    {t('status.page_not_found_body')}
                </p>
                <Link href={localizedPath('/', locale)} className="mt-8 bg-navy px-7 py-3.5 text-sm font-medium text-white transition hover:bg-navy-light">
                    {t('status.return_home')}
                </Link>
            </main>
            <Footer />
        </div>
    );
}
