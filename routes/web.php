<?php

use App\Http\Controllers\ContactEnquiryController;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminContactEnquiryController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\AdminOnlineServiceRequestController;
use App\Http\Controllers\AdminProfileController;
use App\Http\Controllers\AdminServiceController;
use App\Http\Controllers\AdminTeamMemberController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\AdminWebsitePageController;
use App\Http\Controllers\OnlineServiceRequestController;
use App\Http\Controllers\PublicPageController;
use App\Http\Controllers\PublicServiceController;
use App\Http\Controllers\PublicTeamController;
use App\Http\Controllers\AdminSiteSettingController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\PublicLegalInsightController;
use App\Http\Controllers\LegalInsightCommentController;
use App\Http\Controllers\AdminLegalInsightController;
use App\Http\Controllers\AdminLegalInsightCommentController;
use App\Http\Controllers\AdminLegalInsightCategoryController;
use App\Http\Controllers\AdminConsultationResponseTemplateController;
use App\Http\Controllers\AdminRequestArchiveController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/en');
Route::redirect('/about', '/en/about');
Route::redirect('/services', '/en/services');
Route::redirect('/investment-advisory', '/en/investment-advisory');
Route::redirect('/online-services', '/en/online-services');
Route::redirect('/team', '/en/team');
Route::redirect('/contact', '/en/contact');
Route::redirect('/practice-areas/{slug}', '/en/practice-areas/{slug}');
Route::redirect('/legal-insights', '/en/legal-insights');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

Route::prefix('{locale}')
    ->where(['locale' => 'en|sw'])
    ->group(function (): void {
        Route::get('/', fn (PublicPageController $controller, Request $request) => $controller->show($request, 'home', 'Home'))->name('home');
        Route::get('/about', fn (PublicPageController $controller, Request $request) => $controller->show($request, 'about', 'About'))->name('about');
        Route::get('/services', [PublicServiceController::class, 'index'])->name('services');
        Route::get('/investment-advisory', fn (PublicPageController $controller, Request $request) => $controller->show($request, 'investment-advisory', 'InvestmentAdvisory'))->name('investment-advisory');
        Route::get('/online-services', fn (PublicPageController $controller, Request $request) => $controller->show($request, 'online-services', 'OnlineServices'))->name('online-services');
        Route::get('/team', PublicTeamController::class)->name('team');
        Route::get('/contact', fn (PublicPageController $controller, Request $request) => $controller->show($request, 'contact', 'Contact'))->name('contact');
        Route::get('/practice-areas/{slug}', [PublicServiceController::class, 'show'])->name('practice-areas.show');
        Route::get('/legal-insights', [PublicLegalInsightController::class, 'index'])->name('legal-insights.index');
        Route::get('/legal-insights/{slug}', [PublicLegalInsightController::class, 'show'])->name('legal-insights.show');
    });

Route::post('/contact-enquiries', ContactEnquiryController::class)
    ->middleware('throttle:5,1')
    ->name('contact-enquiries.store');

Route::post('/online-service-requests', OnlineServiceRequestController::class)
    ->middleware('throttle:5,1')
    ->name('online-service-requests.store');
Route::post('/legal-insights/{insight:slug}/comments', [LegalInsightCommentController::class, 'store'])->middleware('throttle:3,10')->name('legal-insights.comments.store');

Route::get('/admin/login', [AdminAuthController::class, 'create'])
    ->name('admin.login');
