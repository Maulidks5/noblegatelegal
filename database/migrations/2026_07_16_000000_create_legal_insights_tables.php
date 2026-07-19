<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // MySQL may leave empty tables behind when a DDL constraint fails.
        Schema::dropIfExists('legal_insight_comments');
        Schema::dropIfExists('legal_insight_documents');
        Schema::dropIfExists('legal_insight_translations');
        Schema::dropIfExists('legal_insights');
        Schema::dropIfExists('legal_insight_category_translations');
        Schema::dropIfExists('legal_insight_categories');

        Schema::create('legal_insight_categories', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
        Schema::create('legal_insight_category_translations', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('legal_insight_category_id');
            $table->foreign('legal_insight_category_id', 'li_category_translation_category_fk')->references('id')->on('legal_insight_categories')->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('name');
            $table->unique(['legal_insight_category_id', 'locale'], 'insight_category_locale_unique');
        });
        Schema::create('legal_insights', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('legal_insight_category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('slug')->unique();
            $table->enum('status', ['draft', 'review', 'scheduled', 'published', 'archived'])->default('draft');
            $table->boolean('is_featured')->default(false);
            $table->boolean('comments_enabled')->default(true);
            $table->string('cover_image')->nullable();
            $table->string('video_url')->nullable();
            $table->string('author_name')->nullable();
            $table->string('author_title')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'published_at']);
        });
        Schema::create('legal_insight_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('legal_insight_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('title');
            $table->text('excerpt')->nullable();
            $table->longText('body');
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->unique(['legal_insight_id', 'locale'], 'insight_locale_unique');
        });
        Schema::create('legal_insight_documents', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('legal_insight_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('file_path');
            $table->string('mime_type')->nullable();
            $table->unsignedBigInteger('file_size')->nullable();
            $table->timestamps();
        });
        Schema::create('legal_insight_comments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('legal_insight_id')->constrained()->cascadeOnDelete();
            $table->foreignId('parent_id')->nullable()->constrained('legal_insight_comments')->cascadeOnDelete();
            $table->string('name');
            $table->string('email')->nullable();
            $table->text('body');
            $table->enum('status', ['pending', 'approved', 'spam', 'hidden'])->default('pending');
            $table->boolean('is_official')->default(false);
            $table->timestamps();
            $table->index(['legal_insight_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('legal_insight_comments');
        Schema::dropIfExists('legal_insight_documents');
        Schema::dropIfExists('legal_insight_translations');
        Schema::dropIfExists('legal_insights');
        Schema::dropIfExists('legal_insight_category_translations');
        Schema::dropIfExists('legal_insight_categories');
    }
};
