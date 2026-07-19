<?php

namespace App\Http\Controllers;

use App\Models\LegalService;
use App\Models\LegalInsight;
use App\Support\PageContent;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicPageController extends Controller
{
    public function show(Request $request, string $slug, string $component): Response
    {
        $content = PageContent::get($slug, PageContent::locale($request->route('locale')));
        abort_if(! $content, 404);

        $props = [
            'pageContent' => $content,
        ];

        if ($slug === 'online-services') {
            $locale = PageContent::locale($request->route('locale'));
            $props['serviceCategories'] = LegalService::query()->with('translations')
                ->where('is_published', true)->orderBy('sort_order')->get()
                ->map(fn (LegalService $service) => [
                    'value' => $service->slug,
                    'label' => $service->translation($locale)?->title ?? $service->slug,
                ])->values();
        }

        if ($slug === 'home') {
            $locale = PageContent::locale($request->route('locale'));
            $props['featuredServices'] = LegalService::query()->with('translations')
                ->where('is_published', true)->orderBy('sort_order')->limit(5)->get()
                ->map(fn (LegalService $service) => [
                    'slug' => $service->slug,
                    'icon' => $service->icon,
                    'title' => $service->translation($locale)?->title ?? $service->slug,
                ])->values();
            $props['featuredInsights'] = LegalInsight::visible()->with(['translations', 'category.translations'])
                ->orderByDesc('is_featured')->orderByDesc('published_at')->limit(3)->get()
                ->map(fn (LegalInsight $insight) => [
                    'slug' => $insight->slug,
                    'title' => $insight->translation($locale)?->title,
                    'excerpt' => $insight->translation($locale)?->excerpt,
                    'cover_image' => $insight->cover_image ? asset('storage/'.$insight->cover_image) : null,
                    'category' => $insight->category?->translation($locale)?->name,
                    'published_at' => $insight->published_at?->toDateString(),
                ])->values();
        }

        return Inertia::render($component, $props);
    }
}
