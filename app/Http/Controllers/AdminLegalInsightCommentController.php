<?php
namespace App\Http\Controllers;
use App\Models\LegalInsightComment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Notifications\LegalInsightOfficialReply;
use Illuminate\Support\Facades\Notification;
class AdminLegalInsightCommentController extends Controller
{
    public function index(Request $request): Response { $status=$request->query('status','pending'); return Inertia::render('Admin/LegalInsightComments', ['comments'=>LegalInsightComment::with('legalInsight.translations')->whereNull('parent_id')->when($status!=='all',fn($q)=>$q->where('status',$status))->latest()->paginate(20)->withQueryString()->through(fn($c)=>['id'=>$c->id,'name'=>$c->name,'email'=>$c->email,'body'=>$c->body,'status'=>$c->status,'created_at'=>$c->created_at->toDateString(),'insight_title'=>$c->legalInsight?->translation('en')?->title,'insight_id'=>$c->legal_insight_id]),'status'=>$status]); }
    public function update(Request $request, LegalInsightComment $comment): RedirectResponse { $data=$request->validate(['status'=>['required','in:pending,approved,spam,hidden']]); $comment->update($data); return back()->with('success','Comment status updated.'); }
    public function reply(Request $request, LegalInsightComment $comment): RedirectResponse { $data=$request->validate(['body'=>['required','string','max:3000']]); $comment->load('legalInsight.translations'); $comment->update(['status'=>'approved']); LegalInsightComment::create(['legal_insight_id'=>$comment->legal_insight_id,'parent_id'=>$comment->id,'name'=>'Noblegate Legal','locale'=>$comment->locale,'body'=>$data['body'],'status'=>'approved','is_official'=>true]); if(filter_var($comment->email,FILTER_VALIDATE_EMAIL)){ $lesson=$comment->legalInsight?->translation($comment->locale)?->title ?? $comment->legalInsight?->slug; Notification::route('mail',$comment->email)->notify(new LegalInsightOfficialReply($comment->name,$lesson,$comment->legalInsight->slug,$comment->locale)); } return back()->with('success','Official reply published and the client has been notified.'); }
}
