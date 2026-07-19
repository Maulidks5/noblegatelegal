<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            SiteSettingSeeder::class,
            LegalServiceSeeder::class,
            WebsitePageSeeder::class,
            SwahiliContentSeeder::class,
            InterfaceTranslationSeeder::class,
            LegalInsightCategorySeeder::class,
            SampleLegalInsightSeeder::class,
        ]);
    }
}
