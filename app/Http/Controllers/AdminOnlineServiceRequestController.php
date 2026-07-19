<?php

namespace App\Http\Controllers;

use App\Models\OnlineServiceRequest;
use App\Models\OnlineServiceRequestMessage;
use App\Models\ConsultationResponseTemplate;
use App\Jobs\SendConsultationResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminOnlineServiceRequestController extends Controller
{
    public function index(): Response
    {
        $requests = OnlineServiceRequest::query()
            ->where('status', '!=', 'closed')
            ->latest()
            ->paginate(12)
            ->through(fn (OnlineServiceRequest $request): array => [
                'id' => $request->id,
                'reference' => $request->reference,
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                'service_category' => $request->service_category,
                'consultation_type' => $request->consultation_type,
                'status' => $request->status,
                'created_at' => $request->created_at?->format('M d, Y H:i'),
            ]);

        return Inertia::render('Admin/OnlineRequestsIndex', [
            'requests' => $requests,
        ]);
    }

    public function show(OnlineServiceRequest $onlineServiceRequest): Response
    {
        $onlineServiceRequest->load('responses.admin');
        return Inertia::render('Admin/OnlineRequestShow', [
            'templates' => ConsultationResponseTemplate::where('is_active', true)->orderBy('sort_order')->get(['id','key','name','en_subject','en_body','sw_subject','sw_body','default_status']),
            'request' => [
                'id' => $onlineServiceRequest->id,
                'reference' => $onlineServiceRequest->reference,
                'locale' => $onlineServiceRequest->locale,
                'name' => $onlineServiceRequest->name,
                'email' => $onlineServiceRequest->email,
                'phone' => $onlineServiceRequest->phone,
                'location' => $onlineServiceRequest->location,
                'service_category' => $onlineServiceRequest->service_category,
                'consultation_type' => $onlineServiceRequest->consultation_type,
                'preferred_date' => $onlineServiceRequest->preferred_date?->format('M d, Y'),
                'message' => $onlineServiceRequest->message,
                'document_path' => $onlineServiceRequest->document_path,
                'status' => $onlineServiceRequest->status,
                'created_at' => $onlineServiceRequest->created_at?->format('M d, Y H:i'),
                'responses' => $onlineServiceRequest->responses->map(fn (OnlineServiceRequestMessage $message): array => [
                    'id' => $message->id, 'type' => $message->type, 'subject' => $message->subject, 'body' => $message->body,
                    'recipient_email' => $message->recipient_email, 'attachment_name' => $message->attachment_name,
                    'delivery_status' => $message->delivery_status, 'delivery_attempts' => $message->delivery_attempts, 'delivery_error' => $message->delivery_error,
                    'sent_at' => $message->sent_at?->format('M d, Y H:i'),
                    'created_at' => $message->created_at?->format('M d, Y H:i'), 'admin_name' => $message->admin?->name ?? 'Noblegate Legal',
                ]),
            ],
        ]);
    }

    public function update(Request $request, OnlineServiceRequest $onlineServiceRequest): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,under_review,awaiting_client,consultation_proposed,consultation_confirmed,office_visit,completed,closed'],
        ]);

        $onlineServiceRequest->update($validated);

        if ($validated['status'] === 'closed') {
            return redirect()->route('admin.request-archive.index')->with('success', 'Request closed and moved to Archived Requests.');
        }

        return back()->with('success', 'Request status has been updated.');
    }

    public function respond(Request $request, OnlineServiceRequest $onlineServiceRequest): RedirectResponse
    {
        $validated = $request->validate([
            'subject' => ['nullable', 'string', 'max:200'],
            'body' => ['required', 'string', 'max:5000'],
            'status' => ['required', 'in:new,under_review,awaiting_client,consultation_proposed,consultation_confirmed,office_visit,completed,closed'],
            'attachment' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png', 'max:10240'],
        ]);
        $path = $request->hasFile('attachment') ? $request->file('attachment')->store('consultation-responses') : null;
        $message = $onlineServiceRequest->responses()->create([
            'admin_user_id' => $request->session()->get('admin_user.id'), 'type' => 'reply',
            'recipient_email' => $onlineServiceRequest->email,
            'subject' => filled($validated['subject'] ?? null) ? $validated['subject'] : $onlineServiceRequest->reference.' — Noblegate Legal Response',
            'body' => $validated['body'], 'attachment_path' => $path,
            'attachment_name' => $request->file('attachment')?->getClientOriginalName(),
            'delivery_status' => 'queued',
        ]);
        $onlineServiceRequest->update(['status' => $validated['status']]);

        SendConsultationResponse::dispatchSync($message->id);
        $message->refresh();

        $success = $message->delivery_status === 'sent'
            ? 'Reply sent successfully to '.$onlineServiceRequest->email.'.'
            : 'The reply was saved, but email delivery failed. Please use Retry Email.';

        if ($validated['status'] === 'closed') {
            return redirect()->route('admin.request-archive.index')->with('success', $success.' The request was moved to the archive.');
        }

        return back()->with('success', $success);
    }

    public function retry(OnlineServiceRequest $onlineServiceRequest, OnlineServiceRequestMessage $message): RedirectResponse
    {
        abort_unless($message->online_service_request_id === $onlineServiceRequest->id, 404);
        abort_unless($message->type === 'reply' && $message->delivery_status === 'failed', 422);
        $message->update(['delivery_status'=>'queued','delivery_error'=>null]);
        SendConsultationResponse::dispatchSync($message->id);
        $message->refresh();
        return back()->with('success', $message->delivery_status === 'sent'
            ? 'Email sent successfully to '.$onlineServiceRequest->email.'.'
            : 'Email delivery failed again. Please verify the mail server settings.');
    }

    public function download(OnlineServiceRequest $onlineServiceRequest): StreamedResponse|RedirectResponse
    {
        if (! $onlineServiceRequest->document_path || ! Storage::exists($onlineServiceRequest->document_path)) {
            return back()->withErrors([
                'document' => 'The requested document could not be found.',
            ]);
        }

        return Storage::download($onlineServiceRequest->document_path);
    }
}
