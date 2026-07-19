<?php

namespace App\Http\Controllers;

use App\Models\ContactEnquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminContactEnquiryController extends Controller
{
    public function index(): Response
    {
        $enquiries = ContactEnquiry::query()
            ->where('status', '!=', 'closed')
            ->latest()
            ->paginate(12)
            ->through(fn (ContactEnquiry $enquiry): array => $this->serialize($enquiry));

        return Inertia::render('Admin/ContactEnquiriesIndex', [
            'enquiries' => $enquiries,
        ]);
    }

    public function show(ContactEnquiry $contactEnquiry): Response
    {
        return Inertia::render('Admin/ContactEnquiryShow', [
            'enquiry' => $this->serialize($contactEnquiry),
        ]);
    }

    public function update(Request $request, ContactEnquiry $contactEnquiry): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:new,reviewed,replied,closed'],
        ]);

        $contactEnquiry->update($validated);

        if ($validated['status'] === 'closed') {
            return redirect()->route('admin.request-archive.index')->with('success', 'Contact enquiry closed and moved to Archived Requests.');
        }

        return back()->with('success', 'Contact enquiry status has been updated.');
    }

    private function serialize(ContactEnquiry $enquiry): array
    {
        return [
            'id' => $enquiry->id,
            'name' => $enquiry->name,
            'email' => $enquiry->email,
            'subject' => $enquiry->subject,
            'message' => $enquiry->message,
            'status' => $enquiry->status ?? 'new',
            'created_at' => $enquiry->created_at?->format('M d, Y H:i'),
        ];
    }
}
