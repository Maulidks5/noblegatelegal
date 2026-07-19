<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('online_service_requests', 'reference')) {
            Schema::table('online_service_requests', function (Blueprint $table): void {
                $table->string('reference', 30)->nullable()->unique()->after('id');
                $table->string('locale', 2)->default('en')->after('reference');
            });
        }

        DB::table('online_service_requests')->orderBy('id')->each(function (object $request): void {
            DB::table('online_service_requests')->where('id', $request->id)->update([
                'reference' => sprintf('NLG-%s-%06d', date('Y', strtotime($request->created_at)), $request->id),
            ]);
        });
        DB::table('online_service_requests')->where('status', 'reviewed')->update(['status' => 'under_review']);
        DB::table('online_service_requests')->where('status', 'scheduled')->update(['status' => 'consultation_confirmed']);

        Schema::dropIfExists('online_service_request_messages');
        Schema::create('online_service_request_messages', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('online_service_request_id');
            $table->unsignedBigInteger('admin_user_id')->nullable();
            $table->string('type', 20)->default('reply');
            $table->string('recipient_email', 160)->nullable();
            $table->string('subject', 200)->nullable();
            $table->text('body');
            $table->string('attachment_path')->nullable();
            $table->string('attachment_name')->nullable();
            $table->string('delivery_status', 30)->default('not_applicable');
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();
            $table->index(['online_service_request_id', 'created_at'], 'request_messages_timeline');
            $table->foreign('online_service_request_id', 'osr_messages_request_fk')->references('id')->on('online_service_requests')->cascadeOnDelete();
            $table->foreign('admin_user_id', 'osr_messages_admin_fk')->references('id')->on('admin_users')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('online_service_request_messages');
        Schema::table('online_service_requests', fn (Blueprint $table) => $table->dropColumn(['reference', 'locale']));
    }
};
