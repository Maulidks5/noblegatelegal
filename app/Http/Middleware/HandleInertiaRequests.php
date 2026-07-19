<?php

namespace App\Http\Middleware;

use App\Models\SiteSetting;
use App\Models\InterfaceTranslation;
use App\Models\ContactEnquiry;
use App\Models\OnlineServiceRequest;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $locale = $request->route('locale') ?: 'en';

        return [
            ...parent::share($request),
            'locale' => $locale,
            'availableLocales' => ['en', 'sw'],
            'translations' => fn () => InterfaceTranslation::forLocale($locale),
            'siteSettings' => fn () => SiteSetting::publicValues(),
            'adminUser' => fn () => $request->session()->get('admin_user'),
            'adminRequestCounts' => fn () => $request->is('admin', 'admin/*') && $request->session()->has('admin_user') ? [
                'online' => OnlineServiceRequest::where('status', 'new')->count(),
                'contact' => ContactEnquiry::where('status', 'new')->count(),
            ] : ['online' => 0, 'contact' => 0],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'rate_limit' => fn () => $request->session()->get('rate_limit'),
            ],
        ];
    }
}
