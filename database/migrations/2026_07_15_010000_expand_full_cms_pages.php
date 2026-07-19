<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $pages = [
            'home' => ['Home', 'Noblegate Legal', [
                'hero_image' => '', 'section_image' => '', 'primary_cta_label' => 'Start Online Consultation',
                'secondary_cta_label' => 'View Services', 'trust_labels' => "Professional\nConfidential\nResult-Oriented\nClient-Centered",
                'explore_eyebrow' => 'Explore Noblegate Legal', 'explore_title' => 'Clear information for the legal support clients need most.',
                'highlight_cards' => "Legal Services|Corporate, tax, finance, disputes and other core practice areas.|/services\nInvestment Advisory|Legal guidance for investors navigating setup, permits and regulatory processes.|/investment-advisory\nAbout Noblegate|A modern, dynamic and client-focused law firm based in Zanzibar.|/about",
                'services_eyebrow' => 'Services Snapshot', 'services_title' => 'Legal support across core practice areas.',
                'leadership_eyebrow' => 'Message from Leadership', 'leadership_image_label' => 'Leadership',
                'team_cta_label' => 'Meet Our Team', 'consultation_cta_label' => 'Request Consultation', 'services_cta_label' => 'View All Services',
            ]],
            'about' => ['About', 'About Noblegate Legal', [
                'hero_image' => '', 'section_image' => '', 'office_eyebrow' => 'Our Office',
                'office_extra_body' => 'Noblegate Legal combines legal expertise with an understanding of the local regulatory and business environment.',
                'values' => "Professionalism|Disciplined legal work and responsible client care.\nIntegrity|Honest advice, clear communication and ethical representation.\nClient Focus|Practical solutions aligned with each client’s objectives.",
                'team_eyebrow' => 'Our Team', 'team_title' => 'Meet the professionals behind Noblegate Legal.', 'team_cta_label' => 'View Team',
            ]],
            'investment-advisory' => ['InvestmentAdvisory', 'Investment Advisory', [
                'hero_image' => '', 'section_image' => '',
                'feature_cards' => "Investment Facilitation|Support for investors navigating entity setup, permits, due diligence, contracts and regulatory processes.\nRegulatory Guidance|Advice informed by the legal, regulatory and commercial environment in Zanzibar and Tanzania.\nTransaction Support|Legal review, negotiation support, documentation and risk assessment.\nOngoing Legal Protection|Practical follow-up for compliance and long-term growth.",
            ]],
            'services' => ['Services', 'Legal Services', [
                'hero_image' => '', 'hero_eyebrow' => 'Legal Services',
                'hero_title' => 'Comprehensive legal services for business, investment and personal protection.',
                'hero_subtitle' => 'Practical advice and representation across our core practice areas.',
                'learn_more_label' => 'Learn More', 'empty_message' => 'No legal services are currently published.',
            ]],
            'team' => ['Team', 'Our Team', [
                'hero_image' => '', 'section_image' => '', 'hero_eyebrow' => 'Our Team',
                'hero_title' => 'Professional legal support delivered by a client-focused team.',
                'hero_subtitle' => 'Professionals focused on clear advice, confidentiality and reliable client service.',
                'intro_eyebrow' => 'Professionals', 'intro_title' => 'Professional counsel. Practical legal direction.',
                'intro_body' => 'Meet the professionals supporting Noblegate Legal’s advisory, dispute resolution and client service work.',
                'empty_message' => 'Team profiles are being prepared for publication.', 'contact_cta_label' => 'Contact the Office',
            ]],
            'contact' => ['Contact', 'Contact Noblegate Legal', [
                'hero_image' => '', 'hero_eyebrow' => 'Contact', 'hero_title' => 'Start with a confidential consultation.',
                'hero_subtitle' => 'Share your legal matter or business objective and the office will advise on the next practical step.',
                'intro_title' => 'Get in touch', 'intro_body' => 'Use the form to request a consultation. Every enquiry is handled with discretion and professional care.',
                'name_label' => 'Name', 'email_label' => 'Email', 'subject_label' => 'Subject', 'message_label' => 'Message',
                'submit_label' => 'Request Consultation', 'sending_label' => 'Sending...',
            ]],
            'online-services' => ['OnlineServices', 'Online Legal Services', [
                'hero_image' => '', 'section_image' => '', 'hero_eyebrow' => 'Online Legal Services',
                'hero_title' => 'Start your legal matter from anywhere, at any time.',
                'hero_subtitle' => 'Request consultations, submit enquiries and share documents before visiting the office.',
                'online_actions' => "Request Consultation|Submit your legal enquiry and preferred consultation method.\nBook Appointment|Choose an online meeting, phone consultation or office visit.\nSubmit Documents|Send documents for preliminary review.\nAsk for Fee Estimate|Request an initial indication of professional fees.",
                'available_services' => "Initial legal consultation\nDocument review and drafting instructions\nCorporate and business advisory enquiries\nImmigration and work permit guidance\nInvestment advisory intake\nEmployment and labour relation enquiries\nContract review requests\nCase or dispute preliminary assessment",
                'consultation_types' => "Online meeting\nPhone consultation\nOffice visit\nDocument review only",
                'process_steps' => "Submit your enquiry online\nReceive confirmation from the office\nShare documents or book consultation\nGet legal direction on next steps",
                'office_visit_items' => "Verification of original documents\nSigning documents requiring witnessing or notarization\nLand matters involving original title documents\nSensitive litigation preparation",
                'form_title' => 'Request Legal Support', 'submit_label' => 'Submit Request',
            ]],
        ];

        foreach ($pages as $slug => [$template, $title, $defaults]) {
            $pageId = DB::table('website_pages')->where('slug', $slug)->value('id');

            if (! $pageId) {
                $pageId = DB::table('website_pages')->insertGetId([
                    'slug' => $slug, 'template' => $template, 'is_published' => true,
                    'created_at' => now(), 'updated_at' => now(),
                ]);
            }

            foreach (['en', 'sw'] as $locale) {
                $translation = DB::table('website_page_translations')->where('website_page_id', $pageId)->where('locale', $locale)->first();
                $content = $translation ? json_decode($translation->content, true) ?? [] : [];
                $content = array_merge($defaults, $content);

                DB::table('website_page_translations')->updateOrInsert(
                    ['website_page_id' => $pageId, 'locale' => $locale],
                    ['title' => $translation?->title ?: $title, 'meta_description' => $translation?->meta_description ?: $title, 'content' => json_encode($content, JSON_UNESCAPED_UNICODE)],
                );
            }
        }
    }

    public function down(): void {}
};
