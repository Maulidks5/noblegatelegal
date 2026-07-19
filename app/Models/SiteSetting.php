<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;

class SiteSetting extends Model
{
    private const PUBLIC_CACHE_KEY = 'site-settings.public';

    protected $fillable = [
        'key',
        'value',
        'group',
        'label',
    ];

    public static function defaults(): array
    {
        return [
            'office_name' => 'Noblegate Legal',
            'logo_url' => '',
            'office_email' => 'info@noblegatelegal.com',
            'office_phone' => '+255 652 487 308',
            'office_whatsapp' => '+255 652 487 308',
            'office_address' => 'Paje & Jumbi-Makontena, Zanzibar',
            'business_hours' => 'Monday - Friday, 8:30 AM - 5:00 PM',
            'google_map_url' => '',
            'facebook_url' => '',
            'linkedin_url' => '',
            'instagram_url' => '',
            'notification_email' => 'info@noblegatelegal.com',
            'default_seo_title' => 'Noblegate Legal',
            'default_seo_description' => 'A modern, dynamic and client-focused law firm based in Zanzibar, Tanzania.',
            'footer_summary' => 'A modern, dynamic and client-focused law firm serving individuals, businesses, investors and corporate clients across Zanzibar and Tanzania.',
        ];
    }

    public static function publicValues(): array
    {
        try {
            if (! Schema::hasTable('site_settings')) {
                return self::defaults();
            }
        } catch (\Throwable) {
            return self::defaults();
        }

        return Cache::rememberForever(self::PUBLIC_CACHE_KEY, fn (): array => [
            ...self::defaults(),
            ...self::query()->pluck('value', 'key')->all(),
        ]);
    }

    protected static function booted(): void
    {
        static::saved(fn () => Cache::forget(self::PUBLIC_CACHE_KEY));
        static::deleted(fn () => Cache::forget(self::PUBLIC_CACHE_KEY));
    }
}
