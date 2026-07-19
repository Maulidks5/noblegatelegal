<?php
namespace App\Http\Controllers;
use App\Models\LegalInsight;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use App\Models\SiteSetting;
use App\Notifications\LegalInsightQuestionReceived;
use Illuminate\Support\Facades\Notification;
class LegalInsightCommentController extends Controller
{
    public function store(Request $request, LegalInsight $insight): RedirectResponse
    {
        abort_unless($insight->status === 'published' && $insight->comments_enabled, 404);
        $validated = $request->validate(['name' => ['required','string','max:100'], 'email' => ['required','email','max:180'], 'body' => ['required','string','max:2000'], 'website' => ['nullable','max:0'], 'locale' => ['nullable','in:en,sw'], 'privacy_accepted' => ['accepted']]);
        app()->setLocale($validated['locale'] ?? 'en');
        $comment = $insight->comments()->create(['name' => $validated['name'], 'email' => $validated['email'], 'locale' => $validated['locale'] ?? 'en', 'body' => $validated['body'], 'status' => 'pending']);
        $notificationEmail = SiteSetting::publicValues()['notification_email'] ?? null;
        if (filter_var($notificationEmail, FILTER_VALIDATE_EMAIL)) {
            $title = $insight->loadMissing('translations')->translation($validated['locale'] ?? 'en')?->title ?? $insight->slug;
            Notification::route('mail', $notificationEmail)->notify(new LegalInsightQuestionReceived($comment->name, $comment->email, $title, $comment->id));
        }
        return back()->with('success', app()->getLocale() === 'sw' ? 'Swali lako limepokelewa na litasomwa kabla ya kuchapishwa.' : 'Your question has been received and will be reviewed before publication.');
    }
}
