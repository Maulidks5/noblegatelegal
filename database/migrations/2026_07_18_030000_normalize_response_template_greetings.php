<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
return new class extends Migration {
    public function up(): void {
        DB::table('consultation_response_templates')->get()->each(function(object $template): void {
            $en=preg_replace('/^Dear \{\{client_name\}\},\s*/u','',$template->en_body);
            $sw=preg_replace('/^Mpendwa \{\{client_name\}\},\s*/u','',$template->sw_body);
            DB::table('consultation_response_templates')->where('id',$template->id)->update(['en_body'=>$en,'sw_body'=>$sw]);
        });
    }
    public function down(): void {}
};
