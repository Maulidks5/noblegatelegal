<?php
namespace App\Notifications;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Support\BrandedEmail;
class LegalInsightQuestionReceived extends Notification implements ShouldQueue
{
    use Queueable;
    public function __construct(private string $name, private string $email, private string $lesson, private int $commentId) {}
    public function via(object $notifiable): array { return ['mail']; }
    public function toMail(object $notifiable): MailMessage { return BrandedEmail::message('New Legal Insight Question',['sw'=>false,'eyebrow'=>'Admin Notification','title'=>'A reader submitted a legal question.','details'=>['Reader'=>$this->name,'Email'=>$this->email,'Lesson'=>$this->lesson],'lines'=>['The question is pending moderation and is not public yet. Review it before publishing or replying.'],'actionUrl'=>url('/admin/legal-insight-comments?status=pending'),'actionLabel'=>'Review and Reply','notice'=>'This notification is intended for authorised Noblegate Legal personnel only.']); }
}
