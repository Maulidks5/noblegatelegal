<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('site_settings')->updateOrInsert(
            ['key' => 'logo_url'],
            ['value' => '', 'group' => 'Branding', 'label' => 'Website Logo', 'created_at' => now(), 'updated_at' => now()],
        );
    }

    public function down(): void
    {
        DB::table('site_settings')->where('key', 'logo_url')->delete();
    }
};
