<?php

namespace App\Http\Controllers;

use App\Models\LegalService;
use App\Support\PageContent;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicServiceController extends Controller
{
    public function index(Request $request): Response
    {
        $pageContent = PageContent::get('services', $this->locale($request));
        abort_if(! $pageContent, 404);

        return Inertia::render('Services', [
            'services' => $this->services($this->locale($request)),
            'pageContent' => $pageContent,
        ]);
    }

    public function show(Request $request): Response
    {
        $slug = (string) $request->route('slug');
        $services = $this->services($this->locale($request));
        $service = collect($services)->firstWhere('slug', $slug);

        abort_if(! $service, 404);

        return Inertia::render('PracticeArea', [
            'slug' => $slug,
            'service' => $service,
            'pageContent' => PageContent::get('services', $this->locale($request)),
        ]);
    }

    private function services(string $locale = 'en'): array
    {
        try {
            return LegalService::query()
                ->with('translations')
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->map(fn (LegalService $service): array => $this->serialize($service, $locale))
                ->values()
                ->all();
        } catch (QueryException) {
            abort(503, 'Legal services are temporarily unavailable.');
        }
    }

    private function serialize(LegalService $service, string $locale = 'en'): array
    {
        $translation = $service->translation($locale);

        return [
            'id' => $service->id,
            'slug' => $service->slug,
            'icon' => $service->icon,
            'title' => $translation?->title ?? $service->slug,
            'description' => $translation?->summary ?? '',
            'detail' => $translation?->description ?? '',
            'meta_description' => $translation?->meta_description,
        ];
    }

    private function locale(Request $request): string
    {
        return in_array($request->route('locale'), ['en', 'sw'], true)
            ? $request->route('locale')
            : 'en';
    }
}
