<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('online_service_requests', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 120);
            $table->string('email', 160);
            $table->string('phone', 40);
            $table->string('location', 120)->nullable();
            $table->string('service_category', 120);
            $table->string('consultation_type', 80);
            $table->date('preferred_date')->nullable();
            $table->text('message');
            $table->string('document_path')->nullable();
            $table->string('status', 40)->default('new');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('online_service_requests');
    }
};
