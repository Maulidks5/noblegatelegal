<?php

namespace App\Http\Controllers;

use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminSiteSettingController extends Controller
{
    public function edit(): Response
    {
        $settings = Schema::hasTable('site_settings')
            ? SiteSetting::query()
                ->orderBy('group')
                ->orderBy('id')
                ->get()
            : collect();

        if ($settings->isEmpty()) {
            $settings = collect($this->defaultRows());
        }

        return Inertia::render('Admin/Settings', [
            'settings' => $settings->map(fn ($setting): array => [
                'key' => $setting['key'] ?? $setting->key,
                'value' => $setting['value'] ?? $setting->value,
                'group' => $setting['group'] ?? $setting->group,
                'label' => $setting['label'] ?? $setting->label,
            ])->reject(fn (array $setting) => $setting['key'] === 'logo_url')->values(),
            'logoUrl' => SiteSetting::publicValues()['logo_url'] ?? '',
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        abort_unless(Schema::hasTable('site_settings'), 503, 'Run php artisan migrate before saving settings.');

        $validated = $request->validate([
            'settings' => ['required', 'array'],
            'settings.*.key' => ['required', 'string', 'max:120'],
            'settings.*.value' => ['nullable', 'string', 'max:1200'],
            'settings.*.group' => ['required', 'string', 'max:80'],
            'settings.*.label' => ['required', 'string', 'max:160'],
            'logo_upload' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $allowedKeys = array_keys(SiteSetting::defaults());

        foreach ($validated['settings'] as $setting) {
            if (! in_array($setting['key'], $allowedKeys, true)) {
                continue;
            }

            SiteSetting::updateOrCreate(
                ['key' => $setting['key']],
                [
                    'value' => $setting['value'] ?? '',
                    'group' => $setting['group'],
                    'label' => $setting['label'],
                ],
            );
        }

        if ($request->hasFile('logo_upload')) {
            $oldUrl = SiteSetting::query()->where('key', 'logo_url')->value('value');
            if ($oldUrl && str_starts_with($oldUrl, '/storage/branding/')) {
                Storage::disk('public')->delete(substr($oldUrl, strlen('/storage/')));
            }

            $path = $request->file('logo_upload')->store('branding', 'public');
            $url = '/storage/'.$path;
            SiteSetting::updateOrCreate(['key' => 'logo_url'], ['value' => $url, 'group' => 'Branding', 'label' => 'Website Logo']);
        }

        return back()->with('success', 'Website settings have been updated.');
    }

    private function defaultRows(): array
    {
        $labels = [
            'office_name' => ['General', 'Office Name'],
            'logo_url' => ['Branding', 'Website Logo'],
            'office_email' => ['Contact', 'Office Email'],
            'office_phone' => ['Contact', 'Office Phone'],
            'office_whatsapp' => ['Contact', 'WhatsApp Number'],
            'office_address' => ['Contact', 'Office Address'],
            'business_hours' => ['Contact', 'Business Hours'],
            'google_map_url' => ['Contact', 'Google Map URL'],
            'facebook_url' => ['Social Links', 'Facebook URL'],
            'linkedin_url' => ['Social Links', 'LinkedIn URL'],
            'instagram_url' => ['Social Links', 'Instagram URL'],
            'notification_email' => ['Notifications', 'Notification Email'],
            'default_seo_title' => ['SEO', 'Default SEO Title'],
            'default_seo_description' => ['SEO', 'Default SEO Description'],
            'footer_summary' => ['General', 'Footer Summary'],
        ];

        return collect(SiteSetting::defaults())
            ->map(fn (string $value, string $key): array => [
                'key' => $key,
                'value' => $value,
                'group' => $labels[$key][0],
                'label' => $labels[$key][1],
            ])
            ->values()
            ->all();
    }
}
