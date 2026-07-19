<?php

namespace App\Http\Controllers;

use App\Models\ContactEnquiry;
use App\Models\OnlineServiceRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminRequestArchiveController extends Controller
{
    public function index(): Response
    {
        $online = OnlineServiceRequest::query()->where('status', 'closed')->latest()->get()->map(fn (OnlineServiceRequest $item) => [
            'id' => $item->id,
            'type' => 'online',
            'reference' => $item->reference,
            'name' => $item->name,
            'email' => $item->email,
            'subject' => str($item->service_category)->replace('-', ' ')->title()->toString(),
            'closed_at' => $item->updated_at?->format('M d, Y H:i'),
            'view_url' => '/admin/online-requests/'.$item->id,
        ]);

        $contacts = ContactEnquiry::query()->where('status', 'closed')->latest()->get()->map(fn (ContactEnquiry $item) => [
            'id' => $item->id,
            'type' => 'contact',
            'reference' => sprintf('NLG-C-%s-%06d', $item->created_at->format('Y'), $item->id),
            'name' => $item->name,
            'email' => $item->email,
            'subject' => $item->subject,
            'closed_at' => $item->updated_at?->format('M d, Y H:i'),
            'view_url' => '/admin/contact-enquiries/'.$item->id,
        ]);

        return Inertia::render('Admin/RequestArchive', [
            'requests' => $online->concat($contacts)->sortByDesc('closed_at')->values(),
        ]);
    }

    public function restore(string $type, int $id): RedirectResponse
    {
        if ($type === 'online') {
            OnlineServiceRequest::query()->where('status', 'closed')->findOrFail($id)->update(['status' => 'under_review']);
        } elseif ($type === 'contact') {
            ContactEnquiry::query()->where('status', 'closed')->findOrFail($id)->update(['status' => 'reviewed']);
        } else {
            abort(404);
        }

        return back()->with('success', 'Request restored to the active list.');
    }

    public function destroy(string $type, int $id): RedirectResponse
    {
        if ($type === 'online') {
            $request = OnlineServiceRequest::query()->where('status', 'closed')->with('responses')->findOrFail($id);
            Storage::delete(array_values(array_filter([
                $request->document_path,
                ...$request->responses->pluck('attachment_path')->all(),
            ])));
            $request->delete();
        } elseif ($type === 'contact') {
            ContactEnquiry::query()->where('status', 'closed')->findOrFail($id)->delete();
        } else {
            abort(404);
        }

        return back()->with('success', 'Archived request and its stored files were permanently deleted.');
    }
}
