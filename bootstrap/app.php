<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use App\Http\Middleware\EnsureAdminSession;
use App\Http\Middleware\EnsureSuperAdmin;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\SecurityHeaders;
use App\Http\Middleware\TrackWebsiteVisit;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'admin' => EnsureAdminSession::class,
            'super-admin' => EnsureSuperAdmin::class,
        ]);

        $middleware->web(append: [
            HandleInertiaRequests::class,
            SecurityHeaders::class,
            TrackWebsiteVisit::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (ThrottleRequestsException $exception, Request $request) {
            if (! $request->is('online-service-requests', 'contact-enquiries')) {
                return null;
            }

            $seconds = max(1, (int) ($exception->getHeaders()['Retry-After'] ?? 60));
            $minutes = max(1, (int) ceil($seconds / 60));
            $sw = $request->input('locale') === 'sw';
            $message = $sw
                ? "Umetuma maombi mengi kwa muda mfupi. Kwa usalama wa huduma, tafadhali subiri dakika {$minutes} kisha ujaribu tena. Taarifa ulizojaza zimehifadhiwa kwenye fomu."
                : "You have submitted several requests within a short period. To protect this service, please wait {$minutes} minute(s) and try again. Your form information has been retained.";

            return redirect()->back()
                ->withInput($request->except('document'))
                ->with('rate_limit', $message);
        });

        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*'),
        );
    })->create();
