import { Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useEffect, useRef } from 'react';
import axios from 'axios';
import type { ReactNode } from 'react';
import logo from '@/Assets/noblegate-logo.webp';
import { Menu, X } from '@/Components/Icons';

const navigation = [
    { label: 'Dashboard', href: '/admin/dashboard', group: 'Overview', mark: 'D' },
    { label: 'Online Requests', href: '/admin/online-requests', group: 'Client Desk', mark: 'R', countKey: 'online' as const },
    { label: 'Contact Enquiries', href: '/admin/contact-enquiries', group: 'Client Desk', mark: 'E', countKey: 'contact' as const },
    { label: 'Archived Requests', href: '/admin/request-archive', group: 'Client Desk', mark: 'X' },
    { label: 'Response Templates', href: '/admin/response-templates', group: 'Client Desk', mark: 'A' },
    { label: 'Website Pages', href: '/admin/pages', group: 'Website Content', mark: 'P' },
    { label: 'Legal Services', href: '/admin/services', group: 'Website Content', mark: 'S' },
    { label: 'Team Profiles', href: '/admin/team-members', group: 'Website Content', mark: 'T' },
    { label: 'Legal Insights', href: '/admin/legal-insights', group: 'Knowledge Centre', mark: 'L' },
    { label: 'Categories', href: '/admin/legal-insight-categories', group: 'Knowledge Centre', mark: 'C' },
    { label: 'Questions & Replies', href: '/admin/legal-insight-comments', group: 'Knowledge Centre', mark: 'Q' },
    { label: 'Website Settings', href: '/admin/settings', group: 'Administration', mark: 'W', adminOnly: true },
    { label: 'Admin Users', href: '/admin/users', group: 'Administration', mark: 'U', adminOnly: true },
    { label: 'My Profile', href: '/admin/profile', group: 'Administration', mark: 'M' },
];

export function AdminLayout({
    title,
    eyebrow = 'Noblegate Legal',
    children,
}: {
    title: string;
    eyebrow?: string;
    children: ReactNode;
}) {
    const { url } = usePage();
    const { adminUser, adminRequestCounts = { online:0, contact:0 }, flash, errors } = usePage().props as unknown as {
        adminUser?: { name?: string; email?: string; role?: string } | null;
        adminRequestCounts?: { online:number; contact:number };
        flash?: { success?: string };
        errors?: Record<string, string>;
    };
    const [open, setOpen] = useState(false);
    const [sessionWarning, setSessionWarning] = useState(false);
    const lastInteraction = useRef(Date.now());
    const timeoutMs = 30 * 60 * 1000;
    const logout = useForm({});
    const errorMessages = Object.values(errors ?? {}).filter(Boolean);

    useEffect(() => {
        const activityEvents = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
        const recordActivity = () => {
            lastInteraction.current = Date.now();
            setSessionWarning(false);
        };
        activityEvents.forEach((event) => window.addEventListener(event, recordActivity, { passive:true }));

        const timer = window.setInterval(() => {
            const idleMs = Date.now() - lastInteraction.current;
            setSessionWarning(idleMs >= timeoutMs - (2 * 60 * 1000));

            if (idleMs >= timeoutMs) {
                window.clearInterval(timer);
                logout.post('/admin/logout');
                return;
            }

            if (idleMs < 2 * 60 * 1000) {
                axios.post('/admin/session/ping').catch(() => undefined);
            }
        }, 60 * 1000);

        return () => {
            window.clearInterval(timer);
            activityEvents.forEach((event) => window.removeEventListener(event, recordActivity));
        };
    }, []);

    useEffect(() => {
        const verifyRestoredPage = (event:PageTransitionEvent) => {
            if (event.persisted) {
                window.location.reload();
            }
        };

        window.addEventListener('pageshow', verifyRestoredPage);
        return () => window.removeEventListener('pageshow', verifyRestoredPage);
    }, []);

    function isActive(href: string) {
        return href !== '#' && (url === href || url.startsWith(`${href}/`));
    }

    return (
        <div className="admin-shell min-h-screen overflow-x-hidden bg-soft-gray">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 bg-navy text-white lg:block">
                <SidebarContent activeCheck={isActive} adminRole={adminUser?.role} counts={adminRequestCounts} />
            </aside>

            {open && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close admin menu"
                        className="absolute inset-0 bg-navy/60"
                        onClick={() => setOpen(false)}
                    />
                    <aside className="relative h-full w-80 max-w-[86vw] bg-navy text-white shadow-2xl">
                        <SidebarContent activeCheck={isActive} adminRole={adminUser?.role} counts={adminRequestCounts} onNavigate={() => setOpen(false)} />
                    </aside>
                </div>
            )}

            <div className="lg:pl-72">
                <header className="sticky top-0 z-30 border-b border-black/5 bg-white/92 backdrop-blur-xl">
                    <div className="flex min-h-20 items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                            <button
                                type="button"
                                onClick={() => setOpen(true)}
                                className="rounded-lg border border-black/10 p-2 text-navy lg:hidden"
                                aria-label="Open admin menu"
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                            <div className="min-w-0">
                                <p className="truncate text-[0.65rem] font-medium uppercase tracking-[0.2em] text-gold sm:text-xs sm:tracking-[0.28em]">{eyebrow}</p>
                                <h1 className="mt-1 truncate font-display text-xl font-semibold text-navy sm:text-2xl">{title}</h1>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                            <div className="hidden text-right md:block">
                                <p className="text-sm font-semibold text-navy">{adminUser?.name || 'Admin'}</p>
                                <p className="text-xs text-muted-copy">{adminUser?.role || 'admin'}</p>
                            </div>
                            <Link
                                href="/"
                                className="hidden rounded-lg border border-black/10 px-4 py-2 text-sm font-medium text-navy transition hover:border-gold hover:text-gold sm:inline-flex"
                            >
                                View Website
                            </Link>
                            <button
                                type="button"
                                onClick={() => logout.post('/admin/logout')}
                                className="inline-flex min-h-11 items-center rounded-lg bg-navy px-3 text-sm font-medium text-white transition hover:bg-navy-light sm:px-4"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[100rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
                    {sessionWarning && <div role="alert" className="mb-6 border-l-4 border-amber-600 bg-amber-50 px-5 py-4 text-sm text-amber-950"><p className="font-semibold">Session expiring soon</p><p className="mt-1">For security, you will be logged out after 30 minutes of inactivity. Interact with the page to remain signed in.</p></div>}
                    <AdminFeedback success={flash?.success} errors={errorMessages} />
                    {children}
                </main>
            </div>
        </div>
    );
}

