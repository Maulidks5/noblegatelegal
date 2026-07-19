<?php
namespace App\Support;
use App\Models\SiteSetting;
use Illuminate\Notifications\Messages\MailMessage;

class BrandedEmail
{
    public static function message(string $subject, array $content): MailMessage
    {
        $settings=SiteSetting::publicValues();
        $data=[...$content,'subject'=>$subject,'settings'=>$settings];
        return (new MailMessage)->subject($subject)->replyTo($settings['office_email'],'Noblegate Legal')->view('emails.branded',$data)->text('emails.branded-text',$data);
    }
}
