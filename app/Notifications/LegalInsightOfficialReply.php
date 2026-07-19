<?php
namespace App\Notifications;
use App\Support\BrandedEmail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
class LegalInsightOfficialReply extends Notification implements ShouldQueue
{
    use Queueable;
    public function __construct(private string $name, private string $lesson, private string $slug, private string $language) {}
    public function via(object $notifiable): array { return ['mail']; }
    public function toMail(object $notifiable): MailMessage
    {
        $sw=$this->language==='sw';
        return BrandedEmail::message($sw?'Swali Lako Limejibiwa — Noblegate Legal':'Your Question Has Been Answered — Noblegate Legal',[
            'sw'=>$sw,'eyebrow'=>$sw?'Jibu Rasmi':'Official Reply','title'=>$sw?'Jibu rasmi limechapishwa.':'An official reply has been published.',
            'greeting'=>($sw?'Mpendwa ':'Dear ').$this->name.',','details'=>[($sw?'Somo':'Lesson')=>$this->lesson],
            'lines'=>[$sw?'Noblegate Legal imejibu swali lako. Tumia kiungo hapa chini kusoma jibu kwenye somo husika.':'Noblegate Legal has responded to your question. Use the link below to read the reply in context.'],
            'actionUrl'=>url('/'.($sw?'sw':'en').'/legal-insights/'.$this->slug),'actionLabel'=>$sw?'Soma Jibu Rasmi':'Read the Official Reply',
            'notice'=>$sw?'Maudhui ya elimu hayachukui nafasi ya ushauri wa kisheria unaohusu mazingira yako maalum.':'Educational content does not replace legal advice tailored to your specific circumstances.',
        ]);
    }
}
