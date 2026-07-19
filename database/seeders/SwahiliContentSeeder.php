<?php

namespace Database\Seeders;

use App\Models\LegalService;
use App\Models\TeamMember;
use App\Models\WebsitePage;
use Illuminate\Database\Seeder;

class SwahiliContentSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedPages();
        $this->seedServices();
        $this->seedTeamFallbackTranslations();
    }

    private function seedPages(): void
    {
        $pages = [
            'home' => [
                'title' => 'Noblegate Legal',
                'meta_description' => 'Noblegate Legal ni ofisi ya kisasa ya sheria inayomlenga mteja, iliyopo Zanzibar, Tanzania.',
                'content' => [
                    'hero_eyebrow' => 'Ofisi ya Sheria Zanzibar - Tanzania',
                    'hero_title' => 'Ushauri wa kisheria unaoaminika kwa biashara, uwekezaji na utatuzi wa migogoro.',
                    'hero_subtitle' => 'Noblegate Legal hutoa huduma za kisheria za vitendo, za siri na zenye kulenga matokeo kwa watu binafsi, biashara, wawekezaji na taasisi za kampuni ndani ya Zanzibar na Tanzania.',
                    'hero_trust_line' => 'Zanzibar, Tanzania • Ushauri wa siri',
                    'leadership_title' => 'Ushauri wa kisheria unaoongozwa na weledi, usiri na busara ya vitendo.',
                    'leadership_quote' => 'Lengo letu ni kutoa msaada wa kisheria wa vitendo, wa siri na unaolenga matokeo ili kulinda maslahi ya wateja wetu na kusaidia malengo yao binafsi na ya kibiashara.',
                    'cta_title' => 'Unahitaji msaada wa kisheria Zanzibar au Tanzania?',
                    'cta_subtitle' => 'Pata ushauri wa vitendo kabla changamoto ya kisheria haijawa hatari kwa biashara au maslahi yako.',
                    'primary_cta_label' => 'Panga Ushauri wa Siri', 'secondary_cta_label' => 'Angalia Huduma Zetu',
                    'trust_labels' => "Weledi\nUsiri\nKulenga Matokeo\nKumjali Mteja",
                    'services_eyebrow' => 'Muhtasari wa Huduma', 'services_title' => 'Msaada wa kisheria katika maeneo muhimu ya utaalamu.',
                    'leadership_eyebrow' => 'Ujumbe kutoka Uongozi', 'leadership_image_label' => 'Uongozi',
                    'team_cta_label' => 'Kutana na Timu Yetu', 'consultation_cta_label' => 'Omba Ushauri', 'services_cta_label' => 'Angalia Huduma Zote',
                ],
            ],
            'about' => [
                'title' => 'Kuhusu Noblegate Legal',
                'meta_description' => 'Ofisi ya kisasa ya sheria iliyojengwa juu ya uaminifu, uwazi na uwakilishi wenye ufanisi.',
                'content' => [
                    'hero_eyebrow' => 'Kuhusu Ofisi',
                    'hero_title' => 'Ofisi ya kisasa ya sheria iliyojengwa juu ya uaminifu, uwazi na uwakilishi wenye ufanisi.',
                    'hero_subtitle' => 'Noblegate Legal ni ofisi ya kisasa, yenye nguvu na inayomlenga mteja, iliyopo Zanzibar, Tanzania.',
                    'intro_title' => 'Huduma kamili za kisheria kwa wateja wa ndani na wa kimataifa.',
                    'intro_body' => 'Ofisi inawahudumia watu binafsi, biashara, wawekezaji na taasisi za kampuni kwa suluhisho za kisheria za vitendo zinazolenga matokeo na mahitaji maalum ya kila mteja.',
                    'mission' => 'Kutoa huduma bora za kisheria zilizo za vitendo na zinazomlenga mteja kupitia weledi, uadilifu na suluhisho bunifu, huku tukilinda maslahi ya wateja na kuchangia ukuaji wa biashara na uwekezaji Zanzibar na Tanzania.',
                    'vision' => 'Kuwa ofisi ya sheria inayoongoza na kuaminika Zanzibar na nje ya Zanzibar, inayotambulika kwa ubora katika taaluma ya sheria, kuwezesha uwekezaji na kutoa suluhisho bora za kisheria.',
                    'office_eyebrow' => 'Ofisi Yetu',
                    'office_extra_body' => 'Noblegate Legal huunganisha utaalamu wa sheria na uelewa wa mazingira ya ndani ya kanuni na biashara.',
                    'values' => "Weledi|Kazi ya kisheria yenye nidhamu na huduma makini kwa mteja.\nUadilifu|Ushauri wa kweli, mawasiliano wazi na uwakilishi wa kimaadili.\nKumjali Mteja|Suluhisho za vitendo zinazolingana na malengo ya kila mteja.",
                    'team_eyebrow' => 'Timu Yetu', 'team_title' => 'Kutana na wataalamu wa Noblegate Legal.', 'team_cta_label' => 'Angalia Timu',
                ],
            ],
            'investment-advisory' => [
                'title' => 'Ushauri wa Uwekezaji',
                'meta_description' => 'Mwongozo wa kisheria kwa maamuzi salama ya uwekezaji na biashara.',
                'content' => [
                    'hero_eyebrow' => 'Ushauri wa Uwekezaji',
                    'hero_title' => 'Mwongozo wa kisheria kwa maamuzi salama ya uwekezaji na biashara.',
                    'hero_subtitle' => 'Noblegate Legal huwasaidia wawekezaji na wafanyabiashara kwa ushauri wa kisheria wa vitendo kabla fursa hazijageuka kuwa hatari.',
                    'intro_eyebrow' => 'Msaada wa Kimkakati',
                    'intro_title' => 'Huduma kwa wawekezaji wanaoingia, kuendesha au kupanua biashara Zanzibar na Tanzania.',
                    'intro_body' => 'Masuala ya uwekezaji yanahitaji zaidi ya maandalizi ya nyaraka. Yanahitaji muundo sahihi wa kisheria, uelewa wa kanuni na usimamizi makini wa hatari.',
                    'feature_cards' => "Uwezeshaji wa Uwekezaji|Msaada kwa wawekezaji katika usajili, vibali, uchunguzi wa kisheria, mikataba na taratibu za kikanuni.\nMwongozo wa Kikanuni|Ushauri unaozingatia mazingira ya sheria, kanuni na biashara Zanzibar na Tanzania.\nMsaada wa Miamala|Uhakiki wa kisheria, majadiliano, nyaraka na tathmini ya hatari.\nUlinzi Endelevu wa Kisheria|Ufuatiliaji wa vitendo kwa uzingatiaji wa sheria na ukuaji wa muda mrefu.",
                ],
            ],
            'services' => [
                'title' => 'Huduma za Kisheria', 'meta_description' => 'Huduma kamili za kisheria kwa biashara, uwekezaji na ulinzi binafsi.',
                'content' => [
                    'hero_eyebrow' => 'Huduma za Kisheria', 'hero_title' => 'Huduma kamili za kisheria kwa biashara, uwekezaji na ulinzi binafsi.',
                    'hero_subtitle' => 'Ushauri na uwakilishi wa vitendo katika maeneo yetu muhimu ya utaalamu.',
                    'learn_more_label' => 'Soma Zaidi', 'empty_message' => 'Hakuna huduma za kisheria zilizochapishwa kwa sasa.',
                ],
            ],
            'team' => [
                'title' => 'Timu Yetu', 'meta_description' => 'Kutana na timu ya wataalamu wa Noblegate Legal.',
                'content' => [
                    'hero_eyebrow' => 'Timu Yetu', 'hero_title' => 'Msaada wa kisheria wa kitaalamu kutoka timu inayomlenga mteja.',
                    'hero_subtitle' => 'Wataalamu wanaozingatia ushauri wazi, usiri na huduma ya kuaminika kwa wateja.',
                    'intro_eyebrow' => 'Wataalamu', 'intro_title' => 'Ushauri wa kitaalamu. Mwongozo wa kisheria wa vitendo.',
                    'intro_body' => 'Kutana na wataalamu wanaosaidia huduma za ushauri, utatuzi wa migogoro na huduma kwa wateja za Noblegate Legal.',
                    'empty_message' => 'Wasifu wa timu unaandaliwa kwa ajili ya kuchapishwa.', 'contact_cta_label' => 'Wasiliana na Ofisi',
                ],
            ],
            'contact' => [
                'title' => 'Wasiliana na Noblegate Legal', 'meta_description' => 'Wasiliana nasi kwa ushauri wa kisheria wa siri.',
                'content' => [
                    'hero_eyebrow' => 'Mawasiliano', 'hero_title' => 'Anza kwa ushauri wa siri.',
                    'hero_subtitle' => 'Tueleze suala lako la kisheria au lengo la biashara nasi tutakushauri hatua inayofuata.',
                    'intro_title' => 'Wasiliana nasi', 'intro_body' => 'Tumia fomu kuomba ushauri. Kila ombi linashughulikiwa kwa usiri na weledi.',
                    'name_label' => 'Jina', 'email_label' => 'Barua Pepe', 'subject_label' => 'Kichwa cha Habari', 'message_label' => 'Ujumbe',
                    'submit_label' => 'Omba Ushauri', 'sending_label' => 'Inatuma...',
                ],
            ],
            'online-services' => [
                'title' => 'Huduma za Kisheria Mtandaoni', 'meta_description' => 'Anza suala lako la kisheria kutoka popote kupitia Noblegate Legal.',
                'content' => [
                    'hero_eyebrow' => 'Huduma za Kisheria Mtandaoni', 'hero_title' => 'Anza suala lako la kisheria kutoka popote, wakati wowote.',
                    'hero_subtitle' => 'Omba ushauri, tuma maulizo na shiriki nyaraka kabla ya kufika ofisini.',
                    'online_actions' => "Omba Ushauri|Tuma maelezo ya suala lako na njia ya ushauri unayopendelea.\nWeka Miadi|Chagua mkutano mtandaoni, simu au kufika ofisini.\nTuma Nyaraka|Tuma nyaraka kwa mapitio ya awali.\nOmba Makadirio ya Ada|Omba maelezo ya awali ya ada za kitaalamu.",
                    'available_services' => "Ushauri wa awali wa kisheria\nMapitio ya nyaraka na maelekezo ya uandishi\nMaulizo ya kampuni na biashara\nMwongozo wa uhamiaji na vibali vya kazi\nUshauri wa uwekezaji\nMaulizo ya ajira na mahusiano kazini\nMaombi ya mapitio ya mikataba\nTathmini ya awali ya kesi au mgogoro",
                    'consultation_types' => "Mkutano mtandaoni\nUshauri kwa simu\nKutembelea ofisi\nMapitio ya nyaraka pekee",
                    'process_steps' => "Tuma ombi lako mtandaoni\nPokea uthibitisho kutoka ofisini\nShiriki nyaraka au weka miadi\nPata mwongozo wa hatua zinazofuata",
                    'office_visit_items' => "Uhakiki wa nyaraka asili\nKusaini nyaraka zinazohitaji ushuhuda au notarization\nMasuala ya ardhi yenye hati asili\nMaandalizi nyeti ya mashauri",
                    'form_title' => 'Omba Msaada wa Kisheria', 'submit_label' => 'Tuma Ombi',
                ],
            ],
        ];

        foreach ($pages as $slug => $data) {
            $page = WebsitePage::where('slug', $slug)->first();

            if (! $page) {
                continue;
            }

            $translation = $page->translations()->firstOrNew(['locale' => 'sw']);
            $translation->fill([
                'title' => $data['title'],
                'meta_description' => $data['meta_description'],
                'content' => array_merge($translation->content ?? [], $data['content']),
            ])->save();
        }
    }

    private function seedServices(): void
    {
        $services = [
            'commercial-corporate-law' => [
                'title' => 'Sheria za Biashara na Kampuni',
                'summary' => 'Usajili wa biashara, utawala wa kampuni, mikataba, miamala na ushauri wa kisheria.',
                'description' => 'Tunashauri kampuni, wawekezaji na wajasiriamali kuhusu uanzishaji wa taasisi, utawala wa kampuni, mikataba ya biashara, matakwa ya kikanuni, uchunguzi wa kisheria na miamala ya biashara.',
            ],
            'tax' => [
                'title' => 'Kodi',
                'summary' => 'Uzingatiaji wa kodi, mipango ya kodi, ushauri na kushughulikia migogoro ya kodi.',
                'description' => 'Huduma zetu za kodi zinawasaidia watu binafsi na biashara katika uzingatiaji wa sheria za kodi, mipango, mawasiliano na mamlaka za kodi, pamoja na ushauri wa vitendo kwa masuala ya ndani na ya mipakani.',
            ],
            'banking-finance' => [
                'title' => 'Benki na Fedha',
                'summary' => 'Nyaraka za fedha, mikopo, dhamana na ushauri wa kikanuni katika sekta ya fedha.',
                'description' => 'Tunawasaidia wakopeshaji, wakopaji na wadau wa miradi katika nyaraka za mikopo, miamala yenye dhamana, fedha za miradi na matakwa ya kisheria katika sekta ya fedha.',
            ],
            'dispute-resolution' => [
                'title' => 'Utatuzi wa Migogoro',
                'summary' => 'Usuluhishi, uamuzi wa kiusuluhishi na makubaliano yanayolenga matokeo ya vitendo.',
                'description' => 'Tunawasaidia wateja kutatua migogoro kupitia mkakati, majadiliano, usuluhishi na arbitration kwa kulenga matokeo yenye ufanisi, yanayotekelezeka na yenye manufaa ya kibiashara.',
            ],
            'litigation' => [
                'title' => 'Mashauri ya Mahakamani',
                'summary' => 'Uwakilishi mahakamani na mkakati wa mashauri ya madai na jinai.',
                'description' => 'Huduma zetu za mahakama zinahusisha uwakilishi katika mashauri ya madai na jinai, maandalizi ya nyaraka za mahakama, maombi, usikilizwaji, mkakati wa kesi na utekelezaji wa maamuzi.',
            ],
            'immigration' => [
                'title' => 'Uhamiaji',
                'summary' => 'Vibali vya kazi, vibali vya ukaazi, msaada kwa wawekezaji na uhamaji wa wafanyakazi.',
                'description' => 'Tunasaidia watu binafsi, wawekezaji na waajiri katika mkakati wa vibali, maandalizi ya maombi, uzingatiaji wa sheria na mahitaji endelevu ya uhamaji.',
            ],
            'employment-labour' => [
                'title' => 'Ajira na Mahusiano Kazini',
                'summary' => 'Mikataba ya ajira, sera za kazi, nidhamu na migogoro ya kazi.',
                'description' => 'Tunashauri kuhusu mikataba ya ajira, sera za mahali pa kazi, mabadiliko ya muundo wa kazi, taratibu za nidhamu, hatari za kusitisha ajira na usimamizi wa migogoro ya kazi.',
            ],
            'conveyance' => [
                'title' => 'Miamala ya Ardhi',
                'summary' => 'Miamala ya ardhi, uhakiki wa hati, mikataba ya upangishaji na uhamisho wa mali.',
                'description' => 'Timu yetu ya mali isiyohamishika husimamia uchunguzi wa kisheria, uandaaji wa mikataba ya upangishaji, uhakiki wa hati, nyaraka za uhamisho na ukamilishaji wa miamala.',
            ],
            'insurance' => [
                'title' => 'Bima',
                'summary' => 'Ushauri wa bima, madai ya bima na migogoro inayohusiana na bima.',
                'description' => 'Tunawasaidia watoa bima, mawakala na wenye sera katika uchambuzi wa kinga ya bima, mkakati wa madai, masuala ya kikanuni na migogoro ya bima.',
            ],
            'intellectual-property' => [
                'title' => 'Haki Miliki',
                'summary' => 'Alama za biashara, hakimiliki, leseni na ulinzi wa mali bunifu.',
                'description' => 'Tunawasaidia wateja kulinda chapa, kazi bunifu na maarifa ya kibiashara kupitia usajili, leseni, utekelezaji wa haki na ushauri wa kisheria.',
            ],
        ];

        foreach ($services as $slug => $data) {
            $service = LegalService::where('slug', $slug)->first();

            if (! $service) {
                continue;
            }

            $service->translations()->updateOrCreate(
                ['locale' => 'sw'],
                [
                    'title' => $data['title'],
                    'summary' => $data['summary'],
                    'description' => $data['description'],
                    'meta_description' => $data['summary'],
                ],
            );
        }
    }

    private function seedTeamFallbackTranslations(): void
    {
        TeamMember::with('translations')->get()->each(function (TeamMember $member): void {
            $english = $member->translations->firstWhere('locale', 'en');

            if (! $english || $member->translations->firstWhere('locale', 'sw')) {
                return;
            }

            $member->translations()->create([
                'locale' => 'sw',
                'name' => $english->name,
                'title' => $english->title,
                'focus' => $english->focus,
                'bio' => $english->bio,
                'credentials' => $english->credentials,
            ]);
        });
    }
}
