import { usePage } from '@inertiajs/react';

export function useTranslations() {
    const { translations = {} } = usePage().props as unknown as { translations?: Record<string, string> };

    return (key: string, fallback?: string) => translations[key] || fallback || key;
}
