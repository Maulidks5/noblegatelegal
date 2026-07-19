<?php

require dirname(__DIR__).'/vendor/autoload.php';

$app = require dirname(__DIR__).'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Http\Controllers\AdminLegalInsightCommentController;
use App\Http\Controllers\LegalInsightCommentController;
use App\Models\LegalInsight;
use App\Models\LegalInsightComment;
use App\Notifications\LegalInsightOfficialReply;
use App\Notifications\LegalInsightQuestionReceived;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;

Notification::fake();
DB::beginTransaction();

try {
    $insight = LegalInsight::where('slug', 'before-signing-a-business-contract')->firstOrFail();
    $request = Request::create('/legal-insights/'.$insight->slug.'/comments', 'POST', [
        'name' => 'Preproduction Test',
        'email' => 'qa@example.com',
        'body' => 'This is a workflow test question.',
        'website' => '',
        'locale' => 'en',
        'privacy_accepted' => '1',
    ]);

    app(LegalInsightCommentController::class)->store($request, $insight);
    $comment = $insight->comments()->latest('id')->firstOrFail();
    throw_unless($comment->status === 'pending', RuntimeException::class, 'Comment moderation status failed.');
    throw_unless(notificationWasSent(LegalInsightQuestionReceived::class), RuntimeException::class, 'Admin notification failed.');

    $replyRequest = Request::create('/admin/legal-insight-comments/'.$comment->id.'/reply', 'POST', [
        'body' => 'Official workflow test reply.',
    ]);
    app(AdminLegalInsightCommentController::class)->reply($replyRequest, $comment);
    $reply = LegalInsightComment::where('parent_id', $comment->id)->firstOrFail();
    throw_unless($reply->is_official && $reply->status === 'approved', RuntimeException::class, 'Official reply failed.');
    throw_unless(notificationWasSent(LegalInsightOfficialReply::class), RuntimeException::class, 'Client notification failed.');

    dump([
        'comment_moderation' => 'passed',
        'admin_notification' => 'passed',
        'official_reply' => 'passed',
        'client_notification' => 'passed',
    ]);
} finally {
    DB::rollBack();
}

function notificationWasSent(string $notificationClass): bool
{
    $fake = Notification::getFacadeRoot();
    $property = new ReflectionProperty($fake, 'notifications');
    $notifications = $property->getValue($fake);

    foreach ($notifications as $notifiable) {
        foreach ($notifiable as $sentByType) {
            if (! empty($sentByType[$notificationClass])) {
                return true;
            }
        }
    }

    return false;
}
