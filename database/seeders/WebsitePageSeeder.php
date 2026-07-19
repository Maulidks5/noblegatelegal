<?php

namespace Database\Seeders;

use App\Models\WebsitePage;
use Illuminate\Database\Seeder;

class WebsitePageSeeder extends Seeder
{
    public function run(): void
    {
        $pages = [
            'home' => [
                'template' => 'home',
                'title' => 'Noblegate Legal',
                'meta' => 'Noblegate Legal is a modern, dynamic and client-focused law firm based in Zanzibar, Tanzania.',
                'content' => [
                    'hero_eyebrow' => 'Zanzibar - Tanzania Law Firm',
                    'hero_title' => 'Trusted legal counsel for business, investment and dispute resolution.',
                    'hero_subtitle' => 'Noblegate Legal provides practical, confidential and result-oriented legal services for individuals, businesses, investors and corporate entities across Zanzibar and Tanzania.',
                    'hero_trust_line' => 'Zanzibar, Tanzania • Confidential consultations',
                    'primary_cta_label' => 'Book a Confidential Consultation',
                    'secondary_cta_label' => 'Explore Our Services',
                    'leadership_title' => 'Legal guidance led by professionalism, confidentiality and practical judgment.',
                    'leadership_quote' => 'Our focus is to provide practical, confidential and result-oriented legal support that protects our clients’ interests and supports their personal and business objectives.',
                    'cta_title' => 'Need legal support in Zanzibar or Tanzania?',
                    'cta_subtitle' => 'Get practical advice before a legal issue becomes a business risk.',
                ],
            ],
            'about' => [
                'template' => 'about',
                'title' => 'About Noblegate Legal',
                'meta' => 'A modern legal office built on trust, clarity and effective representation.',
                'content' => [
                    'hero_eyebrow' => 'About the Firm',
                    'hero_title' => 'A modern legal office built on trust, clarity and effective representation.',
                    'hero_subtitle' => 'Noblegate Legal is a modern, dynamic and client-focused law firm based in Zanzibar, Tanzania.',
                    'intro_title' => 'Comprehensive legal services for local and international clients.',
                    'intro_body' => 'The firm serves individuals, businesses, investors and corporate entities with practical, result-oriented legal solutions tailored to each client’s specific needs.',
                    'mission' => 'To provide exceptional, practical and client-centered legal services through professionalism, integrity and innovative solutions, while safeguarding clients’ interests and supporting business and investment growth in Zanzibar and Tanzania.',
                    'vision' => 'To be a leading and trusted law firm in Zanzibar and beyond, recognized for excellence in legal practice, investment facilitation and commitment to outstanding legal solutions.',
                ],
            ],
            'investment-advisory' => [
                'template' => 'investment-advisory',
                'title' => 'Investment Advisory',
                'meta' => 'Legal guidance for confident investment and business decisions.',
                'content' => [
                    'hero_eyebrow' => 'Investment Advisory',
                    'hero_title' => 'Legal guidance for confident investment and business decisions.',
                    'hero_subtitle' => 'Noblegate Legal supports investors and business decision-makers with practical legal advice before opportunities become risks.',
                    'intro_eyebrow' => 'Strategic Support',
                    'intro_title' => 'Built for investors entering, operating or expanding in Zanzibar and Tanzania.',
                    'intro_body' => 'Investment matters require more than paperwork. They require clear legal structure, regulatory awareness and careful risk management.',
                ],
            ],
        ];

        foreach ($pages as $slug => $data) {
            $page = WebsitePage::updateOrCreate(
                ['slug' => $slug],
                ['template' => $data['template'], 'is_published' => true],
            );

            foreach (['en', 'sw'] as $locale) {
                $page->translations()->firstOrCreate(
                    ['locale' => $locale],
                    [
                        'title' => $data['title'],
                        'meta_description' => $data['meta'],
                        'content' => $data['content'],
                    ],
                );
            }
        }
    }
}
