import { Head, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import logo from '@/Assets/noblegate-logo.webp';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const form = useForm({
        email: '',
        password: '',
    });

    useEffect(() => {
        const verifyRestoredPage = (event:PageTransitionEvent) => {
            if (event.persisted) {
                window.location.reload();
            }
        };

        window.addEventListener('pageshow', verifyRestoredPage);
        return () => window.removeEventListener('pageshow', verifyRestoredPage);
    }, []);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/login', {
            preserveScroll: true,
        });
    }

    return (
        <div className="min-h-screen bg-navy">
            <Head title="Admin Login" />

            <main className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center overflow-hidden px-6 py-16">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-gold/15" />
                <div className="absolute -bottom-48 -left-32 h-[32rem] w-[32rem] rounded-full border border-white/5" />
                <div className="relative w-full max-w-md border-t-4 border-gold bg-white p-8 shadow-[0_30px_90px_-42px_rgba(0,0,0,0.75)] sm:p-10">
                    <div className="flex justify-center">
                        <span className="flex h-20 w-64 items-center overflow-hidden border border-black/5 bg-white p-3">
                            <img src={logo} alt="Noblegate Legal" className="h-full w-full object-contain" />
                        </span>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Office Access</p>
                        <h1 className="mt-3 font-display text-3xl font-semibold text-navy">Admin Login</h1>
                        <p className="mt-3 text-sm leading-relaxed text-muted-copy">
                            Secure access to website content, client requests and legal insights.
                        </p>
                    </div>

                    <form onSubmit={submit} className="mt-8">
                        <label className="block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Email</span>
                            <input
                                type="email"
                                required
                                autoComplete="email"
                                value={form.data.email}
                                onChange={(event) => form.setData('email', event.target.value)}
                                className="field"
                            />
                            {form.errors.email && <span className="mt-2 block text-xs text-red-600">{form.errors.email}</span>}
                        </label>

                        <label className="mt-5 block">
                            <span className="text-xs font-medium uppercase tracking-widest text-navy">Password</span>
                            <span className="relative block">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    autoComplete="current-password"
                                    value={form.data.password}
                                    onChange={(event) => form.setData('password', event.target.value)}
                                    className="field pr-16"
                                />
                                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} title={showPassword ? 'Hide password' : 'Show password'} className="absolute bottom-1 right-0 flex h-10 w-10 items-center justify-center text-gold transition hover:text-navy">
                                    <PasswordEye hidden={showPassword} />
                                </button>
                            </span>
                            {form.errors.password && <span className="mt-2 block text-xs text-red-600">{form.errors.password}</span>}
                        </label>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="mt-8 w-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy disabled:opacity-60"
                        >
                            {form.processing ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    <p className="mt-7 border-t border-black/5 pt-5 text-center text-xs leading-5 text-muted-copy">Authorised Noblegate Legal personnel only.</p>
                </div>
            </main>
        </div>
    );
}

function PasswordEye({ hidden }: { hidden:boolean }) {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M2.8 12s3.2-5.2 9.2-5.2S21.2 12 21.2 12 18 17.2 12 17.2 2.8 12 2.8 12Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.7" />
        {hidden && <path d="m4 4 16 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />}
    </svg>;
}
