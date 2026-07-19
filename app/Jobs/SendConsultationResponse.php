<?php
namespace App\Jobs;
use App\Models\OnlineServiceRequestMessage;
use App\Notifications\ConsultationResponse;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Notification;
use Throwable;

class SendConsultationResponse implements ShouldQueue, ShouldBeUnique
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
    public int $tries=3;
    public array $backoff=[60,300,900];
    public int $uniqueFor=3600;
    public function __construct(public readonly int $messageId) {}
    public function uniqueId(): string { return 'consultation-response-'.$this->messageId; }
    public function handle(): void
    {
        $message=OnlineServiceRequestMessage::with('serviceRequest')->findOrFail($this->messageId);
        if($message->delivery_status==='sent') return;
        $message->update(['delivery_status'=>'sending','delivery_attempts'=>$message->delivery_attempts+1,'delivery_error'=>null]);
        Notification::route('mail',$message->recipient_email)->notify(new ConsultationResponse($message));
        $message->update(['delivery_status'=>'sent','sent_at'=>now(),'delivery_error'=>null]);
    }
    public function failed(?Throwable $exception): void
    {
        OnlineServiceRequestMessage::whereKey($this->messageId)->update(['delivery_status'=>'failed','delivery_error'=>str($exception?->getMessage()??'Email delivery failed.')->limit(500)]);
    }
}
