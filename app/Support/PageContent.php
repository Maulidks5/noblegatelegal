<?php

namespace App\Support;

use App\Models\WebsitePage;
use Illuminate\Database\QueryException;

class PageContent
{
    public static function get(string $slug, string $locale = 'en'): ?array
    {
        try {
            $page = WebsitePage::query()
                ->with('translations')
                ->where('slug', $slug)
                ->where('is_published', true)
                ->first();

            if (! $page) {
                return null;
            }

            $translation = $page->translation($locale);

            $content = $translation?->content ?? [];
            foreach (['hero_image', 'section_image'] as $imageKey) {
                if (! empty($content[$imageKey]) && str_contains($content[$imageKey], '/storage/')) {
                    $content[$imageKey] = '/storage/'.str($content[$imageKey])->after('/storage/');
                }
            }

            return [
                'title' => $translation?->title,
                'meta_description' => $translation?->meta_description,
                'content' => $content,
            ];
        } catch (QueryException) {
            abort(503, 'Website content is temporarily unavailable.');
        }
    }

    public static function locale(mixed $locale): string
    {
        return in_array($locale, ['en', 'sw'], true) ? $locale : 'en';
    }
}
