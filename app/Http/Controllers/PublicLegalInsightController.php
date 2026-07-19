<?php

namespace App\Http\Controllers;

use App\Models\LegalInsight;
use App\Models\LegalInsightCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicLegalInsightController extends Controller
{
    public function index(Request $request): Response
    {
        $locale = in_array($request->route('locale'), ['en', 'sw'], true) ? $request->route('locale') : 'en';
        app()->setLocale($locale);
        $query = LegalInsight::visible()->with(['translations', 'category.translations']);
        if ($search = trim((string) $request->query('search'))) {
            $query->whereHas('translations', fn ($q) => $q->where('locale', $locale)->where(fn ($q) => $q->where('title', 'like', "%{$search}%")->orWhere('excerpt', 'like', "%{$search}%")));
        }
        if ($category = $request->query('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $category));
        }
        $insights = $query->orderByDesc('is_featured')->orderByDesc('published_at')->paginate(9)->withQueryString()->through(fn (LegalInsight $item) => $this->card($item, $locale));
        $categories = LegalInsightCategory::where('is_active', true)->with('translations')->orderBy('slug')->get()->map(fn ($item) => ['slug' => $item->slug, 'name' => $item->translation($locale)?->name]);

        return Inertia::render('LegalInsights/Index', compact('insights', 'categories', 'search', 'category'));
    }

    public function show(Request $request): Response
    {
        $locale = in_array($request->route('locale'), ['en', 'sw'], true) ? $request->route('locale') : 'en';
        $slug = (string) $request->route('slug');
        app()->setLocale($locale);
        $insight = LegalInsight::visible()->where('slug', $slug)->with(['translations', 'category.translations', 'documents', 'comments' => fn ($q) => $q->whereNull('parent_id')->where('status', 'approved')->with('replies')->oldest()])->firstOrFail();
        $translation = $insight->translation($locale);
        $related = LegalInsight::visible()->whereKeyNot($insight->id)->when($insight->legal_insight_category_id, fn ($q) => $q->where('legal_insight_category_id', $insight->legal_insight_category_id))->with(['translations', 'category.translations'])->latest('published_at')->limit(3)->get()->map(fn ($item) => $this->card($item, $locale));

        return Inertia::render('LegalInsights/Show', ['insight' => [
            'slug' => $insight->slug, 'title' => $translation?->title, 'excerpt' => $translation?->excerpt, 'body' => $translation?->body,
            'meta_title' => $translation?->meta_title, 'meta_description' => $translation?->meta_description, 'cover_image' => $insight->cover_image,
            'video_url' => $insight->video_url, 'author_name' => $insight->author_name, 'author_title' => $insight->author_title,
            'published_at' => $insight->published_at?->toDateString(), 'category' => $insight->category?->translation($locale)?->name,
            'comments_enabled' => $insight->comments_enabled, 'documents' => $insight->documents->map(fn ($doc) => ['id' => $doc->id, 'name' => $doc->name, 'url' => asset('storage/'.$doc->file_path), 'size' => $doc->file_size]),
            'comments' => $insight->comments->map(fn ($comment) => $this->comment($comment)),
        ], 'related' => $related]);
    }

    private function card(LegalInsight $item, string $locale): array
    {
        $translation = $item->translation($locale);
        return ['slug' => $item->slug, 'title' => $translation?->title, 'excerpt' => $translation?->excerpt, 'cover_image' => $item->cover_image, 'category' => $item->category?->translation($locale)?->name, 'published_at' => $item->published_at?->toDateString(), 'is_featured' => $item->is_featured];
    }

    private function comment($comment): array
    {
        return ['id' => $comment->id, 'name' => $comment->name, 'body' => $comment->body, 'is_official' => $comment->is_official, 'created_at' => $comment->created_at->toDateString(), 'replies' => $comment->replies->map(fn ($reply) => ['id' => $reply->id, 'name' => $reply->name, 'body' => $reply->body, 'is_official' => $reply->is_official, 'created_at' => $reply->created_at->toDateString()])];
    }
}
