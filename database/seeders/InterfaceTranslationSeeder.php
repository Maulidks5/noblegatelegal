<?php

namespace Database\Seeders;

use App\Models\InterfaceTranslation;
use Illuminate\Database\Seeder;

class InterfaceTranslationSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            'nav.home' => ['Home', 'Nyumbani'], 'nav.about' => ['About', 'Kuhusu'], 'nav.services' => ['Services', 'Huduma'],
            'nav.investment' => ['Investment Advisory', 'Ushauri wa Uwekezaji'], 'nav.team' => ['Team', 'Timu'],
            'nav.contact' => ['Contact', 'Mawasiliano'], 'nav.online' => ['Online Services', 'Huduma Mtandaoni'],
            'nav.insights' => ['Legal Insights', 'Elimu ya Sheria'],
            'nav.expertise' => ['Expertise', 'Utaalamu'],
            'nav.services_desc' => ['Explore our core legal practice areas.', 'Angalia maeneo yetu makuu ya huduma za sheria.'],
            'nav.investment_desc' => ['Legal guidance for investment and business growth.', 'Mwongozo wa kisheria kwa uwekezaji na ukuaji wa biashara.'],
            'nav.language' => ['Language', 'Lugha'], 'nav.main_menu' => ['Main navigation', 'Menyu kuu'], 'nav.open_menu' => ['Open menu', 'Fungua menyu'], 'nav.close_menu' => ['Close menu', 'Funga menyu'],
            'common.learn_more' => ['Learn More', 'Soma Zaidi'], 'common.open_page' => ['Open Page', 'Fungua Ukurasa'],
            'common.view_services' => ['View Services', 'Angalia Huduma'], 'common.request_consultation' => ['Request Consultation', 'Omba Ushauri'],
            'common.contact_office' => ['Contact the Office', 'Wasiliana na Ofisi'], 'common.back_services' => ['Back to Services', 'Rudi kwenye Huduma'],
            'common.how_we_help' => ['How we help', 'Jinsi Tunavyosaidia'], 'common.need_support' => ['Need support in this area?', 'Unahitaji msaada katika eneo hili?'],
            'common.support_body' => ['Share your matter with us and we will arrange a confidential consultation.', 'Tueleze suala lako nasi tutapanga ushauri wa siri.'],
            'common.clear_execution' => ['Clear advice and disciplined execution.', 'Ushauri wazi na utekelezaji wenye nidhamu.'],
            'common.service_detail' => ['Our work is structured around your immediate risk, objective and long-term protection, with practical recommendations and direct communication.', 'Kazi yetu hupangwa kulingana na hatari yako ya sasa, lengo lako na ulinzi wa muda mrefu, kwa mapendekezo ya vitendo na mawasiliano ya moja kwa moja.'],
            'about.team_body' => ['Meet the professionals who deliver clear advice, disciplined legal work and attentive client service.', 'Kutana na wataalamu wanaotoa ushauri wazi, kazi ya sheria yenye nidhamu na huduma makini kwa wateja.'],
            'services.practice_eyebrow' => ['Areas of Practice', 'Maeneo ya Utaalamu'],
            'services.practice_title' => ['Focused legal support across core practice areas.', 'Msaada wa kisheria katika maeneo muhimu ya utaalamu.'],
            'services.practice_body' => ['Select a practice area to learn how Noblegate Legal can support your matter, transaction or business objective.', 'Chagua eneo la utaalamu kuona jinsi Noblegate Legal inavyoweza kusaidia suala, muamala au lengo lako la biashara.'],
            'services.practice_count' => ['practice areas', 'maeneo ya utaalamu'],
            'team.image_label' => ['Professional Legal Team', 'Timu ya Kitaalamu ya Sheria'],
            'team.directory_eyebrow' => ['Our Professionals', 'Wataalamu Wetu'],
            'team.directory_title' => ['Experience, discipline and attentive client service.', 'Uzoefu, nidhamu na huduma makini kwa wateja.'],
            'team.directory_body' => ['Meet the professionals responsible for delivering clear advice, careful legal work and practical solutions for every client matter.', 'Kutana na wataalamu wanaotoa ushauri wazi, kazi makini ya sheria na suluhisho la vitendo kwa kila suala la mteja.'],
            'investment.image_label' => ['Strategic Legal Counsel', 'Ushauri wa Kimkakati wa Kisheria'],
            'investment.capabilities_eyebrow' => ['Investment Support', 'Msaada wa Uwekezaji'],
            'investment.capabilities_title' => ['Legal support across the investment lifecycle.', 'Msaada wa kisheria katika hatua zote za uwekezaji.'],
            'investment.capabilities_body' => ['From initial assessment to ongoing operations, our advice helps investors make informed decisions, meet regulatory requirements and protect long-term value.', 'Kuanzia tathmini ya awali hadi uendeshaji endelevu, ushauri wetu huwasaidia wawekezaji kufanya maamuzi sahihi, kutimiza masharti ya kisheria na kulinda thamani ya muda mrefu.'],
            'footer.office' => ['Office', 'Ofisi'], 'footer.quick_links' => ['Quick Links', 'Viungo vya Haraka'],
            'footer.portal' => ['Portal Login', 'Ingia Admin'], 'footer.rights' => ['All rights reserved.', 'Haki zote zimehifadhiwa.'],
            'contact.email' => ['Email', 'Barua Pepe'], 'contact.phone' => ['Phone', 'Simu'], 'contact.location' => ['Location', 'Mahali'],
            'contact.hours' => ['Office Hours', 'Saa za Ofisi'], 'form.full_name' => ['Full Name', 'Jina Kamili'],
            'contact.office' => ['Our Office', 'Ofisi Yetu'],
            'contact.form_eyebrow' => ['Confidential Enquiry', 'Ombi la Siri'],
            'contact.form_title' => ['Tell us how we can assist.', 'Tueleze jinsi tunavyoweza kukusaidia.'],
            'contact.form_body' => ['Provide the essential details of your matter and our office will contact you about the appropriate next step.', 'Tuma maelezo muhimu ya suala lako na ofisi yetu itawasiliana nawe kuhusu hatua inayofaa kufuata.'],
            'contact.confidentiality' => ['Information submitted through this form is handled confidentially. Submitting an enquiry does not by itself create a lawyer-client relationship.', 'Taarifa zinazotumwa kupitia fomu hii zinashughulikiwa kwa siri. Kutuma ombi pekee hakutengenezi uhusiano wa wakili na mteja.'],
            'form.email' => ['Email', 'Barua Pepe'], 'form.phone' => ['Phone', 'Simu'], 'form.location' => ['Location', 'Mahali'],
            'form.service' => ['Service Category', 'Aina ya Huduma'], 'form.select_service' => ['Select service', 'Chagua huduma'],
            'form.consultation' => ['Consultation Type', 'Aina ya Ushauri'], 'form.select_preference' => ['Select preference', 'Chagua upendeleo'],
            'form.date' => ['Preferred Date', 'Tarehe Unayopendelea'], 'form.details' => ['Matter Details', 'Maelezo ya Suala'],
            'form.document' => ['Attach Document', 'Ambatisha Nyaraka'], 'form.submitting' => ['Submitting...', 'Inatuma...'],
            'form.optional' => ['Optional', 'Si lazima'],
            'form.name' => ['Name', 'Jina'], 'form.subject' => ['Subject', 'Kichwa cha Habari'], 'form.message' => ['Message', 'Ujumbe'],
            'form.sending' => ['Sending...', 'Inatuma...'], 'team.professionals' => ['Professionals', 'Wataalamu'],
            'team.credentials' => ['Credentials', 'Sifa'], 'online.start_request' => ['Start Online Request', 'Anza Ombi Mtandaoni'],
            'about.mission' => ['Mission', 'Dhamira'], 'about.vision' => ['Vision', 'Maono'],
            'home.professional_office' => ['Professional Legal Office', 'Ofisi ya Kitaalamu ya Sheria'],
            'home.leadership_name' => ['Noblegate Legal Leadership', 'Uongozi wa Noblegate Legal'],
            'home.professional_guidance' => ['Professional legal guidance', 'Mwongozo wa kisheria wa kitaalamu'],
            'home.service_highlight' => ['Practical, confidential and client-focused legal support.', 'Msaada wa kisheria wa vitendo, wa siri na unaomlenga mteja.'],
            'online.office_visit' => ['Office Visit', 'Kutembelea Ofisi'], 'online.available' => ['Available Online', 'Inapatikana Mtandaoni'],
            'online.when_visit' => ['When to Visit the Office', 'Wakati wa Kufika Ofisini'],
            'online.available_title' => ['Legal support you can begin without visiting the office.', 'Msaada wa kisheria unaoweza kuanza bila kufika ofisini.'],
            'online.office_title' => ['Some legal steps require physical attendance.', 'Baadhi ya hatua za kisheria zinahitaji kufika mwenyewe.'],
            'online.process' => ['How it works', 'Jinsi Inavyofanya Kazi'], 'online.start_now' => ['Start Now', 'Anza Sasa'],
            'online.process_title' => ['A clear and confidential request process.', 'Mchakato wazi na wa siri wa kutuma ombi.'],
            'online.process_body' => ['Begin by sharing the essential details. Our office will review your request, confirm the appropriate consultation and guide you through the next legal steps.', 'Anza kwa kutuma maelezo muhimu. Ofisi yetu itapitia ombi lako, kuthibitisha aina sahihi ya ushauri na kukuongoza katika hatua zinazofuata za kisheria.'],
            'online.office_required' => ['Office Visit Required', 'Kutembelea Ofisi Kunahitajika'],
            'online.request_form' => ['Online Request Form', 'Fomu ya Ombi Mtandaoni'],
            'online.form_title' => ['Submit your legal request for office review.', 'Tuma ombi lako la kisheria ili lipitiwe na ofisi.'],
            'online.form_body' => ['Share the key details of your matter and attach a document if available. The office will confirm whether the matter can continue online or requires an office visit.', 'Tuma maelezo muhimu ya suala lako na ambatisha nyaraka ikiwa ipo. Ofisi itathibitisha kama suala linaweza kuendelea mtandaoni au linahitaji kufika ofisini.'],
            'online.success_title' => ['Request Submitted Successfully', 'Ombi Limetumwa kwa Mafanikio'],
            'online.success_next' => ['Keep your reference number. Our office will review the request and contact you about the appropriate next step.', 'Hifadhi namba yako ya kumbukumbu. Ofisi yetu itapitia ombi na kuwasiliana nawe kuhusu hatua inayofaa kufuata.'],
            'online.rate_limit_title' => ['Please Wait Before Sending Again', 'Tafadhali Subiri Kabla ya Kutuma Tena'],
            'online.rate_limit_help' => ['If your matter is urgent, contact the office by phone or WhatsApp using the contact details below.', 'Ikiwa suala lako ni la haraka, wasiliana na ofisi kwa simu au WhatsApp kupitia mawasiliano yaliyo hapa chini.'],
            'online.accepted_files' => ['Accepted file types', 'Aina za mafaili zinazokubalika'],
            'online.file_help' => ['PDF, DOC, DOCX, JPG or PNG up to 10MB. Avoid uploading original documents unless requested by the office.', 'PDF, DOC, DOCX, JPG au PNG hadi 10MB. Usitume nyaraka asili isipokuwa umeombwa na ofisi.'],
            'online.ready_title' => ['Ready to begin your legal request online?', 'Uko tayari kuanza ombi lako la kisheria mtandaoni?'],
            'online.ready_body' => ['Send your enquiry and the office will guide you on whether the matter can continue online or requires an office visit.', 'Tuma ombi lako na ofisi itakuelekeza kama suala linaweza kuendelea mtandaoni au linahitaji kufika ofisini.'],
            'online.submit_enquiry' => ['Submit Online Enquiry', 'Tuma Ombi Mtandaoni'],
            'form.location_placeholder' => ['Zanzibar, Tanzania', 'Zanzibar, Tanzania'],
            'form.details_placeholder' => ['Briefly explain your legal matter or the support you need.', 'Eleza kwa ufupi suala lako la kisheria au msaada unaohitaji.'],
            'status.page_not_found' => ['This page could not be found.', 'Ukurasa huu haujapatikana.'],
            'status.page_not_found_body' => ['The link may have changed or the page may have been removed.', 'Kiungo kinaweza kuwa kimebadilika au ukurasa umeondolewa.'],
            'status.return_home' => ['Return Home', 'Rudi Nyumbani'], 'floating.back_top' => ['Back to top', 'Rudi juu'],
            'floating.whatsapp' => ['Contact Noblegate Legal on WhatsApp', 'Wasiliana na Noblegate Legal kupitia WhatsApp'],
        ];

        foreach ($items as $key => [$en, $sw]) {
            InterfaceTranslation::updateOrCreate(['key' => $key], ['en' => $en, 'sw' => $sw, 'group' => str($key)->before('.')->title()]);
        }
    }
}
