<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Support\BrandedEmail;

class SubmissionReceived extends Notification
{
    use Queueable;

    public function __construct(private readonly string $name, private readonly string $type, private readonly string $language = 'en', private readonly ?string $reference = null) {}

    public function via(object $notifiable): array { return ['mail']; }

    public function toMail(object $notifiable): MailMessage
    {
        $sw=$this->language==='sw';
        $subject=$this->reference ? $this->reference.' — '.($sw?'Tumepokea Ombi Lako':'We Received Your Request') : ($sw?'Tumepokea Ujumbe Wako':'We Received Your Enquiry');
        return BrandedEmail::message($subject,['sw'=>$sw,'eyebrow'=>$sw?'Uthibitisho wa Ombi':'Request Confirmation','title'=>$sw?'Asante kwa kuwasiliana na Noblegate Legal.':'Thank you for contacting Noblegate Legal.','greeting'=>($sw?'Mpendwa ':'Dear ').$this->name.',','reference'=>$this->reference,'lines'=>$sw?['Tumepokea '.$this->type.'. Ofisi yetu itapitia taarifa ulizotuma na kuwasiliana nawe kuhusu hatua inayofaa kufuata.','Usitume nyaraka asili au taarifa nyeti sana kwa email isipokuwa umeombwa na ofisi.']:['We have received your '.$this->type.'. Our office will review the information and contact you regarding the appropriate next step.','Please do not send original or highly sensitive documents by email unless requested by our office.']]);
    }
}
