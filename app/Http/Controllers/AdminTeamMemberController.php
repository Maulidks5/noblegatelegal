<?php

namespace App\Http\Controllers;

use App\Models\TeamMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminTeamMemberController extends Controller
{
    public function index(): Response
    {
        $members = TeamMember::query()
            ->with('translations')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (TeamMember $member): array => $this->serialize($member));

        return Inertia::render('Admin/TeamMembersIndex', [
            'members' => $members,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/TeamMemberForm', [
            'mode' => 'create',
            'member' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateMember($request);

        $member = TeamMember::create([
            'photo_path' => $this->photoPathFromRequest($request, null),
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => $request->boolean('is_published'),
        ]);

        $this->syncTranslations($member, $validated['translations']);

        return redirect()->route('admin.team-members.index')->with('success', 'Team member has been created.');
    }

    public function edit(TeamMember $teamMember): Response
    {
        $teamMember->load('translations');

        return Inertia::render('Admin/TeamMemberForm', [
            'mode' => 'edit',
            'member' => $this->serialize($teamMember),
        ]);
    }

    public function update(Request $request, TeamMember $teamMember): RedirectResponse
    {
        $validated = $this->validateMember($request);
        $photoPath = $this->photoPathFromRequest($request, $teamMember->photo_path);

        $teamMember->update([
            'photo_path' => $photoPath,
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => $request->boolean('is_published'),
        ]);

        $this->syncTranslations($teamMember, $validated['translations']);

        return back()->with('success', 'Team member has been updated.');
    }

    public function destroy(TeamMember $teamMember): RedirectResponse
    {
        if ($teamMember->photo_path) {
            $this->deleteTeamUpload($teamMember->photo_path);
        }

        $teamMember->delete();

        return redirect()->route('admin.team-members.index')->with('success', 'Team member has been deleted.');
    }

    private function validateMember(Request $request): array
    {
        return $request->validate([
            'photo' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'email' => ['nullable', 'email', 'max:160'],
            'phone' => ['nullable', 'string', 'max:40'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_published' => ['required', 'boolean'],
            'translations.en.name' => ['required', 'string', 'max:160'],
            'translations.en.title' => ['required', 'string', 'max:180'],
            'translations.en.focus' => ['required', 'string', 'max:1000'],
            'translations.en.bio' => ['required', 'string', 'max:3000'],
            'translations.en.credentials' => ['nullable', 'string', 'max:220'],
            'translations.sw.name' => ['nullable', 'string', 'max:160'],
            'translations.sw.title' => ['nullable', 'string', 'max:180'],
            'translations.sw.focus' => ['nullable', 'string', 'max:1000'],
            'translations.sw.bio' => ['nullable', 'string', 'max:3000'],
            'translations.sw.credentials' => ['nullable', 'string', 'max:220'],
        ]);
    }

    private function syncTranslations(TeamMember $member, array $translations): void
    {
        foreach (['en', 'sw'] as $locale) {
            $fallbackLocale = $locale === 'sw' ? 'en' : $locale;

            $member->translations()->updateOrCreate(
                ['locale' => $locale],
                [
                    'name' => ($translations[$locale]['name'] ?? '') ?: $translations[$fallbackLocale]['name'],
                    'title' => ($translations[$locale]['title'] ?? '') ?: $translations[$fallbackLocale]['title'],
                    'focus' => ($translations[$locale]['focus'] ?? '') ?: $translations[$fallbackLocale]['focus'],
                    'bio' => ($translations[$locale]['bio'] ?? '') ?: $translations[$fallbackLocale]['bio'],
                    'credentials' => ($translations[$locale]['credentials'] ?? '') ?: ($translations[$fallbackLocale]['credentials'] ?? null),
                ],
            );
        }
    }

    private function photoPathFromRequest(Request $request, ?string $currentPath): ?string
    {
        if ($request->hasFile('photo')) {
            $this->deleteTeamUpload($currentPath);

            return $request->file('photo')->store('team-members', 'public');
        }

        return $currentPath;
    }

    private function deleteTeamUpload(?string $path): void
    {
        if ($path && str_starts_with($path, 'team-members/')) {
            Storage::disk('public')->delete($path);
        }
    }

    private function serialize(TeamMember $member): array
    {
        return [
            'id' => $member->id,
            'photo_path' => $member->photo_path,
            'photo_url' => $member->photo_path ? Storage::url($member->photo_path) : null,
            'email' => $member->email,
            'phone' => $member->phone,
            'sort_order' => $member->sort_order,
            'is_published' => $member->is_published,
            'translations' => collect(['en', 'sw'])->mapWithKeys(function (string $locale) use ($member): array {
                $translation = $member->translations->firstWhere('locale', $locale);

                return [
                    $locale => [
                        'name' => $translation?->name ?? '',
                        'title' => $translation?->title ?? '',
                        'focus' => $translation?->focus ?? '',
                        'bio' => $translation?->bio ?? '',
                        'credentials' => $translation?->credentials ?? '',
                    ],
                ];
            }),
        ];
    }
}