Route::post('/admin/login', [AdminAuthController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('admin.login.store');

Route::middleware('admin')->prefix('admin')->name('admin.')->group(function (): void {
    Route::post('/logout', [AdminAuthController::class, 'destroy'])->name('logout');
    Route::post('/session/ping', fn () => response()->noContent())->name('session.ping');
    Route::get('/profile', [AdminProfileController::class, 'edit'])->name('profile.edit');
    Route::put('/profile', [AdminProfileController::class, 'updateDetails'])->name('profile.update');
    Route::put('/profile/password', [AdminProfileController::class, 'updatePassword'])->name('profile.password.update');
    Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
    Route::get('/online-requests', [AdminOnlineServiceRequestController::class, 'index'])
        ->name('online-requests.index');
    Route::get('/online-requests/{onlineServiceRequest}', [AdminOnlineServiceRequestController::class, 'show'])
        ->name('online-requests.show');
    Route::patch('/online-requests/{onlineServiceRequest}', [AdminOnlineServiceRequestController::class, 'update'])
        ->name('online-requests.update');
    Route::get('/online-requests/{onlineServiceRequest}/document', [AdminOnlineServiceRequestController::class, 'download'])
        ->name('online-requests.document');
    Route::post('/online-requests/{onlineServiceRequest}/responses', [AdminOnlineServiceRequestController::class, 'respond'])
        ->name('online-requests.responses.store');
    Route::post('/online-requests/{onlineServiceRequest}/responses/{message}/retry', [AdminOnlineServiceRequestController::class, 'retry'])->name('online-requests.responses.retry');
    Route::resource('response-templates', AdminConsultationResponseTemplateController::class)->only(['index','store','update','destroy'])->parameters(['response-templates'=>'template']);
    Route::get('/contact-enquiries', [AdminContactEnquiryController::class, 'index'])
        ->name('contact-enquiries.index');
    Route::get('/contact-enquiries/{contactEnquiry}', [AdminContactEnquiryController::class, 'show'])
        ->name('contact-enquiries.show');
    Route::patch('/contact-enquiries/{contactEnquiry}', [AdminContactEnquiryController::class, 'update'])
        ->name('contact-enquiries.update');
    Route::get('/request-archive', [AdminRequestArchiveController::class, 'index'])->name('request-archive.index');
    Route::patch('/request-archive/{type}/{id}/restore', [AdminRequestArchiveController::class, 'restore'])
        ->whereIn('type', ['online', 'contact'])->name('request-archive.restore');
    Route::delete('/request-archive/{type}/{id}', [AdminRequestArchiveController::class, 'destroy'])
        ->whereIn('type', ['online', 'contact'])->middleware('super-admin')->name('request-archive.destroy');
    Route::get('/pages', [AdminWebsitePageController::class, 'index'])->name('pages.index');
    Route::get('/pages/{page}/edit', [AdminWebsitePageController::class, 'edit'])->name('pages.edit');
    Route::put('/pages/{page}', [AdminWebsitePageController::class, 'update'])->name('pages.update');
    Route::middleware('super-admin')->group(function (): void {
        Route::get('/settings', [AdminSiteSettingController::class, 'edit'])->name('settings.edit');
        Route::put('/settings', [AdminSiteSettingController::class, 'update'])->name('settings.update');
    });
    Route::resource('services', AdminServiceController::class)->except(['show']);
    Route::resource('team-members', AdminTeamMemberController::class)->except(['show']);
    Route::resource('legal-insights', AdminLegalInsightController::class)->except(['show']);
    Route::delete('/legal-insights/{legal_insight}/documents/{document}', [AdminLegalInsightController::class, 'destroyDocument'])->name('legal-insights.documents.destroy');
    Route::resource('legal-insight-categories', AdminLegalInsightCategoryController::class)->only(['index','store','update','destroy'])->parameters(['legal-insight-categories'=>'category']);
    Route::get('/legal-insight-comments', [AdminLegalInsightCommentController::class, 'index'])->name('legal-insight-comments.index');
    Route::patch('/legal-insight-comments/{comment}', [AdminLegalInsightCommentController::class, 'update'])->name('legal-insight-comments.update');
    Route::post('/legal-insight-comments/{comment}/reply', [AdminLegalInsightCommentController::class, 'reply'])->name('legal-insight-comments.reply');
    Route::middleware('super-admin')->resource('users', AdminUserController::class)->except(['show']);
});

Route::fallback(fn () => Inertia::render('NotFound')->toResponse(request())->setStatusCode(404));
