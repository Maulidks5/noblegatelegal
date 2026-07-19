<?php
require dirname(__DIR__).'/vendor/autoload.php';
$app=require dirname(__DIR__).'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Http\Controllers\OnlineServiceRequestController;
use App\Models\LegalService;
use App\Models\OnlineServiceRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;

Notification::fake();
$service=LegalService::where('is_published',true)->firstOrFail();
$results=[];
DB::beginTransaction();
try {
    foreach(['en','sw'] as $locale) {
        $request=Request::create('/online-service-requests','POST',[
            'name'=>'Submission Test '.strtoupper($locale),'email'=>"qa-{$locale}@example.com",'phone'=>'+255 652 487 308',
            'location'=>'','service_category'=>$service->slug,'consultation_type'=>$locale==='sw'?'Ofisi itaelekeza':'Office to advise',
            'preferred_date'=>'','message'=>'End-to-end online request submission test.','website'=>'','locale'=>$locale,
        ]);
        app(OnlineServiceRequestController::class)($request);
        $saved=OnlineServiceRequest::where('email',"qa-{$locale}@example.com")->latest()->firstOrFail();
        $results[$locale]=['saved'=>true,'reference'=>$saved->reference,'locale'=>$saved->locale,'status'=>$saved->status];
    }
    dump($results);
} finally { DB::rollBack(); }
