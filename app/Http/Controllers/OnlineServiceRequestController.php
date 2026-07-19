<?php

namespace App\Http\Controllers;

use App\Models\OnlineServiceRequest;
use App\Models\SiteSetting;
use App\Notifications\NewWebsiteSubmission;
use App\Notifications\SubmissionReceived;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\Rule;

class OnlineServiceRequestController extends Controller
{
    public function __invoke(Request $request): RedirectResponse
    {
        app()->setLocale($request->input('locale') === 'sw' ? 'sw' : 'en');
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['required', 'string', 'max:40'],
            'location' => ['nullable', 'string', 'max:120'],
            'service_category' => ['required', 'string', 'max:120', Rule::exists('legal_services', 'slug')->where('is_published', true)],
            'consultation_type' => ['required', 'string', 'max:80'],
            'preferred_date' => ['nullable', 'date'],
            'message' => ['required', 'string', 'max:4000'],
            'document' => ['nullable', 'file', 'mimetypes:application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png', 'mimes:pdf,doc,docx,jpg,jpeg,png', 'max:10240'],
            'locale' => ['required', 'in:en,sw'],
        ]);

        $documentPath = null;

        if ($request->hasFile('document')) {
            $documentPath = $request->file('document')->store('online-service-documents');
        }

        $locale = $validated['locale'];
        unset($validated['document'], $validated['locale']);
        $validated['location'] = filled($validated['location'] ?? null) ? $validated['location'] : null;
        $validated['preferred_date'] = filled($validated['preferred_date'] ?? null) ? $validated['preferred_date'] : null;

        $serviceRequest = OnlineServiceRequest::create([
            ...$validated,
            'locale' => $locale,
            'document_path' => $documentPath,
            'status' => 'new',
        ]);

        $notificationEmail = SiteSetting::publicValues()['notification_email'] ?? null;

        if (filter_var($notificationEmail, FILTER_VALIDATE_EMAIL)) {
            Notification::route('mail', $notificationEmail)->notify(new NewWebsiteSubmission(
                'New online legal service request from '.$serviceRequest->name,
                ['Email' => $serviceRequest->email, 'Phone' => $serviceRequest->phone, 'Service' => $serviceRequest->service_category],
                '/admin/online-requests/'.$serviceRequest->id,
            ));
        }

        Notification::route('mail', $serviceRequest->email)
            ->notify(new SubmissionReceived($serviceRequest->name, $locale === 'sw' ? 'ombi lako la huduma ya kisheria mtandaoni' : 'online legal service request', $locale, $serviceRequest->reference));

        return back()->with('success', $locale === 'sw'
            ? 'Ombi lako limepokelewa kwa mafanikio. Kumbukumbu yako ni '.$serviceRequest->reference.'. Tumetuma uthibitisho kwenye email yako.'
            : 'Your request has been received successfully. Your reference is '.$serviceRequest->reference.'. A confirmation has been sent to your email.');
    }
}
