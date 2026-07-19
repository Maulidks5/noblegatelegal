<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

class TrackWebsiteVisit
{
    private const COOKIE = 'nlg_visitor';

    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (! $this->shouldTrack($request, $response)) {
            return $response;
        }

        $visitorId = $request->cookie(self::COOKIE) ?: (string) Str::uuid();
        $date = now()->toDateString();
        $locale = in_array($request->route('locale'), ['en', 'sw'], true) ? $request->route('locale') : 'en';
        $path = preg_replace('#^/(en|sw)(?=/|$)#', '', '/'.ltrim($request->path(), '/'));
        $path = in_array($path, ['', '//'], true) ? '/' : $path;

        try {
            if (Schema::hasTable('website_visits') && Schema::hasTable('website_page_views')) {
                $hash = hash('sha256', $date.'|'.$visitorId.'|'.config('app.key'));
                $now = now();

                DB::table('website_visits')->upsert([[
                    'visit_date' => $date,
                    'visitor_hash' => $hash,
                    'locale' => $locale,
                    'first_path' => $path,
                    'page_views' => 0,
                    'first_seen_at' => $now,
                    'last_seen_at' => $now,
                ]], ['visit_date', 'visitor_hash'], ['last_seen_at']);

                DB::table('website_visits')->where(['visit_date' => $date, 'visitor_hash' => $hash])
                    ->increment('page_views', 1, ['last_seen_at' => $now]);

                DB::table('website_page_views')->upsert([[
                    'view_date' => $date,
                    'path' => $path,
                    'locale' => $locale,
                    'views' => 0,
                ]], ['view_date', 'path', 'locale'], ['path']);

                DB::table('website_page_views')->where(['view_date' => $date, 'path' => $path, 'locale' => $locale])
                    ->increment('views');
            }
        } catch (Throwable $exception) {
            report($exception);
        }

        if (! $request->hasCookie(self::COOKIE)) {
            $response->headers->setCookie(cookie(self::COOKIE, $visitorId, 60 * 24 * 365, '/', null, $request->isSecure(), true, false, 'lax'));
        }

        return $response;
    }

    private function shouldTrack(Request $request, Response $response): bool
    {
        if (! $request->isMethod('GET') || $response->getStatusCode() !== 200 || $request->is('admin', 'admin/*', 'up', 'sitemap.xml')) {
            return false;
        }

        $agent = strtolower((string) $request->userAgent());

        return ! preg_match('/bot|crawler|spider|slurp|headless|lighthouse|preview/', $agent);
    }
}
