<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('website_pages', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->string('template', 80);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::create('website_page_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('website_page_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('title', 180);
            $table->string('meta_description', 220)->nullable();
            $table->json('content');

            $table->unique(['website_page_id', 'locale']);
        });

        Schema::create('media_assets', function (Blueprint $table): void {
            $table->id();
            $table->string('file_path');
            $table->string('file_name');
            $table->string('mime_type', 120);
            $table->unsignedBigInteger('size')->default(0);
            $table->string('alt_text')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('media_assets');
        Schema::dropIfExists('website_page_translations');
        Schema::dropIfExists('website_pages');
    }
};
