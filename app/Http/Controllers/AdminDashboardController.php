<?php

namespace App\Http\Controllers;

use App\Models\ContactEnquiry;
use App\Models\OnlineServiceRequest;
use App\Models\OnlineServiceRequestMessage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class AdminDashboardController extends Controller
{
    public function __invoke(): Response
    {
        $recentRequests = OnlineServiceRequest::query()
            ->where('status', '!=', 'closed')
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn (OnlineServiceRequest $request): array => [
                'id' => $request->id,
                'name' => $request->name,
                'service_category' => $request->service_category,
                'consultation_type' => $request->consultation_type,
                'status' => $request->status,
                'created_at' => $request->created_at?->format('M d, Y H:i'),
            ]);

        $recentEnquiries = ContactEnquiry::query()
            ->where('status', '!=', 'closed')
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn (ContactEnquiry $enquiry): array => [
                'id' => $enquiry->id,
                'name' => $enquiry->name,
                'email' => $enquiry->email,
                'subject' => $enquiry->subject,
                'status' => $enquiry->status ?? 'new',
                'created_at' => $enquiry->created_at?->format('M d, Y H:i'),
            ]);

        $stats = [
            'total' => OnlineServiceRequest::count(),
            'new' => OnlineServiceRequest::where('status', 'new')->count(),
            'reviewed' => OnlineServiceRequest::where('status', 'reviewed')->count(),
            'scheduled' => OnlineServiceRequest::where('status', 'scheduled')->count(),
            'closed' => OnlineServiceRequest::where('status', 'closed')->count(),
            'contact_total' => ContactEnquiry::count(),
            'contact_new' => ContactEnquiry::where('status', 'new')->count(),
            'active_online' => OnlineServiceRequest::where('status', '!=', 'closed')->count(),
            'active_contacts' => ContactEnquiry::where('status', '!=', 'closed')->count(),
            'archived_total' => OnlineServiceRequest::where('status', 'closed')->count() + ContactEnquiry::where('status', 'closed')->count(),
            'email_pending' => OnlineServiceRequestMessage::whereIn('delivery_status', ['queued','sending'])->count(),
            'email_failed' => OnlineServiceRequestMessage::where('delivery_status', 'failed')->count(),
        ];

        $analytics = $this->analytics();

        return Inertia::render('Admin/Dashboard', [
            'recentRequests' => $recentRequests,
            'recentEnquiries' => $recentEnquiries,
            'stats' => $stats,
            'analytics' => $analytics,
        ]);
    }

    private function analytics(): array
    {
        if (! Schema::hasTable('website_visits') || ! Schema::hasTable('website_page_views')) {
            return ['today' => 0, 'seven_days' => 0, 'thirty_days' => 0, 'page_views' => 0, 'conversion' => 0, 'top_pages' => [], 'languages' => ['en' => 0, 'sw' => 0], 'trend' => []];
        }

        $today = now()->toDateString();
        $sevenStart = now()->subDays(6)->toDateString();
        $thirtyStart = now()->subDays(29)->toDateString();
        $visitors30 = DB::table('website_visits')->whereBetween('visit_date', [$thirtyStart, $today])->count();
        $submissions30 = OnlineServiceRequest::whereDate('created_at', '>=', $thirtyStart)->count()
            + ContactEnquiry::whereDate('created_at', '>=', $thirtyStart)->count();
        $daily = DB::table('website_visits')->selectRaw('visit_date, count(*) as visitors')
            ->whereBetween('visit_date', [$sevenStart, $today])->groupBy('visit_date')->pluck('visitors', 'visit_date');
        $trend = collect(range(6, 0))->map(fn (int $days) => now()->subDays($days))->map(fn ($date) => [
            'date' => $date->format('D'),
            'visitors' => (int) ($daily[$date->toDateString()] ?? 0),
        ])->values();

        return [
            'today' => DB::table('website_visits')->where('visit_date', $today)->count(),
            'seven_days' => DB::table('website_visits')->whereBetween('visit_date', [$sevenStart, $today])->count(),
            'thirty_days' => $visitors30,
            'page_views' => (int) DB::table('website_page_views')->whereBetween('view_date', [$thirtyStart, $today])->sum('views'),
            'conversion' => $visitors30 > 0 ? round(($submissions30 / $visitors30) * 100, 1) : 0,
            'top_pages' => DB::table('website_page_views')->selectRaw('path, sum(views) as views')
                ->whereBetween('view_date', [$thirtyStart, $today])->groupBy('path')->orderByDesc('views')->limit(5)->get(),
            'languages' => [
                'en' => DB::table('website_visits')->whereBetween('visit_date', [$thirtyStart, $today])->where('locale', 'en')->count(),
                'sw' => DB::table('website_visits')->whereBetween('visit_date', [$thirtyStart, $today])->where('locale', 'sw')->count(),
            ],
            'trend' => $trend,
        ];
    }
}
