<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('consultation_response_templates', function (Blueprint $table): void {
            $table->id();
            $table->string('key', 80)->unique();
            $table->string('name', 120);
            $table->string('en_subject', 200);
            $table->text('en_body');
            $table->string('sw_subject', 200);
            $table->text('sw_body');
            $table->string('default_status', 40)->default('under_review');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        $now = now();
        DB::table('consultation_response_templates')->insert([
            ['key'=>'received','name'=>'Request Received','en_subject'=>'{{reference}} — Request received and under review','en_body'=>'Dear {{client_name}},\n\nThank you for your request concerning {{service}}. Our legal team is reviewing the information provided and will advise you on the appropriate next step.','sw_subject'=>'{{reference}} — Ombi limepokelewa na linapitiwa','sw_body'=>'Mpendwa {{client_name}},\n\nAsante kwa ombi lako kuhusu {{service}}. Timu yetu ya sheria inapitia taarifa ulizotuma na itakushauri kuhusu hatua inayofaa kufuata.','default_status'=>'under_review','sort_order'=>10,'is_active'=>true,'created_at'=>$now,'updated_at'=>$now],
            ['key'=>'information','name'=>'Additional Information','en_subject'=>'{{reference}} — Additional information required','en_body'=>'Dear {{client_name}},\n\nTo assess your request properly, please provide the additional information or documents relevant to your matter.','sw_subject'=>'{{reference}} — Taarifa za ziada zinahitajika','sw_body'=>'Mpendwa {{client_name}},\n\nIli kutathmini ombi lako vizuri, tafadhali tuma taarifa au nyaraka za ziada zinazohusiana na suala lako.','default_status'=>'awaiting_client','sort_order'=>20,'is_active'=>true,'created_at'=>$now,'updated_at'=>$now],
            ['key'=>'consultation','name'=>'Consultation Proposal','en_subject'=>'{{reference}} — Consultation appointment proposal','en_body'=>'Dear {{client_name}},\n\nWe would like to propose a consultation appointment concerning {{service}}. Please confirm your availability or suggest an alternative time.','sw_subject'=>'{{reference}} — Pendekezo la muda wa ushauri','sw_body'=>'Mpendwa {{client_name}},\n\nTunapendekeza kupanga muda wa ushauri kuhusu {{service}}. Tafadhali thibitisha upatikanaji wako au pendekeza muda mwingine.','default_status'=>'consultation_proposed','sort_order'=>30,'is_active'=>true,'created_at'=>$now,'updated_at'=>$now],
            ['key'=>'office','name'=>'Office Visit Required','en_subject'=>'{{reference}} — Office visit required','en_body'=>'Dear {{client_name}},\n\nThe next step concerning {{service}} requires an office visit. Please contact us to arrange a suitable appointment and bring the relevant original documents.','sw_subject'=>'{{reference}} — Kufika ofisini kunahitajika','sw_body'=>'Mpendwa {{client_name}},\n\nHatua inayofuata kuhusu {{service}} inahitaji kufika ofisini. Tafadhali wasiliana nasi kupanga muda unaofaa na uje na nyaraka asili zinazohusika.','default_status'=>'office_visit','sort_order'=>40,'is_active'=>true,'created_at'=>$now,'updated_at'=>$now],
        ]);
    }

    public function down(): void { Schema::dropIfExists('consultation_response_templates'); }
};
