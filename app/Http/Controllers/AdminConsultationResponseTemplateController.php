<?php
namespace App\Http\Controllers;
use App\Models\ConsultationResponseTemplate;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminConsultationResponseTemplateController extends Controller
{
    public function index(): Response { return Inertia::render('Admin/ResponseTemplates', ['templates'=>ConsultationResponseTemplate::orderBy('sort_order')->get()]); }
    public function store(Request $request): RedirectResponse { ConsultationResponseTemplate::create($this->validated($request)); return back()->with('success','Response template created.'); }
    public function update(Request $request, ConsultationResponseTemplate $template): RedirectResponse { $template->update($this->validated($request,$template)); return back()->with('success','Response template updated.'); }
    public function destroy(ConsultationResponseTemplate $template): RedirectResponse { $template->delete(); return back()->with('success','Response template deleted.'); }
    private function validated(Request $request, ?ConsultationResponseTemplate $template=null): array
    {
        return $request->validate(['key'=>['required','alpha_dash','max:80',Rule::unique('consultation_response_templates','key')->ignore($template)],'name'=>['required','string','max:120'],'en_subject'=>['required','string','max:200'],'en_body'=>['required','string','max:5000'],'sw_subject'=>['required','string','max:200'],'sw_body'=>['required','string','max:5000'],'default_status'=>['required',Rule::in(['new','under_review','awaiting_client','consultation_proposed','consultation_confirmed','office_visit','completed','closed'])],'sort_order'=>['required','integer','min:0','max:999'],'is_active'=>['required','boolean']]);
    }
}