function AdminFeedback({ success, errors }: { success?: string; errors: string[] }) {
    if (!success && errors.length === 0) {
        return null;
    }

    return (
        <div className="mb-6 space-y-3">
            {success && (
                <div className="rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-900 shadow-[0_18px_50px_-44px_rgba(10,35,66,0.45)]">
                    <p className="font-semibold">Success</p>
                    <p className="mt-1">{success}</p>
                </div>
            )}
            {errors.length > 0 && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800 shadow-[0_18px_50px_-44px_rgba(10,35,66,0.45)]">
                    <p className="font-semibold">Please check the information below</p>
                    <ul className="mt-2 space-y-1">
                        {errors.slice(0, 4).map((error, index) => (
                            <li key={`${error}-${index}`}>{error}</li>
                        ))}
                    </ul>
                    {errors.length > 4 && <p className="mt-2 text-xs">There are {errors.length - 4} more fields that need attention.</p>}
                </div>
            )}
        </div>
    );
}

function SidebarContent({
    activeCheck,
    adminRole,
    counts,
    onNavigate,
}: {
    activeCheck: (href: string) => boolean;
    adminRole?: string;
    counts: { online:number; contact:number };
    onNavigate?: () => void;
}) {
    return (
        <div className="flex h-full flex-col">
            <div className="border-b border-white/10 p-5">
                <div className="border border-white/20 bg-white/95 p-3 shadow-[0_22px_62px_-42px_rgba(0,0,0,0.85)]">
                    <img src={logo} alt="Noblegate Legal" className="h-16 w-full object-contain" />
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-gold">Admin Portal</p>
                        <p className="mt-1 text-sm text-white/62">Manage Noblegate Legal</p>
                    </div>
                    <button type="button" onClick={onNavigate} className="rounded-lg p-2 text-white/70 lg:hidden">
                        <X className="h-5 w-5" />
                    </button>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5">
                {navigation.filter((item) => !item.adminOnly || adminRole === 'admin').map((item, index, visibleItems) => {
                    const active = activeCheck(item.href);
                    const startsGroup = index === 0 || visibleItems[index - 1].group !== item.group;
                    const itemCount = 'countKey' in item && item.countKey ? counts[item.countKey] : 0;
                    const clientDeskTotal = counts.online + counts.contact;

                    return (
                        <div key={item.label}>
                        {startsGroup && <div className={`${index === 0 ? '' : 'mt-6'} mb-2 flex items-center justify-between px-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-gold/80`}><span>{item.group}</span>{item.group === 'Client Desk' && clientDeskTotal > 0 && <span className="rounded-full bg-gold px-2 py-0.5 text-[0.58rem] tracking-normal text-navy">{clientDeskTotal > 9 ? '9+' : clientDeskTotal}</span>}</div>}
                        <Link
                            href={item.href}
                            onClick={onNavigate}
                            className={`group relative flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition ${
                                active
                                    ? 'bg-white text-navy shadow-[0_16px_44px_-30px_rgba(0,0,0,0.7)]'
                                    : 'text-white/72 hover:bg-white/8 hover:text-white'
                            }`}
                        >
                            {active && <span className="absolute inset-y-0 left-0 w-0.5 bg-gold" />}
                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center border text-[0.65rem] font-semibold ${active ? 'border-gold/30 bg-gold/10 text-gold' : 'border-white/12 text-white/55 group-hover:border-gold/40 group-hover:text-gold'}`}>{item.mark}</span>
                            <span className="flex-1">{item.label}</span>
                            {itemCount > 0 && <span aria-label={`${itemCount} new`} className="min-w-6 rounded-full bg-gold px-1.5 py-0.5 text-center text-[0.65rem] font-bold text-navy">{itemCount > 9 ? '9+' : itemCount}</span>}
                        </Link>
                        </div>
                    );
                })}
            </nav>

            <div className="border-t border-white/10 p-5">
                <Link
                    href="/"
                    target="_blank"
                    className="inline-flex w-full justify-center border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-medium text-white transition hover:border-gold/60 hover:text-gold"
                >
                    View Website
                </Link>
            </div>
        </div>
    );
}
