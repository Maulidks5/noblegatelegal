<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('contact_enquiries', 'status')) {
            Schema::table('contact_enquiries', function (Blueprint $table): void {
                $table->string('status', 40)->default('new')->after('message');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('contact_enquiries', 'status')) {
            Schema::table('contact_enquiries', function (Blueprint $table): void {
                $table->dropColumn('status');
            });
        }
    }
};
