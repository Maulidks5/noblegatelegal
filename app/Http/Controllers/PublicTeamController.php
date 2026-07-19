<?php

namespace App\Http\Controllers;

use App\Models\TeamMember;
use App\Support\PageContent;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PublicTeamController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $pageContent = PageContent::get('team', $this->locale($request));
        abort_if(! $pageContent, 404);

        return Inertia::render('Team', [
            'members' => $this->members($this->locale($request)),
            'pageContent' => $pageContent,
        ]);
    }

    private function members(string $locale = 'en'): array
    {
        try {
            return TeamMember::query()
                ->with('translations')
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->map(fn (TeamMember $member): array => $this->serialize($member, $locale))
                ->values()
                ->all();
        } catch (QueryException) {
            abort(503, 'Team information is temporarily unavailable.');
        }
    }

    private function serialize(TeamMember $member, string $locale = 'en'): array
    {
        $translation = $member->translation($locale);

        return [
            'id' => $member->id,
            'name' => $translation?->name ?? '',
            'role' => $translation?->title ?? '',
            'focus' => $translation?->focus ?? '',
            'bio' => $translation?->bio ?? '',
            'credentials' => $translation?->credentials,
            'image' => $member->photo_path ? Storage::url($member->photo_path) : null,
        ];
    }

    private function locale(Request $request): string
    {
        return in_array($request->route('locale'), ['en', 'sw'], true)
            ? $request->route('locale')
            : 'en';
    }
}
