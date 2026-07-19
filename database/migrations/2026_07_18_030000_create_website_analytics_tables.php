<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('website_visits', function (Blueprint $table): void {
            $table->id();
            $table->date('visit_date');
            $table->char('visitor_hash', 64);
            $table->string('locale', 5)->default('en');
            $table->string('first_path', 255);
            $table->unsignedInteger('page_views')->default(1);
            $table->timestamp('first_seen_at');
            $table->timestamp('last_seen_at');
            $table->unique(['visit_date', 'visitor_hash']);
            $table->index(['visit_date', 'locale']);
        });

        Schema::create('website_page_views', function (Blueprint $table): void {
            $table->id();
            $table->date('view_date');
            $table->string('path', 255);
            $table->string('locale', 5)->default('en');
            $table->unsignedBigInteger('views')->default(0);
            $table->unique(['view_date', 'path', 'locale']);
            $table->index('view_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('website_page_views');
        Schema::dropIfExists('website_visits');
    }
};
