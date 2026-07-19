<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class InterfaceTranslation extends Model
{
    protected $fillable = ['key', 'en', 'sw', 'group'];

    public static function forLocale(string $locale): array
    {
        $column = $locale === 'sw' ? 'sw' : 'en';

        try {
            return Cache::rememberForever("interface-translations.{$column}", fn (): array => self::query()->pluck($column, 'key')->all());
        } catch (\Throwable) {
            return [];
        }
    }

    protected static function booted(): void
    {
        $clear = function (): void {
            Cache::forget('interface-translations.en');
            Cache::forget('interface-translations.sw');
        };

        static::saved($clear);
        static::deleted($clear);
    }
}
