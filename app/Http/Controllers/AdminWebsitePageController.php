<?php

namespace App\Http\Controllers;

use App\Models\WebsitePage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminWebsitePageController extends Controller
{
    public function index(): Response
    {
        $pages = WebsitePage::query()
            ->with('translations')
            ->orderBy('id')
            ->get()
            ->map(fn (WebsitePage $page): array => $this->serialize($page));

        return Inertia::render('Admin/PagesIndex', [
            'pages' => $pages,
        ]);
    }

    public function edit(WebsitePage $page): Response
    {
        $page->load('translations');

        return Inertia::render('Admin/PageContentForm', [
            'page' => $this->serialize($page),
        ]);
    }

    public function update(Request $request, WebsitePage $page): RedirectResponse
    {
        $validated = $request->validate([
            'is_published' => ['required', 'boolean'],
            'translations.en.title' => ['required', 'string', 'max:180'],
            'translations.en.meta_description' => ['nullable', 'string', 'max:220'],
            'translations.en.content' => ['required', 'array'],
            'translations.sw.title' => ['required', 'string', 'max:180'],
            'translations.sw.meta_description' => ['nullable', 'string', 'max:220'],
            'translations.sw.content' => ['required', 'array'],
            'hero_image_upload' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'section_image_upload' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        $sharedImages = [];
        foreach (['hero_image', 'section_image'] as $key) {
            $uploadKey = $key.'_upload';
            if ($request->hasFile($uploadKey)) {
                $oldUrl = $page->translation('en')?->content[$key] ?? null;
                $this->deleteManagedImage($oldUrl);
                $sharedImages[$key] = Storage::disk('public')->url(
                    $request->file($uploadKey)->store('page-images/'.$page->slug, 'public')
                );
            }
        }

        $page->update(['is_published' => $validated['is_published']]);

        foreach (['en', 'sw'] as $locale) {
            $page->translations()->updateOrCreate(
                ['locale' => $locale],
                [
                    'title' => $validated['translations'][$locale]['title'],
                    'meta_description' => $validated['translations'][$locale]['meta_description'] ?? null,
                    'content' => array_merge($validated['translations'][$locale]['content'], $sharedImages),
                ],
            );
        }

        return back()->with('success', 'Page content has been updated.');
    }

    private function serialize(WebsitePage $page): array
    {
        return [
            'id' => $page->id,
            'slug' => $page->slug,
            'template' => $page->template,
            'is_published' => $page->is_published,
            'translations' => collect(['en', 'sw'])->mapWithKeys(function (string $locale) use ($page): array {
                $translation = $page->translations->firstWhere('locale', $locale);

                return [
                    $locale => [
                        'title' => $translation?->title ?? '',
                        'meta_description' => $translation?->meta_description ?? '',
                        'content' => $translation?->content ?? [],
                    ],
                ];
            }),
        ];
    }

    private function deleteManagedImage(?string $url): void
    {
        $prefix = '/storage/';
        if ($url && str_starts_with($url, $prefix)) {
            $path = substr($url, strlen($prefix));
            if (str_starts_with($path, 'page-images/')) {
                Storage::disk('public')->delete($path);
            }
        }
    }
}
