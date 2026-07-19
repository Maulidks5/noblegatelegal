<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $pageId = DB::table('website_pages')->where('slug', 'home')->value('id');

        if (! $pageId) {
            return;
        }

        $heroContent = [
            'en' => [
                'hero_trust_line' => 'Zanzibar, Tanzania • Confidential consultations',
                'primary_cta_label' => 'Book a Confidential Consultation',
                'secondary_cta_label' => 'Explore Our Services',
            ],
            'sw' => [
                'hero_trust_line' => 'Zanzibar, Tanzania • Ushauri wa siri',
                'primary_cta_label' => 'Panga Ushauri wa Siri',
                'secondary_cta_label' => 'Angalia Huduma Zetu',
            ],
        ];

        foreach ($heroContent as $locale => $values) {
            $translation = DB::table('website_page_translations')
                ->where('website_page_id', $pageId)
                ->where('locale', $locale)
                ->first();

            if (! $translation) {
                continue;
            }

            $content = json_decode($translation->content, true) ?? [];

            DB::table('website_page_translations')
                ->where('id', $translation->id)
                ->update([
                    'content' => json_encode(array_merge($content, $values), JSON_UNESCAPED_UNICODE),
                ]);
        }
    }

    public function down(): void {}
};
