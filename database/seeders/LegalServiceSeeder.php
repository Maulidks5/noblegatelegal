<?php

namespace Database\Seeders;

use App\Models\LegalService;
use Illuminate\Database\Seeder;

class LegalServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            ['commercial-corporate-law', 'briefcase', 'Commercial & Corporate Law', 'Business formation, corporate governance, contracts, transactions and advisory support.', 'We advise companies, investors and entrepreneurs on entity formation, governance, commercial contracts, regulatory requirements, due diligence and business transactions.', 'Sheria za Biashara na Kampuni'],
            ['tax', 'landmark', 'Tax', 'Tax compliance, planning, advisory support and dispute handling.', 'Our tax practice supports individuals and businesses with compliance, planning, regulatory correspondence and practical advice for local and cross-border matters.', 'Kodi'],
            ['banking-finance', 'banknote', 'Banking & Finance', 'Finance documentation, lending, securities and regulatory advisory.', 'We assist lenders, borrowers and sponsors with facility documentation, secured transactions, project finance and financial regulatory requirements.', 'Benki na Fedha'],
            ['dispute-resolution', 'scale', 'Dispute Resolution', 'Mediation, arbitration and negotiated settlements focused on practical outcomes.', 'We help clients resolve disputes through strategy, negotiation, mediation and arbitration with a focus on efficient, enforceable and commercially sensible outcomes.', 'Utatuzi wa Migogoro'],
            ['litigation', 'gavel', 'Litigation (Criminal & Civil)', 'Court representation and litigation strategy for civil and criminal matters.', 'Our litigation practice handles civil and criminal representation, pleadings, applications, hearings, trial strategy and enforcement with disciplined preparation at each stage.', 'Mashauri ya Mahakamani'],
            ['immigration', 'plane', 'Immigration', 'Work permits, residence permits, investor support and corporate mobility.', 'We support individuals, investors and employers with permit strategy, application preparation, compliance and ongoing mobility needs.', 'Uhamiaji'],
            ['employment-labour', 'users', 'Employment & Labor Relations', 'Employment contracts, policies, disciplinary matters and labor disputes.', 'We advise on employment contracts, workplace policies, restructuring, disciplinary processes, termination risk and dispute management.', 'Ajira na Mahusiano Kazini'],
            ['conveyance', 'home', 'Conveyance', 'Land transactions, title verification, leases and property transfers.', 'Our property team manages due diligence, lease drafting, title checks, transfer documentation and transaction completion support.', 'Miamala ya Ardhi'],
            ['insurance', 'shield', 'Insurance', 'Coverage advisory, claims support and insurance-related disputes.', 'We assist insurers, brokers and policyholders with coverage analysis, claims strategy, regulatory questions and insurance disputes.', 'Bima'],
            ['intellectual-property', 'lightbulb', 'Intellectual Property', 'Trademarks, copyrights, licensing and intellectual property protection.', 'We help clients protect brands, creative assets and commercial know-how through registrations, licensing, enforcement and advisory work.', 'Haki Miliki'],
        ];

        foreach ($services as $index => [$slug, $icon, $title, $summary, $description, $swTitle]) {
            $service = LegalService::updateOrCreate(
                ['slug' => $slug],
                [
                    'icon' => $icon,
                    'sort_order' => $index + 1,
                    'is_published' => true,
                ],
            );

            $service->translations()->updateOrCreate(
                ['locale' => 'en'],
                [
                    'title' => $title,
                    'summary' => $summary,
                    'description' => $description,
                    'meta_description' => $summary,
                ],
            );

            $service->translations()->updateOrCreate(
                ['locale' => 'sw'],
                [
                    'title' => $swTitle,
                    'summary' => $summary,
                    'description' => $description,
                    'meta_description' => $summary,
                ],
            );
        }
    }
}
