<?php

namespace App\Http\Controllers;

use App\Models\ContactEnquiry;
use App\Models\SiteSetting;
use App\Notifications\NewWebsiteSubmission;
use App\Notifications\SubmissionReceived;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class ContactEnquiryController extends Controller
{
    public function __invoke(Request $request): RedirectResponse
    {
        app()->setLocale($request->input('locale') === 'sw' ? 'sw' : 'en');
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'subject' => ['required', 'string', 'max:180'],
            'message' => ['required', 'string', 'max:3000'],
            'locale' => ['required', 'in:en,sw'],
        ]);

        $locale = $validated['locale'];
        unset($validated['locale']);
        $enquiry = ContactEnquiry::create($validated);
        $reference = sprintf('NLG-C-%s-%06d', now()->format('Y'), $enquiry->id);
        $notificationEmail = SiteSetting::publicValues()['notification_email'] ?? null;

        if (filter_var($notificationEmail, FILTER_VALIDATE_EMAIL)) {
            Notification::route('mail', $notificationEmail)->notify(new NewWebsiteSubmission(
                'New contact enquiry from '.$enquiry->name,
                ['Reference' => $reference, 'Email' => $enquiry->email, 'Subject' => $enquiry->subject],
                '/admin/contact-enquiries/'.$enquiry->id,
            ));
        }

        Notification::route('mail', $enquiry->email)->notify(new SubmissionReceived($enquiry->name, $locale === 'sw' ? 'ujumbe wako' : 'enquiry', $locale, $reference));

        return back()->with('success', $locale === 'sw'
            ? 'Ujumbe wako umepokelewa. Kumbukumbu yako ni '.$reference.'. Tutakujibu ndani ya siku moja ya kazi.'
            : 'Your enquiry has been received. Your reference is '.$reference.'. We will respond within one business day.');
    }
}
