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

        DB::table('website_page_translations')
            ->where('website_page_id', $pageId)
            ->get()
            ->each(function (object $translation): void {
                $content = json_decode($translation->content, true) ?? [];
                unset($content['explore_eyebrow'], $content['explore_title'], $content['highlight_cards']);

                DB::table('website_page_translations')
                    ->where('id', $translation->id)
                    ->update(['content' => json_encode($content, JSON_UNESCAPED_UNICODE)]);
            });
    }

    public function down(): void {}
};
