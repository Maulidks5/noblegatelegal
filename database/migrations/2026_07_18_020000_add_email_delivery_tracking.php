<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void { Schema::table('online_service_request_messages', function(Blueprint $table): void { $table->unsignedInteger('delivery_attempts')->default(0)->after('delivery_status'); $table->string('delivery_error',500)->nullable()->after('delivery_attempts'); }); }
    public function down(): void { Schema::table('online_service_request_messages', fn(Blueprint $table)=>$table->dropColumn(['delivery_attempts','delivery_error'])); }
};
