<?php

namespace App\Http\Controllers;

use App\Models\LegalInsight;
use App\Models\LegalInsightCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminLegalInsightController extends Controller
{
    public function index(): Response { return Inertia::render('Admin/LegalInsightsIndex', ['insights' => LegalInsight::with(['translations','category.translations'])->latest()->get()->map(fn ($i) => $this->serialize($i)), 'pendingComments' => \App\Models\LegalInsightComment::where('status','pending')->count()]); }
    public function create(): Response { return Inertia::render('Admin/LegalInsightForm', ['insight' => null, 'categories' => $this->categories()]); }
    public function edit(LegalInsight $legalInsight): Response { $legalInsight->load(['translations','documents']); return Inertia::render('Admin/LegalInsightForm', ['insight' => $this->serialize($legalInsight, true), 'categories' => $this->categories()]); }
    public function store(Request $request): RedirectResponse { $insight = LegalInsight::create($this->validatedBase($request)); $this->saveRelations($request, $insight); return redirect()->route('admin.legal-insights.edit', $insight)->with('success', 'Legal insight created.'); }
    public function update(Request $request, LegalInsight $legalInsight): RedirectResponse { $legalInsight->update($this->validatedBase($request)); $this->saveRelations($request, $legalInsight); return back()->with('success', 'Legal insight updated.'); }
    public function destroy(LegalInsight $legalInsight): RedirectResponse { if ($legalInsight->cover_image) Storage::disk('public')->delete($legalInsight->cover_image); foreach ($legalInsight->documents as $doc) Storage::disk('public')->delete($doc->file_path); $legalInsight->delete(); return redirect()->route('admin.legal-insights.index')->with('success', 'Legal insight deleted.'); }
    public function destroyDocument(LegalInsight $legalInsight, \App\Models\LegalInsightDocument $document): RedirectResponse { abort_unless($document->legal_insight_id === $legalInsight->id, 404); Storage::disk('public')->delete($document->file_path); $document->delete(); return back()->with('success','Supporting document deleted.'); }

    private function validatedBase(Request $request): array
    {
        $data = $request->validate(['slug'=>['required','string','max:180','alpha_dash','unique:legal_insights,slug,'.$request->route('legal_insight')?->id], 'legal_insight_category_id'=>['nullable','exists:legal_insight_categories,id'], 'status'=>['required','in:draft,review,scheduled,published,archived'], 'is_featured'=>['required','boolean'], 'comments_enabled'=>['required','boolean'], 'video_url'=>['nullable','url','max:500'], 'author_name'=>['nullable','string','max:120'], 'author_title'=>['nullable','string','max:120'], 'published_at'=>['nullable','date'], 'cover_image_upload'=>['nullable','image','mimes:jpg,jpeg,png,webp','max:8192'], 'documents.*'=>['nullable','file','mimes:pdf,doc,docx,ppt,pptx','max:15360'], 'document_names.*'=>['nullable','string','max:180'], 'translations.en.title'=>['required','string','max:200'], 'translations.en.excerpt'=>['nullable','string','max:500'], 'translations.en.body'=>['required','string'], 'translations.en.meta_title'=>['nullable','string','max:200'], 'translations.en.meta_description'=>['nullable','string','max:300'], 'translations.sw.title'=>['required','string','max:200'], 'translations.sw.excerpt'=>['nullable','string','max:500'], 'translations.sw.body'=>['required','string'], 'translations.sw.meta_title'=>['nullable','string','max:200'], 'translations.sw.meta_description'=>['nullable','string','max:300']]);
        return collect($data)->only(['slug','legal_insight_category_id','status','is_featured','comments_enabled','video_url','author_name','author_title','published_at'])->all();
    }
    private function saveRelations(Request $request, LegalInsight $insight): void
    {
        foreach (['en','sw'] as $locale) $insight->translations()->updateOrCreate(['locale'=>$locale], $request->input("translations.$locale"));
        if ($request->hasFile('cover_image_upload')) { if ($insight->cover_image) Storage::disk('public')->delete($insight->cover_image); $insight->update(['cover_image'=>$request->file('cover_image_upload')->store('legal-insights/covers','public')]); }
        foreach ($request->file('documents', []) as $index => $file) $insight->documents()->create(['name'=>$request->input("document_names.$index") ?: $file->getClientOriginalName(), 'file_path'=>$file->store('legal-insights/documents','public'), 'mime_type'=>$file->getMimeType(), 'file_size'=>$file->getSize()]);
    }
    private function categories() { return LegalInsightCategory::with('translations')->get()->map(fn ($c)=>['id'=>$c->id,'name'=>$c->translation('en')?->name]); }
    private function serialize(LegalInsight $i, bool $full=false): array { $base=['id'=>$i->id,'slug'=>$i->slug,'status'=>$i->status,'is_featured'=>$i->is_featured,'comments_enabled'=>$i->comments_enabled,'category'=>$i->category?->translation('en')?->name,'legal_insight_category_id'=>$i->legal_insight_category_id,'cover_image'=>$i->cover_image ? Storage::disk('public')->url($i->cover_image) : null,'video_url'=>$i->video_url,'author_name'=>$i->author_name,'author_title'=>$i->author_title,'published_at'=>$i->published_at?->format('Y-m-d\TH:i'),'title'=>$i->translation('en')?->title]; if (!$full) return $base; $base['translations']=collect(['en','sw'])->mapWithKeys(fn ($l)=>[$l=>['title'=>$i->translation($l)?->title ?? '','excerpt'=>$i->translation($l)?->excerpt ?? '','body'=>$i->translation($l)?->body ?? '','meta_title'=>$i->translation($l)?->meta_title ?? '','meta_description'=>$i->translation($l)?->meta_description ?? '']]); $base['documents']=$i->documents->map(fn ($d)=>['id'=>$d->id,'name'=>$d->name,'url'=>Storage::disk('public')->url($d->file_path)]); return $base; }
}
