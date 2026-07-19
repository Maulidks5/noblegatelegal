<?php

namespace App\Notifications;

use App\Models\OnlineServiceRequestMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Storage;
use App\Models\SiteSetting;

class ConsultationResponse extends Notification
{
    use Queueable;

    public function __construct(private readonly OnlineServiceRequestMessage $response) {}
    public function via(object $notifiable): array { return ['mail']; }

    public function toMail(object $notifiable): MailMessage
    {
        $request = $this->response->serviceRequest;
        $settings = SiteSetting::publicValues();
        $sw = $request->locale === 'sw';
        $statusLabels = $sw ? [
            'new'=>'Mpya','under_review'=>'Linapitiwa','awaiting_client'=>'Inasubiri Taarifa za Mteja','consultation_proposed'=>'Ushauri Umependekezwa','consultation_confirmed'=>'Ushauri Umethibitishwa','office_visit'=>'Kufika Ofisini','completed'=>'Imekamilika','closed'=>'Imefungwa',
        ] : [
            'new'=>'New','under_review'=>'Under Review','awaiting_client'=>'Awaiting Client Information','consultation_proposed'=>'Consultation Proposed','consultation_confirmed'=>'Consultation Confirmed','office_visit'=>'Office Visit Required','completed'=>'Completed','closed'=>'Closed',
        ];
        $nextSteps = $sw ? [
            'awaiting_client'=>'Tafadhali jibu email hii na taarifa au nyaraka zilizoombwa.','consultation_proposed'=>'Tafadhali jibu email hii kuthibitisha upatikanaji wako au pendekeza muda mwingine.','consultation_confirmed'=>'Tafadhali hifadhi kumbukumbu hii na fuata maelekezo ya muda wa ushauri.','office_visit'=>'Tafadhali wasiliana na ofisi kupanga muda na uje na nyaraka zinazohusika.','completed'=>'Wasiliana nasi ikiwa unahitaji ufafanuzi au msaada mwingine.',
        ] : [
            'awaiting_client'=>'Please reply to this email with the requested information or documents.','consultation_proposed'=>'Please reply to confirm your availability or suggest an alternative time.','consultation_confirmed'=>'Please retain this reference and follow the consultation arrangements provided.','office_visit'=>'Please contact the office to arrange a suitable time and bring the relevant documents.','completed'=>'Contact us if you require clarification or further assistance.',
        ];
        $data = ['response'=>$this->response,'serviceRequest'=>$request,'settings'=>$settings,'sw'=>$sw,'statusLabel'=>$statusLabels[$request->status] ?? str($request->status)->replace('_',' ')->title(),'nextStep'=>$nextSteps[$request->status] ?? ($sw ? 'Jibu email hii ikiwa unahitaji ufafanuzi zaidi.' : 'Reply to this email if you require any clarification.')];

        $mail = (new MailMessage)
            ->subject($this->response->subject)
            ->replyTo('info@noblegatelegal.com', 'Noblegate Legal')
            ->view('emails.consultation-response', $data)
            ->text('emails.consultation-response-text', $data);

        if ($this->response->attachment_path && Storage::disk('local')->exists($this->response->attachment_path)) {
            $mail->attach(Storage::disk('local')->path($this->response->attachment_path), ['as' => $this->response->attachment_name]);
        }

        return $mail;
    }
}
