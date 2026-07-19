<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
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

        foreach (SiteSetting::defaults() as $key => $value) {
            [$group, $label] = $labels[$key];

            SiteSetting::firstOrCreate(
                ['key' => $key],
                [
                    'value' => $value,
                    'group' => $group,
                    'label' => $label,
                ],
            );
        }
    }
}
