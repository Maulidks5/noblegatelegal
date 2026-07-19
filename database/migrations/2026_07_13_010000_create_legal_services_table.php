<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('legal_services', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->string('icon', 80)->default('scale');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::create('legal_service_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('legal_service_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('title', 180);
            $table->text('summary');
            $table->text('description');
            $table->string('meta_description', 220)->nullable();

            $table->unique(['legal_service_id', 'locale']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('legal_service_translations');
        Schema::dropIfExists('legal_services');
    }
};
