<?php
namespace App\Http\Controllers;
use App\Models\LegalInsightCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
class AdminLegalInsightCategoryController extends Controller
{
    public function index(): Response { return Inertia::render('Admin/LegalInsightCategories', ['categories'=>LegalInsightCategory::with('translations')->orderBy('slug')->get()->map(fn($c)=>['id'=>$c->id,'slug'=>$c->slug,'is_active'=>$c->is_active,'en'=>$c->translation('en')?->name,'sw'=>$c->translation('sw')?->name,'insights_count'=>$c->insights()->count()])]); }
    public function store(Request $request): RedirectResponse { $data=$this->validateData($request); $category=LegalInsightCategory::create(['slug'=>$data['slug'],'is_active'=>$data['is_active']]); $this->translations($category,$data); return back()->with('success','Category created.'); }
    public function update(Request $request, LegalInsightCategory $category): RedirectResponse { $data=$this->validateData($request,$category->id); $category->update(['slug'=>$data['slug'],'is_active'=>$data['is_active']]); $this->translations($category,$data); return back()->with('success','Category updated.'); }
    public function destroy(LegalInsightCategory $category): RedirectResponse { abort_if($category->insights()->exists(),422,'Move lessons to another category before deleting this category.'); $category->delete(); return back()->with('success','Category deleted.'); }
    private function validateData(Request $request,?int $id=null): array { return $request->validate(['slug'=>['required','alpha_dash','max:120','unique:legal_insight_categories,slug,'.$id],'name_en'=>['required','string','max:150'],'name_sw'=>['required','string','max:150'],'is_active'=>['required','boolean']]); }
    private function translations(LegalInsightCategory $category,array $data): void { $category->translations()->updateOrCreate(['locale'=>'en'],['name'=>$data['name_en']]); $category->translations()->updateOrCreate(['locale'=>'sw'],['name'=>$data['name_sw']]); }
}
