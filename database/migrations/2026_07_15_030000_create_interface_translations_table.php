<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('interface_translations', function (Blueprint $table): void {
            $table->id();
            $table->string('key', 160)->unique();
            $table->text('en');
            $table->text('sw');
            $table->string('group', 80)->default('General');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('interface_translations');
    }
};
