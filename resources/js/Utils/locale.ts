export type Locale = 'en' | 'sw';

export function localizedPath(path: string, locale: string = 'en') {
    const safeLocale = locale === 'sw' ? 'sw' : 'en';

    if (path.startsWith('/admin') || path.startsWith('http')) {
        return path;
    }

    const cleanPath = path === '/' ? '' : path;

    return `/${safeLocale}${cleanPath}`;
}

export function switchLocalePath(currentUrl: string, nextLocale: Locale) {
    const parts = currentUrl.split('?');
    const pathname = parts[0] || '/';
    const query = parts[1] ? `?${parts[1]}` : '';
    const segments = pathname.split('/').filter(Boolean);

    if (segments[0] === 'en' || segments[0] === 'sw') {
        segments[0] = nextLocale;
        return `/${segments.join('/')}${query}`;
    }

    return localizedPath(pathname, nextLocale) + query;
}
