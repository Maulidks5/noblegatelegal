import { Head, Link, router, useForm } from '@inertiajs/react';
import { FormEvent, useRef, useState } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Translation = { title:string; excerpt:string; body:string; meta_title:string; meta_description:string };
type Document = { id:number; name:string; url:string };
type Insight = { id:number; slug:string; status:string; is_featured:boolean; comments_enabled:boolean; legal_insight_category_id:number|null; cover_image?:string; video_url?:string; author_name?:string; author_title?:string; published_at?:string; translations:Record<'en'|'sw',Translation>; documents:Document[] } | null;
const blank:Translation = { title:'', excerpt:'', body:'', meta_title:'', meta_description:'' };

export default function LegalInsightForm({ insight, categories }:{ insight:Insight; categories:{id:number;name:string}[] }) {
    const [locale,setLocale] = useState<'en'|'sw'>('en');
    const form = useForm<any>({ slug:insight?.slug||'', status:insight?.status||'draft', is_featured:insight?.is_featured||false, comments_enabled:insight?.comments_enabled??true, legal_insight_category_id:insight?.legal_insight_category_id||'', video_url:insight?.video_url||'', author_name:insight?.author_name||'', author_title:insight?.author_title||'', published_at:insight?.published_at||'', cover_image_upload:null, documents:[], translations:insight?.translations||{en:{...blank},sw:{...blank}} });
    const translation:Translation = form.data.translations[locale];
    const updateTranslation = (key:keyof Translation,value:string) => form.setData('translations',{...form.data.translations,[locale]:{...translation,[key]:value}});
    function submit(event:FormEvent){ event.preventDefault(); form.transform((data:any)=>({...data,is_featured:data.is_featured?'1':'0',comments_enabled:data.comments_enabled?'1':'0',_method:insight?'put':'post'})); form.post(insight?`/admin/legal-insights/${insight.id}`:'/admin/legal-insights',{forceFormData:true,onFinish:()=>form.transform((data:any)=>data)}); }
    function deleteDocument(document:Document){ if(insight&&confirm(`Delete “${document.name}”?`)) router.delete(`/admin/legal-insights/${insight.id}/documents/${document.id}`,{preserveScroll:true}); }

    return <AdminLayout title={insight?'Edit Legal Insight':'New Legal Insight'} eyebrow="Knowledge Centre">
        <Head title="Legal Insight Editor"/><Link href="/admin/legal-insights" className="text-xs uppercase tracking-widest text-gold">← Back to Legal Insights</Link>
        <form onSubmit={submit} className="mt-6 space-y-6">
            <section className="grid gap-5 bg-white p-6 lg:grid-cols-3">
                <Field label="Slug"><input required className="field" value={form.data.slug} onChange={e=>form.setData('slug',e.target.value)}/></Field>
                <Field label="Category"><select className="field" value={form.data.legal_insight_category_id} onChange={e=>form.setData('legal_insight_category_id',e.target.value)}><option value="">No category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
                <Field label="Publishing status"><select className="field" value={form.data.status} onChange={e=>form.setData('status',e.target.value)}>{['draft','review','scheduled','published','archived'].map(s=><option key={s}>{s}</option>)}</select></Field>
                <Field label="Author name"><input className="field" value={form.data.author_name} onChange={e=>form.setData('author_name',e.target.value)}/></Field>
                <Field label="Author title"><input className="field" value={form.data.author_title} onChange={e=>form.setData('author_title',e.target.value)}/></Field>
                <Field label="Publish date"><input type="datetime-local" className="field" value={form.data.published_at} onChange={e=>form.setData('published_at',e.target.value)}/></Field>
                <label className="flex items-center gap-3 text-sm text-navy"><input type="checkbox" checked={form.data.is_featured} onChange={e=>form.setData('is_featured',e.target.checked)}/> Featured insight</label>
                <label className="flex items-center gap-3 text-sm text-navy"><input type="checkbox" checked={form.data.comments_enabled} onChange={e=>form.setData('comments_enabled',e.target.checked)}/> Enable questions</label>
            </section>
            <section className="bg-white p-6">
                <div className="flex gap-2 border-b pb-5">{(['en','sw'] as const).map(item=><button type="button" key={item} onClick={()=>setLocale(item)} className={`px-5 py-2 text-sm ${locale===item?'bg-navy text-white':'bg-soft-gray text-navy'}`}>{item==='en'?'English':'Swahili'}</button>)}</div>
                <div className="mt-6 grid gap-5">
                    <Field label="Title"><input required className="field" value={translation.title} onChange={e=>updateTranslation('title',e.target.value)}/></Field>
                    <Field label="Short excerpt"><textarea required rows={3} className="field" value={translation.excerpt} onChange={e=>updateTranslation('excerpt',e.target.value)}/></Field>
                    <BodyEditor value={translation.body} onChange={value=>updateTranslation('body',value)}/>
                    <div className="grid gap-5 lg:grid-cols-2"><Field label="SEO title"><input className="field" value={translation.meta_title} onChange={e=>updateTranslation('meta_title',e.target.value)}/></Field><Field label="SEO description"><textarea rows={2} className="field" value={translation.meta_description} onChange={e=>updateTranslation('meta_description',e.target.value)}/></Field></div>
                </div>
            </section>
            <section className="grid gap-6 bg-white p-6 lg:grid-cols-2">
                <div><h2 className="font-display text-xl text-navy">Media</h2>{insight?.cover_image&&<img src={insight.cover_image} alt="Current cover" className="mt-4 h-40 w-full object-cover"/>}<Field label="Cover image"><input type="file" accept=".jpg,.jpeg,.png,.webp" className="mt-3 block w-full text-sm" onChange={e=>form.setData('cover_image_upload',e.target.files?.[0]||null)}/></Field><Field label="YouTube or Vimeo URL"><input type="url" className="field" value={form.data.video_url} onChange={e=>form.setData('video_url',e.target.value)}/></Field></div>
                <div><h2 className="font-display text-xl text-navy">Supporting documents</h2><div className="mt-3 space-y-2">{insight?.documents.map(document=><div key={document.id} className="flex items-center justify-between bg-soft-gray p-3"><a href={document.url} target="_blank" className="text-sm text-gold">{document.name} ↗</a><button type="button" onClick={()=>deleteDocument(document)} className="text-xs text-red-600">Delete</button></div>)}</div><Field label="Upload PDF, Word or PowerPoint"><input multiple type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" className="mt-3 block w-full text-sm" onChange={e=>form.setData('documents',Array.from(e.target.files||[]))}/></Field><p className="mt-2 text-xs text-muted-copy">Maximum 15MB per document.</p></div>
            </section>
            <button disabled={form.processing} className="bg-navy px-8 py-3 text-sm font-semibold text-white">{form.processing?'Saving...':'Save Legal Insight'}</button>
        </form>
    </AdminLayout>;
}

