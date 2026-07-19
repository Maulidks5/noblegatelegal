<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration { public function up(): void { Schema::table('legal_insight_comments', fn (Blueprint $table) => $table->string('locale', 5)->default('en')->after('email')); } public function down(): void { Schema::table('legal_insight_comments', fn (Blueprint $table) => $table->dropColumn('locale')); } };
