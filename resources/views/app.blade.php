<!DOCTYPE html>
<html lang="{{ in_array(request()->route('locale'), ['en', 'sw'], true) ? request()->route('locale') : 'en' }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#0a2342">
        <meta name="robots" content="index,follow">
        <meta property="og:type" content="website">
        <meta property="og:site_name" content="Noblegate Legal">
        <meta property="og:url" content="{{ request()->url() }}">
        <link rel="canonical" href="{{ request()->url() }}">
        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.png" type="image/png">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        @if(request()->route('locale'))
            <link rel="alternate" hreflang="en" href="{{ url('/en'.preg_replace('#^/(en|sw)#', '', request()->getPathInfo())) }}">
            <link rel="alternate" hreflang="sw" href="{{ url('/sw'.preg_replace('#^/(en|sw)#', '', request()->getPathInfo())) }}">
            <link rel="alternate" hreflang="x-default" href="{{ url('/en'.preg_replace('#^/(en|sw)#', '', request()->getPathInfo())) }}">
        @endif
        <title inertia>{{ config('app.name', 'Noblegate Legal') }}</title>
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body>
        @inertia
    </body>
</html>
