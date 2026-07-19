<?php

namespace Database\Seeders;

use App\Models\LegalInsight;
use App\Models\LegalInsightCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class SampleLegalInsightSeeder extends Seeder
{
    public function run(): void
    {
        $category = LegalInsightCategory::where('slug', 'contracts')->first();

        $insight = LegalInsight::updateOrCreate(
            ['slug' => 'before-signing-a-business-contract'],
            [
                'legal_insight_category_id' => $category?->id,
                'status' => 'published',
                'is_featured' => true,
                'comments_enabled' => true,
                'author_name' => 'Noblegate Legal',
                'author_title' => 'Legal Education Team',
                'published_at' => now(),
            ],
        );

        $translations = [
            'en' => [
                'title' => 'Before Signing a Business Contract: Seven Practical Checks',
                'excerpt' => 'A clear contract can reduce uncertainty, protect commercial relationships and help the parties understand their responsibilities before work begins.',
                'body' => <<<'TEXT'
A business contract should record more than an agreement in principle. It should clearly explain what each party has promised, when performance is expected and what happens if circumstances change. Taking time to review these points before signing can prevent avoidable misunderstandings.

1. Confirm the parties and their authority

Check the correct legal names, registration details and addresses of the parties. The person signing for a company or organisation should have authority to bind it. Incomplete or incorrect party details can create difficulty when obligations need to be enforced.

2. Define the scope of work or transaction

The contract should describe the goods, services, property or other subject matter with enough detail for both parties to understand the expected result. Where appropriate, attach specifications, schedules, drawings or agreed deliverables.

3. Review price and payment terms

Confirm the total price, applicable taxes, currency, invoicing process, payment dates and consequences of late payment. If payment depends on milestones, each milestone should be measurable and clearly documented.

4. Check timeframes and responsibilities

Identify commencement dates, completion dates and responsibilities that must be performed before another obligation becomes due. Consider how delays, approvals and events outside the parties’ reasonable control will be managed.

5. Understand termination and breach provisions

Review when either party may end the contract, whether notice is required and whether there is an opportunity to correct a breach. The contract should also address outstanding payments, return of property and obligations that continue after termination.

6. Protect confidential information and intellectual property

Where sensitive business information, client data, designs, brands or other intellectual property are involved, the agreement should state who may use them, for what purpose and for how long.

7. Review dispute resolution and governing law

Understand the process for negotiation, mediation, arbitration or court proceedings and which law applies. These clauses can significantly affect the time, location and cost of resolving a disagreement.

Do not sign a contract containing blank spaces, missing schedules or terms you do not understand. Keep a complete signed copy together with later amendments and important correspondence. For a significant transaction, obtain legal advice that considers the parties, industry, applicable law and specific commercial risks.
TEXT,
                'meta_title' => 'Seven Checks Before Signing a Business Contract | Noblegate Legal',
                'meta_description' => 'Learn seven practical matters to review before signing a business contract, including parties, scope, payment, termination and dispute resolution.',
            ],
            'sw' => [
                'title' => 'Kabla ya Kusaini Mkataba wa Biashara: Mambo Saba ya Kukagua',
                'excerpt' => 'Mkataba ulioandaliwa kwa uwazi unaweza kupunguza sintofahamu, kulinda mahusiano ya kibiashara na kusaidia wahusika kuelewa wajibu wao kabla kazi haijaanza.',
                'body' => <<<'TEXT'
Mkataba wa biashara unapaswa kueleza zaidi ya makubaliano ya jumla. Unapaswa kuweka wazi ahadi za kila upande, muda wa kutekeleza wajibu na hatua zitakazochukuliwa endapo mazingira yatabadilika. Kukagua mambo haya kabla ya kusaini kunaweza kuzuia migogoro inayoweza kuepukika.

1. Hakikisha wahusika na mamlaka yao

Kagua majina sahihi ya kisheria, taarifa za usajili na anuani za wahusika. Mtu anayesaini kwa niaba ya kampuni au taasisi anapaswa kuwa na mamlaka ya kuifunga taasisi hiyo katika mkataba. Taarifa zisizo kamili zinaweza kuleta ugumu wakati wa kutekeleza masharti.

2. Eleza vizuri kazi au shughuli inayokubaliwa

Mkataba ueleze bidhaa, huduma, mali au jambo linalohusika kwa maelezo ya kutosha ili kila upande aelewe matokeo yanayotarajiwa. Inapofaa, ambatanisha vipimo, ratiba, michoro au orodha ya kazi zinazopaswa kukamilishwa.

3. Kagua bei na masharti ya malipo

Hakikisha bei kamili, kodi zinazohusika, sarafu, utaratibu wa ankara, tarehe za malipo na matokeo ya kuchelewa kulipa vimeelezwa. Ikiwa malipo yanategemea hatua za kazi, kila hatua iweze kupimwa na kuthibitishwa.

4. Kagua muda na majukumu ya kila upande

Tambua tarehe ya kuanza, tarehe ya kumaliza na majukumu yanayopaswa kutekelezwa kabla wajibu mwingine haujaanza. Fikiria jinsi ucheleweshaji, vibali na matukio yaliyo nje ya uwezo wa wahusika yatakavyoshughulikiwa.

5. Elewa masharti ya kusitisha mkataba na ukiukaji

Kagua mazingira ambayo upande unaweza kumaliza mkataba, kama notisi inahitajika na kama kuna muda wa kurekebisha ukiukaji. Mkataba pia ueleze malipo yaliyobaki, urejeshaji wa mali na wajibu unaoendelea baada ya mkataba kumalizika.

6. Linda taarifa za siri na haki miliki

Ikiwa kuna taarifa nyeti za biashara, taarifa za wateja, michoro, chapa au haki nyingine za ubunifu, mkataba ueleze nani anaweza kuzitumia, kwa madhumuni gani na kwa muda gani.

7. Kagua utatuzi wa migogoro na sheria inayotumika

Elewa utaratibu wa majadiliano, usuluhishi, arbitration au mahakama na sheria itakayotumika. Masharti haya yanaweza kuathiri muda, eneo na gharama ya kutatua mgogoro.

Usisaini mkataba wenye nafasi wazi, viambatisho vinavyokosekana au masharti usiyoyaelewa. Hifadhi nakala kamili iliyosainiwa pamoja na marekebisho na mawasiliano muhimu. Kwa mkataba wenye umuhimu mkubwa, pata ushauri wa kisheria unaozingatia wahusika, sekta, sheria husika na hatari maalum za kibiashara.
TEXT,
                'meta_title' => 'Mambo Saba Kabla ya Kusaini Mkataba wa Biashara | Noblegate Legal',
                'meta_description' => 'Fahamu mambo saba muhimu ya kukagua kabla ya kusaini mkataba wa biashara, ikiwemo wahusika, malipo, kusitisha mkataba na utatuzi wa migogoro.',
            ],
        ];

        foreach ($translations as $locale => $content) {
            $insight->translations()->updateOrCreate(['locale' => $locale], $content);
        }

        $coverSource = resource_path('js/Assets/legal-office-hero.webp');
        if (is_file($coverSource)) {
            $coverPath = 'legal-insights/covers/business-contract-review.webp';
            Storage::disk('public')->put($coverPath, file_get_contents($coverSource));
            $insight->update(['cover_image' => $coverPath]);
        }

        $documentSource = resource_path('documents/business-contract-checklist.pdf');
        if (is_file($documentSource)) {
            $documentPath = 'legal-insights/documents/business-contract-checklist.pdf';
            Storage::disk('public')->put($documentPath, file_get_contents($documentSource));
            $insight->documents()->updateOrCreate(
                ['file_path' => $documentPath],
                ['name' => 'Business Contract Review Checklist', 'mime_type' => 'application/pdf', 'file_size' => filesize($documentSource)],
            );
        }
    }
}
