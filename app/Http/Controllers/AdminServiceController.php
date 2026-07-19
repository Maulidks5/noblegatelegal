<?php

namespace App\Http\Controllers;

use App\Models\LegalService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminServiceController extends Controller
{
    public function index(): Response
    {
        $services = LegalService::query()
            ->with('translations')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (LegalService $service): array => $this->serialize($service));

        return Inertia::render('Admin/ServicesIndex', [
            'services' => $services,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/ServiceForm', [
            'mode' => 'create',
            'service' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateService($request);

        $service = LegalService::create([
            'slug' => $validated['slug'] ?: Str::slug($validated['translations']['en']['title']),
            'icon' => $validated['icon'],
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => $validated['is_published'],
        ]);

        $this->syncTranslations($service, $validated['translations']);

        return redirect()->route('admin.services.index')->with('success', 'Service has been created.');
    }

    public function edit(LegalService $service): Response
    {
        $service->load('translations');

        return Inertia::render('Admin/ServiceForm', [
            'mode' => 'edit',
            'service' => $this->serialize($service),
        ]);
    }

    public function update(Request $request, LegalService $service): RedirectResponse
    {
        $validated = $this->validateService($request, $service);

        $service->update([
            'slug' => $validated['slug'] ?: Str::slug($validated['translations']['en']['title']),
            'icon' => $validated['icon'],
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => $validated['is_published'],
        ]);

        $this->syncTranslations($service, $validated['translations']);

        return back()->with('success', 'Service has been updated.');
    }

    public function destroy(LegalService $service): RedirectResponse
    {
        $service->delete();

        return redirect()->route('admin.services.index')->with('success', 'Service has been deleted.');
    }

    private function validateService(Request $request, ?LegalService $service = null): array
    {
        $serviceId = $service?->id ?? 'NULL';

        return $request->validate([
            'slug' => ['nullable', 'string', 'max:160', 'unique:legal_services,slug,'.$serviceId],
            'icon' => ['required', 'string', 'max:80'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_published' => ['required', 'boolean'],
            'translations.en.title' => ['required', 'string', 'max:180'],
            'translations.en.summary' => ['required', 'string', 'max:1000'],
            'translations.en.description' => ['required', 'string', 'max:5000'],
            'translations.en.meta_description' => ['nullable', 'string', 'max:220'],
            'translations.sw.title' => ['required', 'string', 'max:180'],
            'translations.sw.summary' => ['required', 'string', 'max:1000'],
            'translations.sw.description' => ['required', 'string', 'max:5000'],
            'translations.sw.meta_description' => ['nullable', 'string', 'max:220'],
        ]);
    }

    private function syncTranslations(LegalService $service, array $translations): void
    {
        foreach (['en', 'sw'] as $locale) {
            $service->translations()->updateOrCreate(
                ['locale' => $locale],
                [
                    'title' => $translations[$locale]['title'],
                    'summary' => $translations[$locale]['summary'],
                    'description' => $translations[$locale]['description'],
                    'meta_description' => $translations[$locale]['meta_description'] ?? null,
                ],
            );
        }
    }

    private function serialize(LegalService $service): array
    {
        return [
            'id' => $service->id,
            'slug' => $service->slug,
            'icon' => $service->icon,
            'sort_order' => $service->sort_order,
            'is_published' => $service->is_published,
            'translations' => collect(['en', 'sw'])->mapWithKeys(function (string $locale) use ($service): array {
                $translation = $service->translations->firstWhere('locale', $locale);

                return [
                    $locale => [
                        'title' => $translation?->title ?? '',
                        'summary' => $translation?->summary ?? '',
                        'description' => $translation?->description ?? '',
                        'meta_description' => $translation?->meta_description ?? '',
                    ],
                ];
            }),
        ];
    }
}
