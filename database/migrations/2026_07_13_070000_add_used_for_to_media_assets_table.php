<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('media_assets', 'used_for')) {
            Schema::table('media_assets', function (Blueprint $table): void {
                $table->string('used_for', 40)->default('General')->after('alt_text');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('media_assets', 'used_for')) {
            Schema::table('media_assets', function (Blueprint $table): void {
                $table->dropColumn('used_for');
            });
        }
    }
};