function BodyEditor({value,onChange}:{value:string;onChange:(value:string)=>void}) {
    const ref=useRef<HTMLTextAreaElement>(null);
    function insert(prefix:string){const element=ref.current;if(!element)return;const start=element.selectionStart,end=element.selectionEnd;const selected=value.slice(start,end)||'Text';onChange(value.slice(0,start)+prefix+selected+value.slice(end));requestAnimationFrame(()=>element.focus());}
    return <Field label="Lesson body"><div className="mt-2 flex flex-wrap gap-2 border border-navy/10 bg-soft-gray p-2"><button type="button" onClick={()=>insert('## ')} className="bg-white px-3 py-1.5 text-xs text-navy">Heading</button><button type="button" onClick={()=>insert('### ')} className="bg-white px-3 py-1.5 text-xs text-navy">Subheading</button><button type="button" onClick={()=>insert('- ')} className="bg-white px-3 py-1.5 text-xs text-navy">Bullet</button><button type="button" onClick={()=>insert('1. ')} className="bg-white px-3 py-1.5 text-xs text-navy">Numbered item</button></div><textarea ref={ref} required rows={16} className="field" value={value} onChange={e=>onChange(e.target.value)}/><span className="mt-2 block text-xs text-muted-copy">Separate paragraphs with a blank line. Formatting is rendered safely without raw HTML.</span></Field>;
}
function Field({label,children}:{label:string;children:React.ReactNode}){return <label className="block"><span className="text-xs font-semibold uppercase tracking-widest text-navy">{label}</span>{children}</label>}
