import { Head, Link, router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { AdminLayout } from '@/Layouts/AdminLayout';

type Message = { id:number; type:string; subject?:string; body:string; attachment_name?:string; delivery_status:string; delivery_attempts:number; delivery_error?:string; sent_at?:string; created_at:string; admin_name:string };
type OnlineRequest = { id:number; reference:string; locale:string; name:string; email:string; phone:string; location:string|null; service_category:string; consultation_type:string; preferred_date:string|null; message:string; document_path:string|null; status:string; created_at:string; responses:Message[] };
type Template = { id:number; key:string; name:string; en_subject:string; en_body:string; sw_subject:string; sw_body:string; default_status:string };
const statuses = ['new','under_review','awaiting_client','consultation_proposed','consultation_confirmed','office_visit','completed','closed'];

export default function OnlineRequestShow({ request, templates }: { request:OnlineRequest; templates:Template[] }) {
    const form = useForm({ subject:`${request.reference} — Noblegate Legal Response`, body:'', status:request.status, attachment:null as File|null });

    function applyTemplate(id: string) {
        const template = templates.find((item) => item.id === Number(id));
        if (!template) return;
        const replace = (value:string) => value
            .replaceAll('{{client_name}}', request.name)
            .replaceAll('{{reference}}', request.reference)
            .replaceAll('{{service}}', request.service_category)
            .replaceAll('{{preferred_date}}', request.preferred_date || '');
        const sw = request.locale === 'sw';
        form.setData((data) => ({ ...data, subject:replace(sw ? template.sw_subject : template.en_subject), body:replace(sw ? template.sw_body : template.en_body), status:template.default_status }));
    }

    function submit(event:FormEvent) {
        event.preventDefault();
        form.post(`/admin/online-requests/${request.id}/responses`, { forceFormData:true, preserveScroll:true, onSuccess:() => form.setData((data) => ({ ...data, body:'', attachment:null })) });
    }

    const failed = request.responses.filter((message) => message.delivery_status === 'failed');

    return <AdminLayout title={request.reference} eyebrow="Client Consultation">
        <Head title={request.reference} />
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link href="/admin/online-requests" className="text-xs font-medium uppercase tracking-[.22em] text-gold">← Online Requests</Link>
            <Status status={request.status} />
        </div>

        {failed.map((message) => <div key={message.id} className="mb-5 flex flex-col gap-3 border-l-4 border-red-600 bg-red-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm font-semibold text-red-800">Email delivery failed.</p><p className="mt-1 text-xs text-red-700">{message.delivery_error || 'The mail server did not accept this message.'}</p></div>
            <button type="button" onClick={() => router.post(`/admin/online-requests/${request.id}/responses/${message.id}/retry`, {}, { preserveScroll:true })} className="bg-red-700 px-4 py-2 text-xs font-semibold text-white">Retry Email</button>
        </div>)}

        <div className="grid gap-8 xl:grid-cols-[1fr_370px]">
            <div className="space-y-7">
                <section className="border border-black/5 bg-white shadow-sm">
                    <div className="border-b border-black/5 px-6 py-5"><h2 className="font-display text-2xl font-semibold text-navy">Client Request</h2><p className="mt-1 text-sm text-muted-copy">Submitted {request.created_at}</p></div>
                    <div className="grid gap-px bg-black/5 sm:grid-cols-2">
                        <Info label="Client" value={request.name} />
                        <Info label="Email" value={request.email} href={`mailto:${request.email}`} />
                        <Info label="Phone" value={request.phone} href={`tel:${request.phone.replaceAll(' ','')}`} />
                        <Info label="Service" value={request.service_category} />
                        {request.document_path && <Info label="Document" value="Download attachment" href={`/admin/online-requests/${request.id}/document`} />}
                    </div>
                    <div className="px-6 py-7"><p className="text-xs font-medium uppercase tracking-[.22em] text-gold">Matter Details</p><p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-muted-copy">{request.message}</p></div>
                </section>

                <section className="border border-black/5 bg-white p-6 shadow-sm">
                    <h2 className="font-display text-2xl font-semibold text-navy">Replies Sent</h2>
                    <p className="mt-1 text-sm text-muted-copy">A simple record of emails sent to this client.</p>
                    <div className="mt-6 space-y-4">
                        {request.responses.length === 0 && <p className="bg-soft-gray p-7 text-center text-sm text-muted-copy">No communication has been recorded yet.</p>}
                        {request.responses.map((message) => <article key={message.id} className={`border-l-4 p-5 ${message.type === 'note' ? 'border-slate-300 bg-soft-gray' : 'border-gold bg-white shadow-sm'}`}>
                            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[.65rem] font-semibold uppercase tracking-wider text-gold">Email to client · {message.admin_name}</p>{message.subject && <h3 className="mt-2 font-semibold text-navy">{message.subject}</h3>}</div><p className="text-xs text-muted-copy">{message.sent_at || message.created_at}</p></div>
                            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-copy">{message.body}</p>
                            <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-copy">{message.attachment_name && <span>Attachment: {message.attachment_name}</span>}{message.type === 'reply' && <Delivery status={message.delivery_status} />}</div>
                        </article>)}
                    </div>
                </section>
            </div>

            <aside>
                <form onSubmit={submit} className="sticky top-28 border-t-4 border-gold bg-white p-6 shadow-[0_24px_70px_-48px_rgba(10,35,66,.55)]">
                    <p className="text-xs font-medium uppercase tracking-[.22em] text-gold">Client Email</p>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-navy">Send Reply</h2>
                    <p className="mt-2 text-sm text-muted-copy">To: {request.email}</p>
                    <div className="mt-6 space-y-5">
                        {templates.length > 0 && <Field label="Suggested Reply · Optional"><select className="field" defaultValue="" onChange={(e) => applyTemplate(e.target.value)}><option value="">Write your own message</option>{templates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}</select></Field>}
                        <Field label="Message"><textarea required rows={8} className="field" value={form.data.body} onChange={(e) => form.setData('body', e.target.value)} /></Field>
                        <Field label="Request Status"><select className="field capitalize" value={form.data.status} onChange={(e) => form.setData('status', e.target.value)}>{statuses.map((status) => <option key={status} value={status}>{status.replaceAll('_',' ')}</option>)}</select></Field>
                        <Field label="Attachment · Optional"><input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="mt-3 block w-full text-xs" onChange={(e) => form.setData('attachment', e.target.files?.[0] || null)} /></Field>
                    </div>
                    <button disabled={form.processing} className="mt-7 w-full bg-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy disabled:opacity-60">{form.processing ? 'Sending...' : 'Send Reply to Client'}</button>
                    <p className="mt-4 text-xs leading-5 text-muted-copy">The reply is sent immediately and recorded below.</p>
                </form>
            </aside>
        </div>
    </AdminLayout>;
}

function Info({ label, value, href }: { label:string; value:string; href?:string }) { return <div className="bg-white p-5"><p className="text-xs uppercase tracking-wider text-muted-copy">{label}</p>{href ? <a href={href} className="mt-2 block break-words text-sm font-semibold text-navy hover:text-gold">{value}</a> : <p className="mt-2 break-words text-sm font-semibold capitalize text-navy">{value}</p>}</div>; }
function Field({ label, children }: { label:string; children:React.ReactNode }) { return <label className="block"><span className="text-xs font-medium uppercase tracking-wider text-navy">{label}</span>{children}</label>; }
function Status({ status }: { status:string }) { return <span className="border border-gold/25 bg-gold/10 px-3 py-1.5 text-xs font-semibold capitalize text-navy">{status.replaceAll('_',' ')}</span>; }
function Delivery({ status }: { status:string }) { const color=status==='sent'?'text-green-700':status==='failed'?'text-red-700':'text-gold'; return <span className={`font-semibold capitalize ${color}`}>Email: {status}</span>; }
