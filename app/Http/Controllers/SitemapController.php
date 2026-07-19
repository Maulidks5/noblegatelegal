<?php

namespace App\Http\Controllers;

use App\Models\LegalService;
use App\Models\WebsitePage;
use App\Models\LegalInsight;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $pathMap = ['home' => '', 'about' => '/about', 'services' => '/services', 'investment-advisory' => '/investment-advisory', 'online-services' => '/online-services', 'team' => '/team', 'contact' => '/contact'];
        $published = WebsitePage::query()->where('is_published', true)->pluck('slug')->all();
        $paths = collect($pathMap)->only($published)->values()->all();
        $urls = collect(['en', 'sw'])->flatMap(fn (string $locale) => collect($paths)
            ->map(fn (string $path) => url('/'.$locale.$path)));

        try {
            $serviceUrls = LegalService::query()->where('is_published', true)->pluck('slug')
                ->flatMap(fn (string $slug) => collect(['en', 'sw'])->map(fn (string $locale) => url("/$locale/practice-areas/$slug")));
            $urls = $urls->merge($serviceUrls);
            $insightUrls = LegalInsight::visible()->pluck('slug')->flatMap(fn (string $slug) => collect(['en', 'sw'])->map(fn (string $locale) => url("/$locale/legal-insights/$slug")));
            $urls = $urls->merge(collect(['en', 'sw'])->map(fn (string $locale) => url("/$locale/legal-insights")))->merge($insightUrls);
        } catch (\Throwable) {
            // Static pages remain discoverable while the database is unavailable.
        }

        $xml = view('sitemap', ['urls' => $urls->unique()->values()])->render();

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
